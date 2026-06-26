const express = require("express");
const app = express();
const http = require("http");
const server = http.createServer(app);
const socketIo = require("socket.io");
const io = socketIo(server);
const path = require("path");

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")))

io.on("connection", (socket)=>{
    socket.on("send-location", (data)=>{
        io.emit("receive-location", {id: socket.id, ...data });
    });
    socket.on("disconnect", ()=>{
        io.emit("user-disconnect", socket.id);
    })
});

app.get("/", (req, res)=>{
    res.render("index")
});

server.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});