import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dataDir = path.join(root, "data");

const manifestPath = path.join(dataDir, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

const episodes = await Promise.all(
  manifest.episodes.map(async (episode) => {
    const episodePath = path.resolve(dataDir, episode.dataUrl);
    return JSON.parse(await readFile(episodePath, "utf8"));
  }),
);

const bundle = {
  generatedAt: new Date().toISOString(),
  manifest,
  episodes,
};

const output = `window.HER_BAD_NAME_DATA = ${JSON.stringify(bundle, null, 2)};\n`;
await writeFile(path.join(dataDir, "episode-bundle.js"), output, "utf8");

console.log(`Wrote data/episode-bundle.js with ${episodes.length} episodes.`);
