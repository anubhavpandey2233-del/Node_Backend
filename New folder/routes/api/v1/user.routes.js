const express = require("express")
const { register, login, generateNewTokens, logout, forgotPassword, verifyOtp, changePassword, verifyUser, continueWithGoogle, googleAuth, googleAuthCallback } = require("../../../controller/user.contoller")
const router = express.Router()
const passport=require("passport")

router.post('/register', register)
router.post('/login', login)
router.get('/generateNewTokens', generateNewTokens)

router.post('/logout', logout)
router.post('/forgotPassword', forgotPassword)
router.post('/verifyOtp', verifyOtp)

router.post('/changePassword', changePassword)
router.post('/verifyUser', verifyUser)

// ----------------Continue With Google Routes-----------------------

router.get('/auth/google',
    passport.authenticate('google', { scope: ['profile','email'] }));

router.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: '/login' }),
    function (req, res) {
        // Successful authentication, redirect home.
        res.redirect('/');
    });

module.exports = router