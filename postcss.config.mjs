import { createRequire } from "node:module";

const require = createRequire(`${process.cwd()}/postcss.config.mjs`);
const tailwindcss = require("@tailwindcss/postcss");

const config = { plugins: [tailwindcss()] };
export default config;
