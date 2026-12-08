import type { McpApp } from "./app.js";

/** 启动 stdio 服务，并优雅处理退出信号 */
export async function startStdioServer(app: McpApp): Promise<void> {
  const shutdown = (signal: string): void => {
    console.error(`[kg-music] 收到 ${signal}，正在关闭服务...`);
    void app.close().finally(() => process.exit(0));
  };

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));

  await app.listen();
}
