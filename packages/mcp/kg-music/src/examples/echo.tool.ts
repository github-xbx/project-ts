import { z } from "zod";
import { defineModule } from "../module.js";

/** 示例工具：把输入消息原样返回 */
export const echoTool = defineModule({
  name: "echo-tool",
  register(app) {
    app.tool(
      "echo",
      {
        title: "Echo",
        description: "返回传入的消息，用于验证服务是否可用",
        inputSchema: {
          message: z.string().describe("需要回显的文本"),
        },
      },
      async ({ message }) => ({
        content: [{ type: "text", text: `Echo: ${message}` }],
      }),
    );
  },
});
