const passport = require("passport");
const Users = require("../model/user.model");
const FacebookStrategy = require('passport-facebook').Strategy;


const facebookAuthProvider = async () => {
    try {
        await passport.use(new FacebookStrategy({
            clientID: process.env.FACEBOOK_APP_ID,
            clientSecret: process.env.FACEBOOK_APP_SECRET,
            callbackURL: "https://node-backend-wheat.vercel.app/api/v1/user/auth/facebook/callback"
        },
            async function (accessToken, refreshToken, profile, cb) {

                const user = await Users.findOne({ social_id: profile.id })
                console.log("Facebook Profile:", profile);

                if (!user) {
                    const user = await Users.create({
                        social_id: profile.id,
                        name: profile.displayName,
                        isVerified: true
                    })
                    return cb(null, user);

                }
                return cb(null, user);
                // Users.findOrCreate({ facebookId: profile.id }, function (err, user) {
                //     console.log(profile);

                //     return cb(err, user);
                // });
            }
        ));
    } catch (error) {
        console.log("facebook logged in error", error);
    }
}
module.exports = facebookAuthProvider