// This file contains functions for sending notifications.

const nodemailer = require('nodemailer');

// Create a transporter for sending emails
const transporter = nodemailer.createTransport({
    service: 'Gmail', // Use your email service
    auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASS, // Your email password
    },
});

// Function to send email notifications
const sendEmailNotification = (to, subject, text) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to,
        subject,
        text,
    };

    return transporter.sendMail(mailOptions)
        .then(info => {
            console.log('Email sent: ' + info.response);
            return { success: true, messageId: info.messageId };
        })
        .catch(error => {
            console.error('Error sending email: ', error);
            return { success: false, error };
        });
};

// Function to send push notifications (placeholder for future implementation)
const sendPushNotification = (userId, message) => {
    // Implementation for sending push notifications
    console.log(`Push notification sent to user ${userId}: ${message}`);
    return { success: true };
};

// Export the notification functions
module.exports = {
    sendEmailNotification,
    sendPushNotification,
};