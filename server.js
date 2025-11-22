const express = require('express');
const app = express(); //instance creation
const port = 3003;

app.use(express.json());


const userRoutes = require('./routes/userRoutes');

app.use('/api/users', userRoutes);

// 404 middleware
app.use((req, res, next) => {
    res.sendStatus(404).json({
        ststusCode: 404,
        message: 'Resource not found'
    });
})

app.listen( port, () => {
    console.log(' server is running on port ' + port);
});