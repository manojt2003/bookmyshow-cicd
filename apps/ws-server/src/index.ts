import {WebSocketServer} from "ws"
import {prismaClient} from "@repo/db/client"

let server = new WebSocketServer({
  port: 3001
})

server.on("connection", async (socket) => {
  let res = await prismaClient.user.create({
    data: {
      username: Math.random().toString(),
      password: Math.random().toString()
    }
  })
  console.log(res);
  socket.send("HI, your connected to websocket")
})
