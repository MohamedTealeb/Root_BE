import Booking from "./booking.model.js";

export const createBooking = (data) => {
  return Booking.create(data);
};

export const getBookings = async (query) => {
  const {
    page = 1,
    limit = 10,
    status,
    number,
    customerName,
  } = query;

  const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
  const parsedLimit = Math.max(parseInt(limit, 10) || 10, 1);
  const skip = (parsedPage - 1) * parsedLimit;

  const filter = {};
  if (status) filter.status = status;
  if (number)
    filter.phone = { $regex: number, $options: "i" };
  if (customerName)
    filter.customerName = { $regex: customerName, $options: "i" };

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .sort({ date: 1, time: 1 })
      .skip(skip)
      .limit(parsedLimit),
    Booking.countDocuments(filter),
  ]);

  return {
    bookings,
    pagination: {
      total,
      page: parsedPage,
      limit: parsedLimit,
      totalPages: Math.ceil(total / parsedLimit) || 1,
    },
  };
};

export const getBookingById = (id) => {
  return Booking.findById(id);
};

export const updateBooking = (id, data) => {
  return Booking.findByIdAndUpdate(id, data, { new: true });
};

export const deleteBooking = (id) => {
  return Booking.findByIdAndDelete(id);
};
