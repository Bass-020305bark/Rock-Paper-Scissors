import express from 'express';
import http from 'http';
import path from 'path';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
let roomFull = false;

app.set('view engine' , 'ejs');
app.set("views",path.join(__dirname,"views"));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,"views")));

let PORT = 3001;

const server = http.createServer(app);

const io = new  Server(server);

var userValues = [];

app.get("/", (req,res)=>{
    res.render("gameMenu");
})

app.get("/computer" , (req,res)=>{
    return res.render("computer");
})

app.get("/twoPlayer" ,(req,res)=>{
    res.render("twoPlayer");
})


io.on("connection" , (socket)=>{

    
    socket.on("join-room" , (room)=>{
        const roomSize = io.sockets.adapter.rooms.get(room)?.size || 0;
        if(roomSize>=2){
            roomFull = true;
            io.emit("roomFull");
        }
        else if(roomFull){
            io.emit("roomFull");
        }
        else{
            console.log(roomSize);
            socket.join(room);
        }
    })

    socket.on("player1-value" , ({p1_value,roomName})=>{

        userValues.push(p1_value);
        socket.to(roomName).emit("player2-value" , p1_value);
        if(userValues.length==2){
            io.to(roomName).emit("Ready-to-validate");
            userValues.length = 0;
        }
    });

})

server.listen(PORT , ()=>{
    console.log("Server running on port : "+PORT);
})