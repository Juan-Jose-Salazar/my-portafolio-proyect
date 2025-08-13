const express = require('express');
const path = require('path');

const app = express();

// 1. Configura Pug como motor de vistas
app.set('view engine', 'pug');
app.set('views','./views')

// 2. Sirve archivos estáticos desde la carpeta 'public'
app.use(express.static('src'))
app.use(express.static('public'))
// 3. Ruta principal para renderizar index.pug
app.get('/', (req, res) => {
  res.render('index'); // busca views/index.pug
});

// 4. Inicia el servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});