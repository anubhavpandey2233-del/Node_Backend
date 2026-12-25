const Courses = require('../model/courses.model')
const mongoose = require('mongoose');
const Carts = require('../model/cart.model')

const addCart = async (req, res) => {
     //  #swagger.tags = ['Cart']
    try {

        console.log("req.body", req.body);


        const userCart = await Carts.findOne({
            user_id: new mongoose.Types.ObjectId(req.body.user_id),
            status: 'pending'
        })

        console.log("userCart", userCart);


        if (!userCart) {
            const AddCart = await Carts.create(req.body);

            return res.status(200).json({
                success: true,
                data: AddCart,
                message: "Cart added"
            });
        } else {
            userCart.items = [...userCart.items, req.body.items]
            await userCart.save()

            const newCart = await userCart
            console.log("newCart", newCart);


            return res.status(200).json({
                success: true,
                data: newCart,
                message: "Cart added"
            });
        }




    } catch (error) {
        console.log("Add Cart Error:", error);

        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error: " + error.message
        });
    }
};


const getAllCart = async (req, res) => {
     //  #swagger.tags = ['Cart']
    const cartData = await Carts.find()

    try {
        if (!cartData) {
            return res.status(400).json({
                success: false,
                data: [],
                message: "Data not fetched"
            })
        }

        res.status(200).json({
            success: true,
            data: cartData,
            message: "Data fetched"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error" + error.message
        })
    }
}

const getLoginUserCart = async (req, res) => {
     //  #swagger.tags = ['Cart']
    const userCart = await Carts.findOne({
        user_id: new mongoose.Types.ObjectId(req?.body?.user_id)
    })

    console.log("getLoginUserCartuserCart", userCart);

    try {

        if (!userCart) {
            const cartData = await Carts.findOne({ user_id: new mongoose.Types.ObjectId(req?.params?.user_id) })

            if (!cartData) {
                return res.status(400).json({
                    success: false,
                    data: [],
                    message: "Data not fetched"
                })
            }

            res.status(200).json({
                success: true,
                data: cartData,
                message: "Data fetched"
            })
        }


    } catch (error) {
        res.status(500).json({
            success: false,
            data: [],
            message: "Internal server error" + error.message
        })
    }
}

const deleteCart = async (req, res) => {
    try {
        const { _id } = req.params;
        const { user_id } = req.body;

        console.log("Item ID:", _id);
        console.log("User ID:", user_id);

        const userCart = await Carts.findOne({
            user_id: new mongoose.Types.ObjectId(user_id),
            status: 'pending'
        });

        if (!userCart) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Cart not found"
            });
        }

        const index = userCart.items.findIndex(
            v => v._id.toString() === _id
        );

        if (index === -1) {
            return res.status(404).json({
                success: false,
                data: null,
                message: "Cart item not found"
            });
        }

        userCart.items.splice(index, 1);

        await userCart.save();

        return res.status(200).json({
            success: true,
            data: userCart,
            message: "Cart item deleted successfully"
        });

    } catch (error) {
        console.log("Delete Cart Error:", error);

        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error: " + error.message
        });
    }
};



module.exports = {
    addCart,
    getAllCart,
    getLoginUserCart,
    deleteCart

}