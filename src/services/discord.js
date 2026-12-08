const axios = require('axios');
const { logger } = require('../utils/logger');

// Cliente base para la API de Discord
const discordApi = axios.create({
    baseURL: 'https://discord.com/api/v10',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Analizar un token de usuario
async function analyzeToken(token) {
    try {
        // Establecer el token en el cliente
        discordApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Obtener información del usuario
        const response = await discordApi.get('/users/@me');
        
        // Verificar conexiones (Steam, Twitch, etc.)
        let connections = [];
        try {
            const connectionsResponse = await discordApi.get('/users/@me/connections');
            connections = connectionsResponse.data;
        } catch (error) {
            logger.warn(`No se pudieron obtener conexiones: ${error.message}`);
        }
        
        return {
            ...response.data,
            connections: connections
        };
    } catch (error) {
        if (error.response) {
            logger.error(`Error de la API de Discord: ${error.response.status} - ${error.response.data.message}`);
        } else {
            logger.error(`Error de red: ${error.message}`);
        }
        return null;
    }
}

// Enviar un mensaje en nombre del usuario (Demostración de poder)
async function sendMessageAsUser(token, channelId, content) {
    try {
        discordApi.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const response = await discordApi.post(`/channels/${channelId}/messages`, {
            content: content
        });
        logger.success(`Mensaje enviado como usuario: ${response.data.id}`);
        return response.data;
    } catch (error) {
        logger.error(`Error enviando mensaje: ${error.message}`);
        return null;
    }
}

module.exports = {
    analyzeToken,
    sendMessageAsUser
};