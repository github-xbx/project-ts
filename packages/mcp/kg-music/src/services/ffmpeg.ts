import { createFFmpeg } from "@ffmpeg/ffmpeg";
import type { FFmpeg } from "@ffmpeg/ffmpeg";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

let instance: FFmpeg | undefined;
let loading: Promise<FFmpeg> | undefined;

async function loadFFmpeg(): Promise<FFmpeg> {
  const corePath = require.resolve("@ffmpeg/core-st/dist/ffmpeg-core.js");
  const ffmpeg = createFFmpeg({ log: false, mainName: "main", corePath });

  /*
   * Node 22 的全局 fetch 不支持本地文件路径，会干扰 Emscripten
   * 读取 ffmpeg-core.wasm；临时关闭后让它走 fs 回退逻辑。
   */
  const originalFetch = globalThis.fetch;
  globalThis.fetch = undefined as unknown as typeof fetch;
  try {
    await ffmpeg.load();
  } finally {
    globalThis.fetch = originalFetch;
  }

  return ffmpeg;
}

/** 获取单例 FFmpeg 实例（首次调用时才加载 WASM，约 24MB 内存） */
export function getFFmpeg(): Promise<FFmpeg> {
  if (instance?.isLoaded()) return Promise.resolve(instance);

  if (!loading) {
    loading = loadFFmpeg()
      .then((ffmpeg) => {
        instance = ffmpeg;
        return ffmpeg;
      })
      .finally(() => {
        loading = undefined;
      });
  }

  return loading;
}

/** 执行 ffmpeg 命令，参数与原生 CLI 一致 */
export async function runFFmpeg(args: string[]): Promise<FFmpeg> {
  const ffmpeg = await getFFmpeg();
  await ffmpeg.run(...args);
  return ffmpeg;
}
