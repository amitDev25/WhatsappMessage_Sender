const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const path = require('path');
const fs = require('fs');

const client = new Client({
    authStrategy: new LocalAuth({
        clientId: 'main',
        dataPath: path.join(__dirname, 'whatsapp-session')
    }),
    puppeteer: { headless: true }
});

client.on('qr', (qr) => { 
    console.log('📷 Scan this QR code to log in: ');
    qrcode.generate(qr, { small: true });
});

client.on('ready', async () => {
    console.log('✅ WhatsApp is ready!');

    const number = '919433221543'; // recipient number
    const chatId = number + '@c.us';
    const message = 'Hello! This is a test message with image.';
 
    try {
        // Send text message
        await client.sendMessage(chatId, message);
        console.log(`📨 Text message sent to ${number}`);

        // Send image
        const imagePath = path.join(__dirname, '/images/image1.jpg'); // replace with your image file
        if (fs.existsSync(imagePath)) {
            const media = MessageMedia.fromFilePath(imagePath);
            await client.sendMessage(chatId, media, { caption: 'Here is your image!' });
            console.log(`🖼️ Image sent to ${number}`);
        } else {
            console.log('❌ Image file not found:', imagePath);
        }

    } catch (error) {
        console.error('❌ Error sending message:', error);
    }
});

client.on('disconnected', (reason) => {
    console.log('⚠️ Disconnected:', reason);
});

client.initialize();
