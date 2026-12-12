import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const groups = runInNewContext(readFileSync("projects.js", "utf8") + "\nprojectGroups");
const projects = [...groups.handhelds, ...groups.music, ...groups.related];
const latest = [];

for (const { repo } of projects) {
  // Order by publication time, including releases made from older commits.
  const result = execFileSync("gh", [
    "api", "--paginate", "repos/game-de-it/" + repo + "/releases?per_page=100",
    "--jq", ".[] | select(.draft == false and .prerelease == false and .published_at != null) | {tag: .tag_name, published: .published_at}"
  ], { encoding: "utf8" });
  const stable = result.trim().split("\n").filter(Boolean).map(line => JSON.parse(line));
  stable.sort((a, b) => b.published.localeCompare(a.published));
  if (stable.length) latest.push({ repo, ...stable[0] });
}

latest.sort((a, b) => b.published.localeCompare(a.published) || a.repo.localeCompare(b.repo));
const top = latest.slice(0, 5);
console.log("Checked", projects.length, "repositories.", top);
writeFileSync("releases.js", "const latestReleases = " + JSON.stringify(top, null, 2) + ";\n");
