const axios = require('axios');
const { logger } = require('../utils/logger');

const discordApi = axios.create({
    baseURL: 'https://discord.com/api/v10',
    headers: {
        'Content-Type': 'application/json'
    }
});

async function analyzeToken(token) {
    try {
        const response = await discordApi.get('/users/@me', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const rateLimitRemaining = response.headers['x-ratelimit-remaining'];
        logger.info(`⏱️ Rate Limit Remaining: ${rateLimitRemaining}`);
        
        return response.data; // <-- CORREGIDO: Retornar los datos
    } catch (error) {
        if (error.response) {
            logger.error(`Error de la API de Discord: ${error.response.status} - ${error.response.data.message}`);
        } else {
            logger.error(`Error de red: ${error.message}`);
        }
        return null;
    }
}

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

module.exports = {
    analyzeToken,
    sendMessageAsUser
};