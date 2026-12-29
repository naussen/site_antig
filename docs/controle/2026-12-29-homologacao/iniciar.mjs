import http from "node:http";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { existsSync } from "node:fs";

const host = "127.0.0.1";
const port = 3210;
const root = "C:/PRO/homologacao-t10-t11";
const projects = { site: 3211, legis: 3212 };
const children = [];
const integrated = process.argv[2] === "--integrado";
const origin = "http://" + host + ":" + port;
const localEnv = {
  NODE_ENV: "production",
  NEXT_TELEMETRY_DISABLED: "1",
  NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:57321",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "visual-regression-placeholder",
  NEXT_PUBLIC_SITE_URL: origin,
};
for (const name of ["SystemRoot", "PATH", "TEMP", "TMP", "ComSpec"]) {
  if (process.env[name]) localEnv[name] = process.env[name];
}
if (integrated) {
  const health = await fetch(localEnv.NEXT_PUBLIC_SUPABASE_URL + "/auth/v1/health", {
    signal: AbortSignal.timeout(4000), redirect: "error",
  }).catch(() => null);
  if (!health?.ok) throw new Error("Auth local indisponível em 127.0.0.1:57321.");
  if (!process.env.PRO_HOMOLOG_PUBLIC_ANON) throw new Error("Configuração pública local pendente.");
  localEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY = process.env.PRO_HOMOLOG_PUBLIC_ANON;
  for (const name of Object.keys(projects)) {
    const cwd = join(root, name + "-integrado");
    if (!existsSync(join(cwd, "node_modules/next/dist/bin/next"))) {
      throw new Error("Prepare a cópia integrada em " + cwd);
    }
    await new Promise((resolve, reject) => {
      const build = spawn(process.execPath, ["node_modules/next/dist/bin/next", "build", "--webpack"],
        { cwd, env: localEnv, windowsHide: true, stdio: "inherit" });
      build.once("error", reject);
      build.once("exit", (code) => code === 0 ? resolve() : reject(new Error("Falha ao compilar " + name)));
    });
  }
}

const gateway = http.createServer((req, res) => {
  const read = ["GET", "HEAD"].includes(req.method);
  if (req.headers.host !== host + ":" + port || (!read && (!integrated || req.headers.origin !== origin))) {
    res.writeHead(403).end();
    return;
  }
  if (req.url === "/") {
    res.writeHead(302, { location: "/resumos/amostra" }).end();
    return;
  }
  const app = req.url.split(/[/?]/)[1];
  if (!["legis", "resumos"].includes(app)) {
    res.writeHead(404).end();
    return;
  }
  const upstream = http.request({
    hostname: host,
    port: app === "legis" ? projects.legis : projects.site,
    path: req.url,
    method: req.method,
    headers: { ...req.headers, "x-forwarded-host": req.headers.host, "x-forwarded-proto": "http" },
  }, (reply) => {
    const headers = { ...reply.headers };
    const originalPolicy = headers["content-security-policy"];
    headers["content-security-policy"] = [
      ...(originalPolicy ? [originalPolicy] : []),
      "connect-src 'self'" + (integrated ? " http://127.0.0.1:57321" : "") +
        "; form-action 'self'; frame-src 'none'; img-src 'self' data: blob:",
    ];
    headers["x-robots-tag"] = "noindex, nofollow";
    res.writeHead(reply.statusCode, headers);
    reply.pipe(res);
  });
  upstream.on("error", () => res.writeHead(503).end("Aplicacao local indisponivel"));
  req.pipe(upstream);
});

let stopping = false;
function stop() {
  if (stopping) return;
  stopping = true;
  gateway.close();
  for (const child of children) child.kill();
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
gateway.on("error", stop);
for (const [name, appPort] of Object.entries(projects)) {
  const cwd = join(root, integrated ? name + "-integrado" : name);
  if (!existsSync(join(cwd, ".next", "BUILD_ID"))) {
    stop();
    throw new Error("Compile o projeto " + name + " antes de iniciar.");
  }
  const child = spawn(process.execPath, [
    "node_modules/next/dist/bin/next", "start", "-H", host, "-p", String(appPort),
  ], { cwd, env: localEnv, windowsHide: true, stdio: "inherit" });
  children.push(child);
  child.once("exit", stop);
  child.once("error", stop);
}
gateway.listen(port, host, () => console.log(integrated ? "Integrado" : "Leitura", origin));
