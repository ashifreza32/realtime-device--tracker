const express = require("express");
const path = require("path");
const app=express();
const http=require("http");
const socketio= require("socket.io");
const server = http.createServer(app);
const io=socketio(server);



app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));

io.on("connection", (socket) => {
  socket.on("send-location",function(data){
    io.emit("recive-location",{id: socket.id,...data})
  })
  

  socket.on("disconnect", () => {
    io.emit("User-disconnected", socket.id)
  })
})
app.get("/",(req,res)=>{
    res.render("index")
});
app.get("/a",(req,res)=>{
    res.send("hello");
});

server.listen(3000);