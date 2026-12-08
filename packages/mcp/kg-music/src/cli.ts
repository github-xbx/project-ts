#!/usr/bin/env node
import { createServer } from "./create-server.js";
import { startStdioServer } from "./runtime.js";
import { exampleModules } from "./examples/index.js";

const app = await createServer({
  name: "kg-music",
  version: "0.1.0",
  modules: exampleModules,
});

await startStdioServer(app);
