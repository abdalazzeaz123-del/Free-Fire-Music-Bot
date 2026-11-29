const { Client } = require('discord.js');
const client = new Client({ intents: 3276799 });
client.once('ready', () => console.log('شغال'));
client.login(process.env.TOKEN);
