import { buildTool } from "./tools/index";

buildTool().catch((error) => {
   console.error("[my-mcp-server] fatal:", error);
   process.exit(1);
});