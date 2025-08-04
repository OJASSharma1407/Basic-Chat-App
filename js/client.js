const socket  = io('http://localhost:8000');

const form = document.getElementById("send-container");
const msgInput = document.getElementById('messageInp');
const msgContainer = document.querySelector('.container');

const username = prompt('Enter your name');
socket.emit('new-user-joined',username);


const append = (msg,pos)=>{
   const msgElement =  document.createElement('div');
   msgElement.classList.add('message');
   msgElement.classList.add(pos);
   msgElement.innerText = msg;
   msgContainer.append(msgElement);
}

socket.on('user-joined',(name)=>{
    append(`${name} joined The chat`,'right');
})

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const msg = msgInput.value;
    append(`You: ${msg}`,'right');
    socket.emit('send-msg',msg);
    msgInput.value = '';
    
})

socket.on('recive',(data)=>{
    append(`${data.name}: ${data.message}`,'left');
})