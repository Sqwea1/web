const express = require('express');
const bodyParser = require('body-parser');
const rest = require('./rest');
const path = require('path');

const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(bodyParser.json());
app.use(express.static('public'));

app.use('/', rest);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.get('/chat', (req, res) => {
    res.render('chat');
});

let secret = Math.floor(Math.random() * 100) + 1;

io.on('connection', (socket) => {

    socket.on('join', (name) => {
        socket.name = name;
        io.emit('message', name + ' подключился');
    });

    socket.on('chat message', (msg) => {

        let num = parseInt(msg);

        if (!isNaN(num)) {

            if (num === secret) {
                io.emit('message', socket.name + ' угадал число ' + secret);
                secret = Math.floor(Math.random() * 100) + 1;
            } 
            else if (num < secret) {
                socket.emit('message', 'Больше');
            } 
            else {
                socket.emit('message', 'Меньше');
            }

        } else {
            io.emit('message', socket.name + ': ' + msg);
        }
    });

    socket.on('disconnect', () => {
        if(socket.name)
            io.emit('message', socket.name + ' вышел');
    });

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log('Server started on port ' + PORT);
});