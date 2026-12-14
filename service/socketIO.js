const { Server } = require("socket.io")

const socketIOConnect = async () => {
    try {
        const io = new Server(
            {
                cors: {
                    origin: 'http://localhost:5173',
                }
            }
        );

        io.on("connection", (socket) => {
            console.log(socket?.id);

            socket.emit("message", "Welcome to chat")
            socket.on("send_msg", ({ to, message }) => {
                console.log("msg", to, message);
                io.to(to).emit("reciver_msg",message)

            })

            socket.on("join_group",(group)=>{
                console.log(group);
                socket.join(group)
            })

            
        })

        io.listen(5000, () => {
            console.log("SocketIo is running on port 5000");
        });
    } catch (error) {
        console.log(error);
    }
}
module.exports = socketIOConnect