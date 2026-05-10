const socket = io();

function join(){
    const name = document.getElementById("name").value;
    socket.emit('join', name);
}

function send(){
    const msg = document.getElementById("msg").value;
    socket.emit('chat message', msg);
    document.getElementById("msg").value = "";
}

socket.on('message', function(msg){
    const li = document.createElement('li');
    li.innerText = msg;
    document.getElementById("messages").appendChild(li);
});