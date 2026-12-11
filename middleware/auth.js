const jwt = require("jsonwebtoken")
const Users = require("../model/user.model")


const auth = (roles) => async (req, res, next) => {
    try {

        // console.log("roles", roles);

        next()

        // const token = req.cookies.accessToken || req.headers.authorization?.replace("Bearer", "")

        // if (!token) {
        //     return res.status(400).json({
        //         success: false,
        //         data: null,
        //         message: "Token not found"
        //     })
        // }

        // const verifyToken = await jwt.verify(token, process.env.ACCESS_SECRET)

        // const user = await Users.findById(verifyToken._id)
        // // console.log("user", user);

        // if (!user) {
        //     return res.status(400).json({
        //         success: false,
        //         data: null,
        //         message: "User not found"
        //     })
        // }

        // if(!roles.includes(user?.role)){
        //     return res.status(400).json({
        //         success: false,
        //         data: null,
        //         message: "You have not access."
        //     })
        // }

        // console.log("okk");

        // req.user=user
        // next();
        


    } catch (error) {
       throw new Error("Authentication Error:" +error.message)
    }
}

module.exports = auth
