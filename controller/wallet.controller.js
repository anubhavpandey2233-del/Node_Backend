const mongoose = require('mongoose')
const { startSession } = require("../model/wallet.model");
const Wallet = require('../model/wallet.model');


const transaction = async (req, res) => {

    const session = await mongoose.startSession()
    try {

        const { user_id, reciever_id, amount } = req?.body
        // console.log(user_id, reciever_id, amount);

        await session.startTransaction()

        const senderData = await Wallet.findOneAndUpdate(
            {
                user_id: new mongoose.Types.ObjectId(user_id),
                balance: {
                    $gte: amount
                }
            },
            {
                $inc: {
                    balance: -amount
                }
            },
            {
                new: true,
                session
            }
        )

        if (!senderData) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Invalid sender details"
            })
        }


        const reciverData = await Wallet.findOneAndUpdate(
            {
                user_id: new mongoose.Types.ObjectId(reciever_id),

            },
            {
                $inc: {
                    balance: amount
                }
            },
            {
                new: true,
                session
            }
        )

        if (!reciverData) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Invalid reciver details"
            })
        }


        console.log("senderData", senderData);
        console.log("reciverData", reciverData);

        await session.commitTransaction()

        return res.status(200).json({
            success: true,
            data: reciverData,
            message: "Wallet transfer successfully"
        })




    } catch (error) {

        await session.abortTransaction()

        return res.status(500).json({
            success: true,
            data: null,
            message: `Internal server error ${error.message}`
        })
    } finally {
        await session.endSession()
    }
}

module.exports = {
    transaction
}