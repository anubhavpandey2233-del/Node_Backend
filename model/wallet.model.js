const mongoose = require('mongoose')

const walletSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Types.ObjectId,
            ref: "users",
            required: true,
            trim: true
        },

        balance: {
            type: Number,
            default: 0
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
const Wallet = mongoose.model("wallets", walletSchema)
module.exports = Wallet