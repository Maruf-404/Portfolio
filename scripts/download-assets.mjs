// Downloads all assets from majd-portfolio.framer.website to public/
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const CDN = "https://framerusercontent.com";

const ASSETS = [
  // [source path, local path]
  ["/images/haSjyjpt7FyCjJUBvXtmzCMSEQg.png", "images/avatar-portrait.png"],
  ["/images/lIIjRX5gxRdY7UWw5wqIXicPOA.png", "images/holo-bolt.png"],
  ["/images/OLDYsHB9RMavvQrkVRNy08ZXYE.png", "images/holo-star.png"],
  ["/images/VNXQLcPHw9VbVzy6BDpZ8pUsaU.png", "images/project-1.png"],
  ["/images/WgEHVRrQs62rgxlzrnXJJ8rr4.png", "images/project-2.png"],
  ["/images/I3azeVtkvdKBGl9TX38tUdXEb0.png", "images/project-3.png"],
  ["/images/1C3zqERGdc7pqPIbDxtBaD4VGiQ.png", "images/project-4.png"],
  ["/images/kAftuUN9iRKwIt9M6RqZo9NS314.jpg", "images/author-1.jpg"],
  ["/images/HqoHkPp6dpJFdgMqUKIaAXmy7o.jpg", "images/author-2.jpg"],
  ["/images/Y9KmJAQ4w53hsc4jJojfokLZ7D8.jpg", "images/author-3.jpg"],
  ["/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg", "images/author-4.jpg"],
  ["/images/MG7SSqT3AUbDDMeyGynYFWvAWI.png", "images/logo-1.png"],
  ["/images/yceQCLz3chOtgu2oZRjmfEKjY.png", "images/logo-2.png"],
  ["/images/gN85dqTeMmVvE57UMiHhgeL4P4.png", "images/logo-3.png"],
  ["/images/WsYTUG4cqmLIU4lwbMUQX7FdOY.png", "images/logo-4.png"],
  ["/images/lxtBXj3G7Bloek83WxPY1ZUuw0Q.png", "images/blog-1.png"],
  ["/images/ic9k42rYytbJtnRUJXdcNxCHSc.png", "images/blog-2.png"],
  ["/images/MWSFsHfw8FDzKSMZllibGDMY4CU.png", "images/blog-3.png"],
  ["/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png", "images/noise.png"],
  ["/images/ue9IClg37SpZ5YcBTAPeavvDUNo.png", "seo/favicon.png"],
  ["/images/2A4lf8gU9etLcIDR9C9ORxNgks.png", "seo/favicon-alt.png"],
  ["/assets/BMKOu79jBtM2GOCccyl1NoizDoU.png", "seo/og-image.png"],
];

const publicDir = new URL("../public/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

async function download([src, dest]) {
  const url = CDN + src;
  const target = join(publicDir, dest);
  await mkdir(dirname(target), { recursive: true });
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(target, buf);
  console.log(`ok  ${dest}  (${(buf.length / 1024).toFixed(1)} kB)`);
}

const failures = [];
for (let i = 0; i < ASSETS.length; i += 4) {
  const batch = ASSETS.slice(i, i + 4);
  const results = await Promise.allSettled(batch.map(download));
  results.forEach((r, j) => {
    if (r.status === "rejected") {
      failures.push(batch[j][0]);
      console.error(`FAIL ${batch[j][0]}: ${r.reason.message}`);
    }
  });
}

if (failures.length) {
  console.error(`\n${failures.length} downloads failed`);
  process.exit(1);
}
console.log(`\nAll ${ASSETS.length} assets downloaded.`);
