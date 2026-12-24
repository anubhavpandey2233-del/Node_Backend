const GoogleStrategy = require('passport-google-oauth20').Strategy;
const passport = require('passport');
const Users = require('../model/user.model');


// ------------------------------------Passport---------------------------------------

const googleAuthProvider = async () => {
    try {
        // console.log("process.env.GOOGLE_CLIENT_ID", process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);

        
        await passport.use(new GoogleStrategy({
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "https://node-backend-wheat.vercel.app/api/v1/user/auth/google/callback"
        },
            async function (accessToken, refreshToken, profile, cb) {
                console.log("profile", profile);

                const user = await Users.findOne({ social_id: profile.id });
                console.log("user", user);

                if (!user) {
                    const user = await Users.create({
                        social_id: profile.id,
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        isVerified: true
                    })
                    return cb(null, user);
                }
                return cb(null, user);

                // User.findOrCreate({ googleId: profile.id }, function (err, user) {
                //     return cb(err, user);
                // });
            }
        ));

        passport.serializeUser(async function (user, done) {
            done(null, user._id);
        });

        passport.deserializeUser(async function (id, done) {

            const user = await Users.findById(id)
            done(null, user);
            console.log("useruser",user);
            

            // User.findById(id, function (err, user) {
            //     done(err, user);
            // });
        });


    } catch (error) {
        console.log("dddddd", error);

    }
}


module.exports = googleAuthProvider