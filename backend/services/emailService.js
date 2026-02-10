const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'satvikk005@gmail.com',
        pass: 'ozkc pvmo ahzv efgh'
    }
});

const sendPriceDropAlert = async (product, newPrice) => {
    // Log credentials (mask password)
    console.log(`Attempting to send email from: ${process.env.EMAIL_USER}`);


    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: product.email,
        subject: `🎉 Price Drop Alert: ${product.title.substring(0, 50)}...`,
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
                <h2 style="color: #2E7D32;">Your tracked product price dropped!</h2>
                <div style="text-align: center; margin: 20px 0;">
                    <img src="${product.image}" alt="${product.title}" style="max-width: 200px; height: auto; border-radius: 4px;">
                </div>
                <h3 style="color: #333;">${product.title}</h3>
                <p style="font-size: 16px;">
                    Old Price: <span style="text-decoration: line-through; color: #777;">₹${product.currentPrice}</span><br>
                    <strong>New Price: <span style="color: #2E7D32; font-size: 20px;">₹${newPrice}</span></strong><br>
                    Target Price: ₹${product.targetPrice}
                </p>
                <div style="text-align: center; margin-top: 30px;">
                    <a href="${product.url}" style="background-color: #FF9900; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; font-size: 16px;">Buy Now</a>
                </div>
                <p style="margin-top: 30px; font-size: 12px; color: #888; text-align: center;">
                    Tracking stopped automatically. Restart at <a href="${process.env.FRONTEND_URL}">${process.env.FRONTEND_URL}</a>.
                </p>
            </div>
        `,
        text: `Price Drop Alert!\n\n${product.title}\n\nOld Price: ₹${product.currentPrice}\nNew Price: ₹${newPrice}\nTarget Price: ₹${product.targetPrice}\n\nBuy Now: ${product.url}`
    };

    try {
        console.log('Transporter verifying...');
        await transporter.verify();
        console.log('Transporter verified. Sending mail...');
        const info = await transporter.sendMail(mailOptions);
        console.log(`Price drop email sent to ${product.email}. MessageId: ${info.messageId}`);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

module.exports = { sendPriceDropAlert };
