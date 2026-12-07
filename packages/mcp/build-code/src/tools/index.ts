
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { buildCode } from "../resources/build";


//1.创建服务器实例
const server = new McpServer({
    name: "build-code-server",
    version: "1.0.0",
});



//2.注册一个 tools
server.registerTool(
    'build-code-tool',
    {
        title: 'Build Code Tool',
        description: '在指定目录执行 构建，并返回结果。',
        inputSchema: {
            projectPath: z.string().describe('项目路径'),
            command: z.string().describe('构建命令'),
        },
    },
    async ({ projectPath, command }) => {
        console.log(`[build-code-tool] 执行构建命令: ${command} 在路径: ${projectPath}`);

        // 你的构建逻辑...
        try {
            // const result = await execAsync(command, { cwd: projectPath });

            const result = await buildCode(projectPath, command);
            console.log(`[build-code-tool] 构建结果: ${result.stdout}`);
            if (result.stderr) {
                console.log(`[build-code-tool] 构建错误: ${result.stderr}`);
            }

            return {
                content: [{ type: 'text', text: `构建成功：${command} @ ${projectPath}` }],
            };
        } catch (err) {
            return {
                content: [{ type: 'text', text: `构建失败：${(err as Error).message}` }],
                isError: true,
            };
        }
    }
    
    
)


//3.启动服务器 stdio 
async function  main(){
    const transport = new StdioServerTransport();
    await server.connect(transport);
}





export {main as buildTool}; 

