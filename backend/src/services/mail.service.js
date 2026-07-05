import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.GOOGLE_USER,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    clientId: process.env.GOOGLE_CLIENT_ID,
  },
});

transporter.verify()
    .then(() => { console.log("Ready to send emails") })
    .catch((err) => { console.log('Error occurred while verifying transporter:', err) });



export async function sendEmail({to, subject, html, text}){
    const mailOptions = {
        from:process.env.GOOGLE_USER,
        to,
        subject,
        html,
        text
    }

    console.log("Sending email to:", to);
    console.log(mailOptions);

    const details = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully", details);
    


}    