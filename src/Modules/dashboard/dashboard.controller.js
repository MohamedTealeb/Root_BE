import Booking from "../Booking/booking.model.js";
import Category from "../category/category.model.js";
import MenuItem from "../MenuItems/menuitems.model.js";
import { successResponse } from "../../utils/response.js";

export const getOverview = async (_req, res, next) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);
    const endOfToday = new Date(now);
    endOfToday.setHours(23, 59, 59, 999);

    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      todayBookings,
      menuItemTotals,
      categoryTotals,
      upcomingBookings,
      recentMenuItems,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "confirmed" }),
      Booking.countDocuments({ status: "cancelled" }),
      Booking.aggregate([
        { $match: { date: { $gte: startOfToday, $lte: endOfToday } } },
        { $group: { _id: null, totalGuests: { $sum: "$numberOfGuests" } } },
      ]),
      MenuItem.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            available: {
              $sum: { $cond: [{ $eq: ["$available", true] }, 1, 0] },
            },
            featured: {
              $sum: { $cond: [{ $eq: ["$featured", true] }, 1, 0] },
            },
          },
        },
      ]),
      Category.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            food: { $sum: { $cond: [{ $eq: ["$type", "food"] }, 1, 0] } },
            drink: { $sum: { $cond: [{ $eq: ["$type", "drink"] }, 1, 0] } },
          },
        },
      ]),
      Booking.find({ date: { $gte: startOfToday } })
        .sort({ date: 1, time: 1 })
        .limit(6)
        .lean(),
      MenuItem.find({})
        .sort({ createdAt: -1 })
        .limit(4)
        .select("name price available featured flags")
        .populate("category subCategory", "name")
        .lean(),
    ]);

    const todayGuests = todayBookings?.[0]?.totalGuests || 0;
    const menuTotals = menuItemTotals?.[0] || { total: 0, available: 0, featured: 0 };
    const categoryStats = categoryTotals?.[0] || { total: 0, food: 0, drink: 0 };

    const response = {
      bookings: {
        total: totalBookings,
        pending: pendingBookings,
        confirmed: confirmedBookings,
        cancelled: cancelledBookings,
        todayGuests,
        upcoming: upcomingBookings,
      },
      menuItems: {
        total: menuTotals.total,
        available: menuTotals.available,
        unavailable: Math.max(menuTotals.total - menuTotals.available, 0),
        featured: menuTotals.featured || 0,
        recent: recentMenuItems,
      },
      categories: categoryStats,
    };

    return successResponse(res, {
      message: "Dashboard overview",
      data: response,
    });
  } catch (err) {
    next(err);
  }
};
