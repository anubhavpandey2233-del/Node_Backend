const GoogleStrategy = require('passport-google-oauth20').Strategy;
const passport = require('passport')


const googleAuthProvider = async() => {
   try {
    console.log("process.env.GOOGLE_CLIENT_ID", process.env.GOOGLE_CLIENT_ID, process.env.GOOGLE_CLIENT_SECRET);
    
    await passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        // callbackURL: "http://localhost:4000/api/v1/user/auth/google/callback"
        callbackURL: "http://localhost:4000/api/v1/user/auth/google/callback"
    },
        function (accessToken, refreshToken, profile, cb) {
            console.log(profile);
            
            // User.findOrCreate({ googleId: profile.id }, function (err, user) {
            //     return cb(err, user);
            // });
        }
    ));
    console.log("okok");
    
   } catch (error) {
    console.log("dddddd", error);
    
   }
}


module.exports = googleAuthProvider