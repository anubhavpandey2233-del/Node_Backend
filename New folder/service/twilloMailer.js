const twilio = require('twilio');

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const twilloMailer = async (to, msg) => {
    try {
        await client.messages.create({
            from: process.env.TWILIO_PHONE_NUMBER,
            to: to,
            body: "sms_appointment_reminders"       //live time msg
        });


    } catch (error) {
        console.log(error);

        throw new Error("Otp sent failed" + error)

    }
}

module.exports = twilloMailer


