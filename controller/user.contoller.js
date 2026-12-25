const Users = require("../model/user.model");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");
const nodeMailer = require("../service/nodemailer");
const twilloMailer = require("../service/twilloMailer");
const createPdff = require("../service/makePdf");



const register = async (req, res) => {
    //  #swagger.tags = ['User']
    try {
        console.log(req.body);

        const { email, password, number } = req.body
        console.log("emailemailemail", email, password);

        const user = await Users.findOne({ email })
        console.log("user", user);

        if (user) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "User already exist"
            })
        }

        console.log("Twilio");


        const hashPassword = await bcrypt.hash(password, 10)
        console.log("hashPassword", hashPassword);

        const otp = Math.floor(100000 + Math.random() * 900000);

        const userData = await Users.create({ ...req.body, password: hashPassword, otp: otp, number: number })

        await nodeMailer(process.env.APP_GMAIL, email, "Registraion Verification", `Your otp is:${otp}`)

        const uData = await Users.find({ email }).select("-password -isVerified")



        // await twilloMailer(number, `Your otp is:${otp}`)

        return res.status(200).json({
            success: true,
            data: userData,
            message: "User Registered Successfully..."
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const generateToken = async (_id) => {
    //  #swagger.tags = ['User']
    try {
        const user = await Users.findById(_id)
        console.log("user", user);

        const accessToken = await jwt.sign(
            { _id: user._id, role: user.role },
            process.env.ACCESS_SECRET,
            { expiresIn: '1h' }
        )

        const refreshToken = await jwt.sign(
            { _id: user._id },
            process.env.REFRESH_SECRET,
            { expiresIn: '2 days' }
        )

        user.refreshToken = refreshToken

        await user.save()

        return {
            accessToken,
            refreshToken
        }



    } catch (error) {
        throw new Error("Token not found: " + error.message)

    }
}

const login = async (req, res) => {
    //  #swagger.tags = ['User']
    try {

        const { email, password } = req.body
        console.log("email", email);

        const userExists = await Users.findOne({ email })
        console.log("userExists", userExists);



        if (!userExists) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "User not exists"
            })
        }

        if (userExists.isVerified == false) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "user not verified"
            })
        }


        const comparePassword = await bcrypt.compare(password, userExists.password);
        console.log("comparePassword", comparePassword);

        if (!comparePassword) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Email/Password not matched"
            })
        }

        const { accessToken, refreshToken } = await generateToken(userExists._id)

        console.log("accessToken", accessToken);
        console.log("refreshToken", refreshToken);




        const userDetail = await Users.findOne({ email }).select("-password -isVerified -refreshToken")



        return res
            .cookie("accessToken", accessToken, { secure: true, httpOnly: true, maxAge: 60 * 60 * 1000, sameSite: "None" })
            .cookie("refreshToken", refreshToken, { secure: true, httpOnly: true, maxAge: 24 * 60 * 60 * 1000, sameSite: "None" })
            .status(200).
            json({
                success: true,
                data: userDetail,
                message: "Login successfully..."
            })




    } catch (error) {
        res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const generateNewTokens = async (req, res) => {
    //  #swagger.tags = ['User']
    try {

        const token = req.cookies.refreshToken || req.headers.authorization?.replace("Bearer", "")

        const verifyToken = await jwt.verify(token, process.env.REFRESH_SECRET)

        const user = await Users.findById(verifyToken._id)

        if (token !== user.refreshToken) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Invalid Token"
            })
        }

        const { accessToken, refreshToken } = await generateToken(user._id)

        const userDetail = await Users.findOne({ email: user.email }).select("-password -isVerified -refreshToken")


        return res
            .cookie("accessToken", accessToken, { secure: true, httpOnly: true, maxAge: 60 * 60 * 1000, sameSite: "None" })
            .cookie("refreshToken", refreshToken, { secure: true, httpOnly: true, maxAge: 24 * 60 * 60 * 1000, sameSite: "None" })
            .status(200)
            .json({
                success: true,
                data: userDetail,
                message: "New Token Generated"
            })


    } catch (error) {
        return res.status(400).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}


const logout = async (req, res) => {
    //  #swagger.tags = ['User']
    try {
        console.log("okkkkkkkkk");

        const token = req.cookies.accessToken || req.headers.authorization?.replace("Bearer", "")

        console.log("accessToken accessToken", token);


        const decodeAccessToken = await jwt.verify(token, process.env.ACCESS_SECRET)

        console.log("decodeAccessToken", decodeAccessToken);


        // const { _id } = req.body
        // console.log("_id", _id);

        const user = await Users.findByIdAndUpdate(
            decodeAccessToken._id,
            {
                $unset: {
                    refreshToken: 1
                }
            },
            {
                new: true
            }
        )

        console.log("user", user);

        return res
            .clearCookie("accessToken")
            .clearCookie("refreshToken")
            .status(200).json({
                success: true,
                data: null,
                message: "Logout Successfully..."
            })


    } catch (error) {
        return res.status(400).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }

}

const forgotPassword = async (req, res) => {
    //  #swagger.tags = ['User']
    try {

        const { email, number, name } = req.body
        console.log("email", email);

        const user = await Users.findOne({
            $or: [
                { email },
                { number },
                { name }
            ]
        });


        console.log("user email", user);

        if (!user) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "User not found"
            })
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        console.log("otp", otp);

        if (email || name) {
            await nodeMailer(process.env.APP_GMAIL, email, "Registraion Verification", `Your otp is:${otp}`)
        } else {
            await twilloMailer(number, `Your otp is:${otp}`)
        }


        const update = { otp: otp, isforgot: true }

        const userData = await Users.findOneAndUpdate(
            { email: user.email },
            update,
            { new: true }
        ).select("-password -otp -isVerified -refreshToken")


        console.log("userDatauserDatauserData", userData);



        return res.status(200).json({
            success: true,
            data: userData,
            message: "User found"
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const verifyOtp = async (req, res) => {
    //  #swagger.tags = ['User']
    try {
        const { otp, email } = req.body
        console.log("otp", otp);

        const user = await Users.findOne({ email }).select("-password -isVerified -refreshToken")

        user.isVerified = true
        await user.save();


        console.log("user otp", user);

        if (otp != user.otp) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "Otp not matched..! Please enter correct otp..!"
            })
        }

        console.log("All okk");

        return res.status(200).json({
            success: true,
            data: user,
            message: "Correct OTP"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const changePassword = async (req, res) => {
    //  #swagger.tags = ['User']
    try {
        const { password, confirm_password, email } = req.body
        console.log("password,confirm_passord", password, confirm_password);

        const user = await Users.findOne({ email })
        console.log("user email", user);


        if (password !== password) {
            return res.status(500).json({
                success: false,
                data: null,
                message: "Confirm password not matched"
            })
        }
        console.log("All okk");

        const NewhashPassword = await bcrypt.hash(password, 10)
        console.log("hashPassword", NewhashPassword);

        const update = { password: NewhashPassword }

        const userData = await Users.findOneAndUpdate(
            { email: user.email },
            update,
            { new: true }
        ).select("-password -otp -isVerified -refreshToken")


        console.log("userDatauserDatauserData", userData);



        return res.status(200).json({
            success: true,
            data: userData,
            message: "Password Changed Successfully...."
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const verifyUser = async (req, res) => {
    //  #swagger.tags = ['User']
    try {

        const accessTokenCookie = req.cookies.accessToken || req.headers.authorization?.replace("Bearer", "")

        if (!accessTokenCookie) {
            return res.status(401).json({
                success: false,
                data: null,
                message: "Token not found"
            })
        }

        console.log("accessTokenCookie", accessTokenCookie);

        const decodeAccessToken = await jwt.verify(accessTokenCookie, process.env.ACCESS_SECRET)
        console.log("decodeAccessToken", decodeAccessToken);


        const user = await Users.findById(decodeAccessToken._id).select("-password -otp -isVerified -refreshToken")
        console.log("user", user);

        if (!user) {
            return res.status(400).json({
                success: false,
                data: null,
                message: "User not verified"
            })
        }

        console.log("All okkk");

        const { accessToken, refreshToken } = await generateToken(decodeAccessToken._id)
        console.log("accessToken.............", accessToken);

        console.log("refreshToken..............", refreshToken);

        return res.status(200).json({
            success: true,
            data: user,
            message: "User verified"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            data: null,
            message: "Internal server error" + error.message
        })
    }
}

const testPdf = async (req, res) => {
    //  #swagger.tags = ['User']
    try {
        await createPdff()
    } catch (error) {
        console.log(error);

    }
}

module.exports = {
    register,
    login,
    generateNewTokens,
    logout,
    forgotPassword,
    verifyOtp,
    changePassword,
    verifyUser,
    generateToken,
    testPdf
}