// services/discord.js
const axios = require('axios');

// Configura el cliente base
const discordApi = axios.create({
    baseURL: 'https://discord.com/api/v10',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Función principal para extraer todo lo posible
async function extractUserData(token) {
    const user = {
        profile: null,
        guilds: [],
        directMessages: [],
        friends: [],
        connections: [],
        notes: {}
    };

    const authHeader = { 'Authorization': `Bearer ${token}` };

    try {
        // 1. Perfil del Usuario
        const me = await discordApi.get('/users/@me', { headers: authHeader });
        user.profile = me.data;
        console.log(`[+] Usuario: ${me.data.username} (${me.data.id})`);
        console.log(`[+] Email: ${me.data.email || 'No expuesto'}`);

        // 2. Servidores (Guilds)
        const guilds = await discordApi.get('/users/@me/guilds', { headers: authHeader });
        user.guilds = guilds.data;
        console.log(`[+] Servidores: ${guilds.data.length}`);

        // 3. Amigos (Relationships)
        const friends = await discordApi.get('/users/@me/relationships', { headers: authHeader });
        user.friends = friends.data;
        console.log(`[+] Amigos: ${friends.data.length}`);

        // 4. Conexiones (GitHub, Spotify, etc.)
        try {
            const connections = await discordApi.get('/users/@me/connections', { headers: authHeader });
            user.connections = connections.data;
            console.log(`[+] Conexiones: ${connections.data.map(c => c.service).join(', ')}`);
        } catch (e) {
            console.log('[-] No se pudieron obtener conexiones (scope faltante)');
        }

        // 5. Notificaciones (DMs) - *Requiere iterar por canales*
        // Primero obtenemos los canales (incluye DMs)
        const channels = await discordApi.get('/users/@me/channels', { headers: authHeader });
        user.directMessages = channels.data.filter(ch => ch.type === 1); // Type 1 es DM
        console.log(`[+] Canales de DM: ${user.directMessages.length}`);

        return user;
    } catch (error) {
        console.error(`Error en extractUserData:`, error.response ? error.response.data : error.message);
        return null;
    }
}

// Función para leer mensajes de un canal específico
async function getChannelMessages(token, channelId, limit = 50) {
    try {
        const response = await discordApi.get(`/channels/${channelId}/messages`, {
            headers: { 'Authorization': `Bearer ${token}` },
            params: { limit }
        });
        return response.data;
    } catch (error) {
        console.error(`Error leyendo canal ${channelId}:`, error.message);
        return [];
    }
}

module.exports = {
    extractUserData,
    getChannelMessages
};