const express = require('express')
const app = express();
const port = 3000;



app.set('view engine', 'pug');
app.set('views', './views');


app.use(express.static('src'))

app.get('/', (req, res) =>{
    res.send('my portafolio proyect')
});


app.listen(port, () =>{
    console.log(`app listening on port ${port}`)
});