import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(process.env.BASE_URL || "http://127.0.0.1:3101");
await page
  .getByRole("heading", { name: /Spend less\.\s*Build more\./ })
  .waitFor();
await mkdir("screenshots", { recursive: true });
await page.screenshot({ path: "screenshots/01-landing.png" });
await page.getByRole("button", { name: "Try example" }).click();
await page.getByLabel("Requests / month").fill("45000");
await page.reload();
await page.getByLabel("Requests / month").waitFor();
if ((await page.getByLabel("Requests / month").inputValue()) !== "45000")
  throw Error("Persistence failed");
await page.getByRole("button", { name: "Calculate savings" }).click();
await page.getByRole("heading", { name: "Make every token count." }).waitFor();
await page
  .locator("#result")
  .screenshot({ path: "screenshots/02-results.png" });
const url = await page
  .getByRole("link", { name: "Open report" })
  .getAttribute("href");
const shared = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
await shared.goto(url);
await shared
  .getByRole("heading", { name: "Make every token count." })
  .waitFor();
await shared.screenshot({
  path: "screenshots/03-mobile-report.png",
  fullPage: true,
});
if (await shared.getByText("Support assistant", { exact: true }).count())
  throw Error("PII sanitization failed");
const og = await shared.request.get(url + "/opengraph-image");
if (!og.ok() || !og.headers()["content-type"].includes("image/png"))
  throw Error("OG image failed: " + og.status());
await page.getByRole("button", { name: "Describe in plain English" }).click();
await page
  .getByLabel("Describe your workload")
  .fill("We use 40k chats each month.");
await page.getByRole("button", { name: "Extract workload" }).click();
await page
  .getByText("AI is not configured. Please use the manual form.")
  .waitFor();
if (errors.length) throw Error(errors.join("; "));
console.log(
  "PASS: desktop, mobile public report, persistence, sanitized name, OG PNG, AI-off fallback.",
);
await browser.close();
