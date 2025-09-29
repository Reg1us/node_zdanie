const express = require('express');
const path = require('path');
const app = express();

const images = [
    '/images/obrazek1.jpg',
    '/images/obrazek2.jpg',
    '/images/obrazek3.jpg',
    '/images/obrazek4.jpg',
    '/images/obrazek5.jpg',
    '/images/obrazek6.jpg'
];

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    const randomImage = images[Math.floor(Math.random() * images.length)];
    res.sendFile(path.join(__dirname, 'views', 'index.html').replace(/\\/g, '/'));
});

app.get('/random-image', (req, res) => {
    const randomImage = images[Math.floor(Math.random() * images.length)];
    res.json({ image: randomImage });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serwer działa na http://localhost:${PORT}`);
});