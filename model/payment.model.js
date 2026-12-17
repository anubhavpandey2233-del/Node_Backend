const mongoose = require('mongoose')

const paymentSchema = new mongoose.Schema(
    {
        razorpay_order_id: {
            type: String,
            required: true,
            trim: true
        },
        razorpay_payment_id: {
            type: String,
            required: true,
            trim: true
        },
        razorpay_signature: {
            type: String,
            required: true,
            trim: true
        },
        active: {
            type: Boolean,
            default: true,
        }

    },
    {
        timestamps: true,
        versionKey: false
    }
)
const Payments = mongoose.model("payments", paymentSchema)
module.exports = Payments