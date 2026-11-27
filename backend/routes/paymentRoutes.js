const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createPaymentOrder,
  verifyPayment,handlePaymentFailure
} = require("../controllers/paymentController");

router.post("/:id/order", authMiddleware, createPaymentOrder);

router.post("/:id/verify", authMiddleware, verifyPayment);

router.post("/:id/failed", authMiddleware, handlePaymentFailure);

module.exports = router;