// Capture real browser screenshots during a scripted walkthrough; convert PNG frames to MP4 with ffmpeg.
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await mkdir("/tmp/meterline-demo-frames", { recursive: true });
let n = 0;
async function capture(seconds) {
  for (let i = 0; i < seconds * 2; i++) {
    await page.screenshot({
      path: `/tmp/meterline-demo-frames/frame-${String(n++).padStart(4, "0")}.png`,
    });
    await page.waitForTimeout(500);
  }
}
await page.goto(process.env.BASE_URL || "http://127.0.0.1:3101");
await capture(3);
await page.getByRole("button", { name: "Try example" }).click();
await page.getByLabel("Requests / month").scrollIntoViewIfNeeded();
await capture(3);
await page.getByLabel("Requests / month").fill("45000");
await capture(2);
await page.getByRole("button", { name: /Calculate savings/ }).click();
await page.locator("#result").scrollIntoViewIfNeeded();
await capture(5);
await page.getByText("Where the savings come from").scrollIntoViewIfNeeded();
await capture(4);
await page.getByText("Model options").scrollIntoViewIfNeeded();
await capture(4);
await page.getByRole("link", { name: "Open report" }).scrollIntoViewIfNeeded();
await capture(4);
const link = await page
  .getByRole("link", { name: "Open report" })
  .getAttribute("href");
await page.goto(link);
await capture(4);
await browser.close();
