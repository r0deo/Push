const http = require("http");
const { WebSocketServer } = require("ws");

const server = http.createServer();
const wss = new WebSocketServer({ server });

const connections = [];

wss.on("connection", (ws) => {
    connections.push(ws);
    console.log(`New client connected. Total: ${connections.length}`);

    // Notify everyone someone joined
    connections.forEach(c => {
        if (c.readyState === ws.OPEN)
            c.send(`User joined! Total users: ${connections.length}`);
    });

    // When a message is received, broadcast to everyone
    ws.on("message", (message) => {
        console.log(`Received: ${message}`);
        connections.forEach(c => {
            if (c.readyState === ws.OPEN)
                c.send(message.toString());
        });
    });

    // When a client disconnects, remove them
    ws.on("close", () => {
        const index = connections.indexOf(ws);
        connections.splice(index, 1);
        console.log(`Client disconnected. Total: ${connections.length}`);
    });
});

server.listen(8080, () => console.log("Server is running on port 8080"));