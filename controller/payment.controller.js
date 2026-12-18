const Orders = require("../model/order.model");
const Razorpay = require('razorpay');
const { validateWebhookSignature } = require('razorpay/dist/utils/razorpay-utils');
const Payments = require("../model/payment.model");

const razorpay = new Razorpay({
    key_id: process.env.ROZARPAY_PUBLIC_KEY,
    key_secret: process.env.ROZARPAY_SECRET,
});

const createOrder = async (req, res) => {
    try {
        const { amount, currency, user_id } = req.body;
        
        const options = {
            amount: amount * 100, // Convert amount to paise
            currency,
        };

        const order = await razorpay.orders.create(options);

        console.log("order", order);


        const data = await Orders.create({
            user_id,
            order_id: order.id,
            amount: order.amount,
            currency: order.currency,
            status: 'created',
        })

        return res.status(200).json({
            success: true,
            data,
            message: "Order created successfully.."
        })

        // Read current orders, add new order, and write back to the file
        // const orders = readData();
        // orders.push({
        //     user_id,
        //     order_id: order.id,
        //     amount: order.amount,
        //     currency: order.currency,
        //     status: 'created',
        // });
        // writeData(orders);

        // res.json(order); // Send order details to frontend, including order ID
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            data: null,
            message: `Internal server error ${error.message}`
        })
    }
}

const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req?.body;

    const secret = razorpay.key_secret;
    const body = razorpay_order_id + '|' + razorpay_payment_id;

    try {
        const isValidSignature = validateWebhookSignature(body, razorpay_signature, secret);
        if (isValidSignature) {

            const oData = await Orders.findOne({order_id: razorpay_order_id })
            oData.status = 'paid'
            oData.payment_id = razorpay_payment_id
            await oData.save()

            console.log("oData", oData, "All okk");


            await Payments.create({
                razorpay_order_id, razorpay_payment_id, razorpay_signature
            })

            // Update the order with payment details
            // const orders = readData();
            // const order = orders.find(o => o.order_id === razorpay_order_id);
            // if (order) {
            //     order.status = 'paid';
            //     order.payment_id = razorpay_payment_id;
            //     writeData(orders);
            // }
            res.status(200).json({ status: 'ok' });
            console.log("Payment verification successful");
        } else {
            res.status(400).json({ status: 'verification_failed' });
            console.log("Payment verification failed"+error.message);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error verifying payment' });
    }
}

module.exports = {
    createOrder,
    verifyPayment
}