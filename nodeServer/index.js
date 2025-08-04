const cors = {
    origin: 'http://127.0.0.1:5500', // 👈 Allow your frontend origin
    methods: ['GET', 'POST'],
    credentials: true // optional, if you’re using cookies
};

const io = require('socket.io')(8000, {
    cors: cors

});

const users = {};

io.on('connection',socket=>{
    socket.on('new-user-joined',name=>{
        console.log("new user",name);
        users[socket.id] = name;
        socket.broadcast.emit('user-joined',name);
    })

    socket.on('send-msg',msg=>{
        socket.broadcast.emit('recive',{message:msg,name:users[socket.id]})
    })

})