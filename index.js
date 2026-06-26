const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');
const app = express();
const PORT = process.env.PORT || 3000;

const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent
    ] 
});

let latestBounty = { placeId: "", jobId: "" };

client.on('messageCreate', message => {
    // 1. REPLACE THIS NUMBER with your actual Discord Channel ID
    if (message.channelId === '123456789012345678') {
        
        const match = message.content.match(/TeleportToPlaceInstance\s*\(\s*(\d+)\s*,\s*['"]([\w-]+)['"]/);
        
        if (match) {
            latestBounty.placeId = match[1];
            latestBounty.jobId = match[2];
            console.log(`Target Loaded: ${latestBounty.jobId}`);
        }
    }
});

app.get('/target', (req, res) => {
    res.json(latestBounty);
});

// 2. REPLACE THIS STRING with your real Discord Bot Secret Token
client.login('YOUR_DISCORD_BOT_TOKEN');

app.listen(PORT, () => console.log(`Bridge is running online!`));

