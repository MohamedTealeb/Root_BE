import express from "express";
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
} from "./booking.controller.js";



const router = express.Router();

router.post("/", createBooking);

router.get("/", getBookings);

router.get("/:id", getBookingById);
router.patch("/:id", updateBooking);

router.delete("/:id", deleteBooking);

export default router;
