const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
require('dotenv').config()
const cookieParser = require('cookie-parser')

const express = require("express")
const router = require("./routes/api/v1/index")
const mongoDBConnect = require('./db/mongodb')
const cors = require('cors')
const passport = require('passport');
const session = require("express-session");
const googleAuthProvider = require("./service/googleProvider");
const facebookAuthProvider = require('./service/facebookAuthProvider');
// const socketIOConnect = require("./service/socketIO");
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');



const app = express()
app.use(cookieParser())

app.use('/public', express.static('public'));

app.use(express.json())


app.use(session({
  secret: "sdfkjuablify9f3ehblkhfwlug",
  resave: true,
  saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());

// socketIOConnect()


googleAuthProvider();
facebookAuthProvider(); 

app.use(cors({
  // origin: 'http://127.0.0.1:5500',
  // origin: 'http://localhost:5173',
  origin: "https://my-lms-project-five.vercel.app",
  // origin: 'https://node-backend-8yihquiya-lms-team6.vercel.app',
  credentials: true
}))
app.use("/api/v1", router)

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));




mongoDBConnect();

app.get("/", (req, res) => {
  return res.status(200).json({
    success: "true",
    data: null,
    message: "Welcome to LMS backend"
  })
})


// app.listen(process.env.PORT, () => {
//   console.log(`Server is running on port ${process.env.PORT}`)
// })


module.exports = app


