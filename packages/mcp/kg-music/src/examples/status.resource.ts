import { defineModule } from "../module.js";

/** 示例资源：暴露服务运行状态 */
export const statusResource = defineModule({
  name: "status-resource",
  register(app) {
    app.resource(
      "framework-status",
      "mcp://framework/status",
      {
        title: "Framework Status",
        description: "当前 MCP 框架服务的运行状态",
        mimeType: "application/json",
      },
      (uri) => ({
        contents: [
          {
            uri: uri.toString(),
            mimeType: "application/json",
            text: JSON.stringify({ status: "ok", time: new Date().toISOString() }),
          },
        ],
      }),
    );
  },
});
