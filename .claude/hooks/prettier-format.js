const { execSync } = require("child_process");

let data = "";
process.stdin.on("data", (chunk) => (data += chunk));
process.stdin.on("end", () => {
  try {
    const { file_path } = JSON.parse(data);
    if (file_path && /\.(ts|tsx|js|jsx|mjs|json|css|md)$/.test(file_path)) {
      execSync(`npx prettier --write "${file_path}"`, { stdio: "inherit" });
    }
  } catch (_e) {
    // 포맷 실패 시 조용히 무시
  }
});
