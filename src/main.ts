import { port } from "./config.js";
import packageJson from "../package.json" with { type: "json" };
import { WsClient } from "./webSocket/client.js"



console.log(`Starting ${packageJson.name} v${packageJson.version}...`);


console.log("1111111111")


const client = new WsClient()

client.sendMessage({type: "reg" ,text:"666666"})

client.getClient().on("message",(data) => {
  console.log("接受 WebSocket Server 的消息 =>",data)
})


