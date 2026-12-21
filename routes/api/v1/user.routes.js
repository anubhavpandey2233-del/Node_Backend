const express = require("express")
const { register, login, generateNewTokens, logout, forgotPassword, verifyOtp, changePassword, verifyUser, generateToken, testPdf } = require("../../../controller/user.contoller")
const router = express.Router()
const passport = require("passport")
const Users = require("../../../model/user.model")

router.post('/register', register)
router.post('/login', login)
router.get('/generateNewTokens', generateNewTokens)

router.post('/logout', logout)
router.post('/forgotPassword', forgotPassword)
router.post('/verifyOtp', verifyOtp)

router.post('/changePassword', changePassword)
router.post('/verifyUser', verifyUser)
    

// ----------------Test pdf-----------------------

router.get('/testPdf', testPdf)

// ----------------Continue With Google Routes-----------------------

router.get('/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/login' }),
    async function (req, res) {
        // Successful authentication, redirect home.

        console.log("Callback", req.user);

        const { accessToken, refreshToken } = await generateToken(req.user?._id)

        console.log("accessToken", accessToken);
        console.log("refreshToken", refreshToken);

        const userDetail = await Users.findOne({ email: req?.user?.email }).select("-isVerified -refreshToken")

        return res
            .cookie("accessToken", accessToken, { secure: true, httpOnly: true, maxAge: 60 * 60 * 1000 })
            .cookie("refreshToken", refreshToken, { secure: true, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })
            .status(400).
            json({
                success: true,
                data: userDetail,
                message: "logged with google successfully.."
            })
    });


// ----------------Continue With Facebook Routes-----------------------

router.get('/auth/facebook',
    passport.authenticate('facebook'));

router.get('/auth/facebook/callback',
    passport.authenticate('facebook', { failureRedirect: '/login' }),
    async function (req, res) {
        // Successful authentication, redirect home.
        console.log("Callback", req.user);

        const { accessToken, refreshToken } = await generateToken(req.user?._id)

        console.log("accessToken", accessToken);
        console.log("refreshToken", refreshToken);

        const userDetail = await Users.findOne({ email: req?.user?.email }).select("-isVerified -refreshToken")

        return res
            .cookie("accessToken", accessToken, { secure: true, httpOnly: true, maxAge: 60 * 60 * 1000 })
            .cookie("refreshToken", refreshToken, { secure: true, httpOnly: true, maxAge: 24 * 60 * 60 * 1000 })
            .status(400).
            json({
                success: true,
                data: userDetail,
                message: "logged with facebook successfully.."
            })
    });





module.exports = router