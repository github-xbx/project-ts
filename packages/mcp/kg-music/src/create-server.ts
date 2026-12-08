import { McpApp } from "./app.js";
import type { McpServerOptions } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ServerInfo } from "./app.js";
import type { McpModule } from "./module.js";

export interface CreateServerOptions extends ServerInfo {
  modules?: McpModule[];
  serverOptions?: McpServerOptions;
}

/** 创建服务实例并依次注册所有模块 */
export async function createServer(options: CreateServerOptions): Promise<McpApp> {
  const app = new McpApp(
    { name: options.name, version: options.version },
    options.serverOptions,
  );

  for (const module of options.modules ?? []) {
    await module.register(app);
  }

  return app;
}
