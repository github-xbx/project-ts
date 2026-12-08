import { execFile } from "node:child_process";
import { promisify } from "node:util";
import ffmpegPath from "ffmpeg-static";

const execFileAsync = promisify(execFile);

export interface FFmpegResult {
  stdout: string;
  stderr: string;
}

/** ffmpeg-static 提供的可执行文件路径（若不可用则为 null） */
export function getFFmpegPath(): string | null {
  return ffmpegPath ?? null;
}

/**
 * 执行 ffmpeg 命令。
 * 参数与原生 CLI 一致，例如 ["-i", "in.mp3", "out.wav"]。
 */
export async function runFFmpeg(
  args: string[],
  options?: { cwd?: string; timeout?: number; maxBuffer?: number },
): Promise<FFmpegResult> {
  if (!ffmpegPath) {
    throw new Error("ffmpeg-static 未提供可用的 ffmpeg 可执行文件");
  }

  const { stdout, stderr } = await execFileAsync(ffmpegPath, args, {
    cwd: options?.cwd,
    timeout: options?.timeout ?? 0,
    maxBuffer: options?.maxBuffer ?? 16 * 1024 * 1024,
  });

  return { stdout, stderr };
}
