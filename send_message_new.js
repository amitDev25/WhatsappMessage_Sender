const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const path = require('path');
const fs = require('fs');

const client = new Client({
    authStrategy: new LocalAuth({ clientId: 'main' }), // use default .wwebjs_auth
    puppeteer: { headless: false } 
});

// Show QR only if session is not yet saved
client.on('qr', (qr) => {
    console.log('📷 Scan this QR code to log in:'); 
    qrcode.generate(qr, { small: true });
});

// Session events
client.on('authenticated', () => {
    console.log('🔑 Authenticated, session is being reused!');
});

client.on('auth_failure', (msg) => {
    console.error('❌ Authentication failed:', msg);
});

client.on('ready', async () => {
    console.log('✅ WhatsApp is ready!');

    const number = '919433221543'; // recipient number
    const chatId = number + '@c.us';

    let counter = 1; 

    setInterval(async () => {
        console.log(`⏳ Counter: ${counter}`);

        if (counter % 5 === 0) {
            const message = `Counter reached ${counter}`;
            const imagePath = path.join(__dirname, 'images', 'image1.jpg');

            try {
                // Send text message first
                await client.sendMessage(chatId, message);
                console.log(`📨 Sent text: "${message}"`);

                // Then send image
                if (fs.existsSync(imagePath)) {
                    const media = MessageMedia.fromFilePath(imagePath);
                    await client.sendMessage(chatId, media, { caption: 'Here is your image!' });
                    console.log(`🖼️ Image sent to +${number}`);
                } else {
                    console.log('❌ Image file not found:', imagePath);
                }
            } catch (error) {
                console.error('❌ Error sending message:', error);
            }
        }

        counter++; 
    }, 2000); 
});

 
client.on('disconnected', (reason) => {
    console.log('⚠️ Disconnected:', reason);
});
 
client.initialize();
