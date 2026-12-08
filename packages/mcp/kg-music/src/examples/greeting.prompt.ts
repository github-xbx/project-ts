import { z } from "zod";
import { defineModule } from "../module.js";

/** 示例提示词：按姓名生成问候语 */
export const greetingPrompt = defineModule({
  name: "greeting-prompt",
  register(app) {
    app.prompt(
      "greeting",
      {
        title: "Greeting",
        description: "生成一个问候提示词",
        argsSchema: {
          name: z.string().describe("被问候者的名字"),
        },
      },
      ({ name }) => ({
        messages: [
          {
            role: "user",
            content: { type: "text", text: `你好，${name}！很高兴见到你。` },
          },
        ],
      }),
    );
  },
});
