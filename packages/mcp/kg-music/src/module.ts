import type { McpApp } from "./app.js";

/**
 * 功能模块：把 tools / resources / prompts 按业务拆分到独立文件，
 * 再通过 modules 数组交给 createServer 统一注册。
 */
export interface McpModule {
  name: string;
  register(app: McpApp): void | Promise<void>;
}

export function defineModule(module: McpModule): McpModule {
  return module;
}
