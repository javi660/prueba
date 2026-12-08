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
        const response = await discordApi.get('/users/@me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        // Loguear los rate limits
        const rateLimitRemaining = response.headers['x-ratelimit-remaining'];
        logger.info(`⏱️ Rate Limit Remaining: ${rateLimitRemaining}`);
        
        // Retornar los datos del usuario
        return response.data;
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
        const response = await discordApi.post(`/channels/${channelId}/messages`, {
            content: content,
            headers: { 'Authorization': `Bearer ${token}` }
        });
        logger.success(`Mensaje enviado como usuario: ${response.data.id}`);
        return response.data;
    } catch (error) {
        logger.error(`Error enviando mensaje: ${error.message}`);
        return null;
    }
}

// Exportar las funciones
module.exports = {
    analyzeToken,
    sendMessageAsUser
};