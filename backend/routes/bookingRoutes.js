const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const { createBooking,getMyBookings,getBookingById,cancelBooking,getAllBookings,processRefund} = require("../controllers/bookingController");

router.post("/", authMiddleware, createBooking);
router.get("/my", authMiddleware, getMyBookings);
router.get("/:id", authMiddleware, getBookingById);
router.patch("/:id/cancel",authMiddleware,cancelBooking);
router.get("/", authMiddleware, adminMiddleware, getAllBookings);
router.patch("/:id/refund", authMiddleware, adminMiddleware, processRefund);

module.exports = router;
