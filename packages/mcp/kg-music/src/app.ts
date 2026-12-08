import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type {
  McpServerOptions,
  PromptCallback,
  ReadResourceCallback,
  ResourceMetadata,
  ToolCallback,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ZodRawShapeCompat } from "@modelcontextprotocol/sdk/server/zod-compat.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { Transport } from "@modelcontextprotocol/sdk/shared/transport.js";

export interface ServerInfo {
  name: string;
  version: string;
}

/** 对官方 McpServer 的轻封装：统一注册入口 + 生命周期管理 */
export class McpApp {
  readonly server: McpServer;
  private started = false;

  constructor(info: ServerInfo, options?: McpServerOptions) {
    this.server = new McpServer(info, options);
  }

  /** 注册工具：传入 zod 的 inputSchema，回调参数会自动推导为对应类型 */
  tool<Args extends ZodRawShapeCompat>(
    name: string,
    config: {
      title?: string;
      description?: string;
      inputSchema?: Args;
    },
    callback: ToolCallback<Args>,
  ): this {
    this.server.registerTool(name, config, callback);
    return this;
  }

  /** 注册静态资源（固定 URI） */
  resource(
    name: string,
    uri: string,
    config: ResourceMetadata,
    callback: ReadResourceCallback,
  ): this {
    this.server.registerResource(name, uri, config, callback);
    return this;
  }

  /** 注册提示词模板 */
  prompt<Args extends ZodRawShapeCompat>(
    name: string,
    config: {
      title?: string;
      description?: string;
      argsSchema?: Args;
    },
    callback: PromptCallback<Args>,
  ): this {
    this.server.registerPrompt(name, config, callback);
    return this;
  }

  /** 连接到传输层，默认使用 stdio */
  async listen(transport: Transport = new StdioServerTransport()): Promise<void> {
    if (this.started) {
      throw new Error("McpApp 已启动，不能重复 listen()");
    }
    await this.server.connect(transport);
    this.started = true;
  }

  async close(): Promise<void> {
    if (!this.started) return;
    await this.server.close();
    this.started = false;
  }
}
