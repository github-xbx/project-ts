import { exec } from "child_process";
import { promisify } from "util";


const execAsync = promisify(exec);

interface BuildCodeResult {
    stdout: string;
    stderr: string;
}

const buildCode: (path: string, command: string) => Promise<BuildCodeResult> = async (path, command) => {
   
    console.log(`\n🚀 执行构建命令：${command}`);
    const { stdout, stderr } = await execAsync(command, { cwd: path, maxBuffer: 1024 * 1024 * 10 }); // 设置最大缓冲区为 10MB
    if (stdout) console.log(stdout);
    if (stderr) console.log(stderr);
    console.log("✅ 构建成功\n");
    return { stdout, stderr };
};


export { buildCode };