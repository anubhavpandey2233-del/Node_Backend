const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Types.ObjectId,
            required: true,
            trim: true
        },
        order_id: {
            type: String,
            trim: true
        },
        payment_id: {
            type: String,
            trim: true
        },
        amount: {
            type: Number,
            required: true,
            trim: true
        },
        currency: {
            type: String,
            required: true,
            trim: true
        },
        status: {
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
const Orders = mongoose.model("orders", orderSchema)
module.exports = Orders