const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const phishingRoutes = require('./routes/phishing');
const apiRoutes = require('./routes/api');
const { logger } = require('./utils/logger');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Rutas
app.use(express.json());
app.use('/phish', phishingRoutes);
app.use('/api', apiRoutes);

// Ruta raíz: Redirige a la página de phishing inicial
app.get('/', (req, res) => {
    res.redirect('/phish/tiktok');
});

// Error handling
app.use((err, req, res, next) => {
    logger.error(err.stack);
    res.status(500).send('Error en el servidor');
});

app.listen(PORT, () => {
    logger.info(`🚀 Servidor de Phishing ejecutándose en http://localhost:${PORT}`);
    logger.info(`Enlace de prueba: http://localhost:${PORT}/phish/tiktok`);
});