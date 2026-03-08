import { successResponse } from "../../utils/response.js";
import * as bookingService from "./booking.service.js";

export const createBooking = async (req, res, next) => {
  try {
    const booking = await bookingService.createBooking(req.body);
    return successResponse(res, {
      statusCode: 201,
      message: "Booking created",
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};

export const getBookings = async (req, res, next) => {
  try {
    const { bookings, pagination } = await bookingService.getBookings(req.query);
    return successResponse(res, {
      message: "Bookings fetched",
      data: { bookings, pagination },
    });
  } catch (err) {
    next(err);
  }
};

export const getBookingById = async (req, res, next) => {
  try {
    const booking = await bookingService.getBookingById(req.params.id);
    if (!booking) throw new Error("Booking not found");

    return successResponse(res, { data: booking });
  } catch (err) {
    next(err);
  }
};

export const updateBooking = async (req, res, next) => {
  try {
    const booking = await bookingService.updateBooking(req.params.id, req.body);
    if (!booking) throw new Error("Booking not found");

    return successResponse(res, {
      message: "Booking updated",
      data: booking,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteBooking = async (req, res, next) => {
  try {
    const booking = await bookingService.deleteBooking(req.params.id);
    if (!booking) throw new Error("Booking not found");

    return successResponse(res, { message: "Booking deleted" });
  } catch (err) {
    next(err);
  }
};
