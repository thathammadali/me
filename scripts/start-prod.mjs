import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const isWin = process.platform === "win32";
const npmCmd = isWin ? "npm.cmd" : "npm";
const env = { ...process.env, NODE_OPTIONS: "--no-deprecation" };

// Ensure local upload directories exist before Payload boots
fs.mkdirSync(path.resolve("uploads/media"), { recursive: true });
fs.mkdirSync(path.resolve("uploads/models"), { recursive: true });

function runStep(args) {
  const res = spawnSync(npmCmd, args, { stdio: "inherit", env });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

runStep(["run", "migrate"]);
runStep(["run", "payload", "--", "run", "src/payload/seed.ts"]);

const server = spawn(npmCmd, ["run", "start"], { stdio: "inherit", env });

for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => server.kill(signal));
}

server.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 0);
});
