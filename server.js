const express = require('express');

const app = express();

const clientRoutes = require('./routes/clients');
const orderRoutes = require('./routes/orders');

app.use('/api/clients', clientRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'API rodando!',
        timestamp: new Date().toISOString()
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${3000}`);
});

module.exports = app;
