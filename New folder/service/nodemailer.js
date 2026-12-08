let nodemailer = require('nodemailer');

const nodeMailer = (from,to,sub,msg) => {
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user:process.env.APP_GMAIL,
            pass: process.env.APP_GMAIL_PASSWORD
        }
    });

    let mailOptions = {
        from:from,
        to: to,
        subject: sub,
        text: msg
    };

    transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
            console.log(error);
        } else {
            console.log('Email sent: ' + info.response);
        }
    });
}

module.exports = nodeMailer


//npm mailerparse for email
//twillo for phonemailer