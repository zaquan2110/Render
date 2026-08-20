const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

// 1. Membuat Web Server agar Bot Tidak Mati (Untuk UptimeRobot)
const app = express();
app.get('/', (req, res) => res.send('Bot Discord Aktif 24 Jam!'));
app.listen(3000, () => console.log('Server Web Siap.'));

// 2. Inisialisasi Bot Discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log(`Masuk sebagai ${client.user.tag}!`);
});

// 3. Contoh Perintah Sederhana (Bisa Anda Tambah Sendiri)
client.on('messageCreate', (message) => {
    if (message.author.bot) return;

    if (message.content.toLowerCase() === '!ping') {
        message.reply('Pong! 🏓');
    }
    if (message.content.toLowerCase() === '!halo') {
        message.reply(`Halo ${message.author.username}! Selamat datang.`);
    }
});

// Mengambil Token Bot dari Environment Variables Render
client.login(process.env.TOKEN);
