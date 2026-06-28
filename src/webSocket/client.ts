import { SmartSocket } from "smart-ws";
import WebSocket from "ws";



type ServerMessage = {
    type: "message" | "event" |"pong", //类型
    paylod: {
        text?: string, //文本
        name?: string,  //名称
    }
}


type ClientMessage = {
    type?: "ping" | "reg"
    text?: string
}




export class WsClient {
    /** 客户端连接对象 */
    private client: SmartSocket<ServerMessage, ClientMessage>;


    /** 构造函数 */
    constructor(){
        // 创建web client 客户端
        this.client = new SmartSocket<ServerMessage, ClientMessage>(
            "ws://127.0.0.1:10001/ws/test",{
                // 在 Node.js 中，必须通过 createWebSocket 提供实现
                createWebSocket: WebSocket as any,   // 直接传递类,
                //客户端重连机制设置
                reconnect:{  
                    retries: 3,        // 最多重试3次
                    minDelay: 1000,     // 初始延迟1秒
                    maxDelay: 30000,    // 最大延迟30秒
                    factor: 1.5,
                    jitter: 0.3
                },
                //心跳
                heartbeat:{
                    interval: 15000,    // 每15秒发送一次ping
                    timeout: 3000,      // 等待pong超时时间3秒
                    message: { type: "ping" } // 可以发送自定义对象
                },
                //缓存
                buffer: {
                    max: 100,           // 最多缓存100条消息
                    dropStrategy: "newest" // 队列满时丢弃最新消息
                },
                //支持 json
                json: true
            });
        this.client.on("open", () => {
            console.log("连接建立成功")
        })

        this.client.on("error", (err) => {
            console.error("连接发生错误", err)
        })


    }


    /** 获取客户端对象 */
    public getClient(): SmartSocket{
        return this.client;
    }


    public sendMessage(obj: ClientMessage){
        this.client.send(obj)
    }



}

















