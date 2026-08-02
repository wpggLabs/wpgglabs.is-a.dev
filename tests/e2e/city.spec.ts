import { expect, test, type Page } from "@playwright/test";

async function openMobileCity(page: Page) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await expect(page.getByRole("button", { name: "Open QuickReceipt" })).toBeVisible();
}

test("hydrates a long-lived static build without console or page errors", async ({ page }) => {
  const errors: string[] = [];
  const failedResponses: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
  });

  // Reproduce the original failure: the browser clock is two days beyond the
  // build clock. Rendered relative labels must still use the serialized time.
  await page.addInitScript(() => {
    const realNow = Date.now.bind(Date);
    Date.now = () => realNow() + 48 * 60 * 60 * 1000;
  });

  await page.goto("./");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("heading", { name: /city of projects/i })).toBeAttached();
  expect({ errors, failedResponses }).toEqual({ errors: [], failedResponses: [] });
});

test("prefixes internal news links for the GitHub Pages project path", async ({ page }) => {
  await openMobileCity(page);
  await page.getByRole("button", { name: "News Newsstand", exact: true }).click();

  const dialog = page.getByRole("dialog", { name: "City News" });
  const quickReceipt = dialog.getByRole("link", { name: /QuickReceipt shipping/i });
  const finishDose = dialog.getByRole("link", { name: /FinishDose moves/i });

  await expect(quickReceipt).toHaveAttribute("href", "/wpgglabs.is-a.dev/privacy/quickreceipt/");
  await expect(finishDose).toHaveAttribute("href", "/wpgglabs.is-a.dev/privacy/finishdose/");

  await expect.poll(async () => (await page.request.get("privacy/quickreceipt/")).status()).toBe(200);
  await expect.poll(async () => (await page.request.get("privacy/finishdose/")).status()).toBe(200);
});

test("makes the semantic project list visible before any descendant receives focus", async ({
  page,
}) => {
  await page.goto("./");
  await page.keyboard.press("Tab");

  const skip = page.getByRole("link", { name: /open the text project list/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");

  const projectIndex = page.locator("#project-index");
  await expect(projectIndex).toHaveCSS("position", "fixed");
  const box = await projectIndex.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(100);
  expect(box?.height ?? 0).toBeGreaterThan(100);

  await page.keyboard.press("Tab");
  await expect(
    projectIndex.getByRole("link", { name: "Return to the city experience" }).first(),
  ).toBeFocused();
});

test("keeps the complete background inert while a modal is open and restores focus", async ({
  page,
}) => {
  await openMobileCity(page);
  const opener = page.getByRole("button", { name: "Open QuickReceipt" });
  await opener.click();

  await expect(page.getByRole("dialog", { name: "QuickReceipt" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close panel (Escape)" })).toBeFocused();
  expect(
    await page.locator("#city-experience").evaluate((element) =>
      element.parentElement?.hasAttribute("inert"),
    ),
  ).toBe(true);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "QuickReceipt" })).toBeHidden();
  await expect(opener).toBeFocused();
  expect(
    await page.locator("#city-experience").evaluate((element) =>
      element.parentElement?.hasAttribute("inert"),
    ),
  ).toBe(false);
});

test("implements roving keyboard tabs and labelled tab panels", async ({ page }) => {
  await openMobileCity(page);
  await page.getByRole("button", { name: "News Newsstand", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "City News" });
  const lab = dialog.getByRole("tab", { name: "WPGG Labs" });
  const technology = dialog.getByRole("tab", { name: "Technology" });

  await expect(lab).toHaveAttribute("tabindex", "0");
  await expect(technology).toHaveAttribute("tabindex", "-1");
  await lab.focus();
  await page.keyboard.press("ArrowRight");

  await expect(technology).toBeFocused();
  await expect(technology).toHaveAttribute("aria-selected", "true");
  await expect(dialog.getByRole("tabpanel")).toHaveAttribute(
    "aria-labelledby",
    "news-tab-technology",
  );
});

test("supports arrow navigation in the desktop headline ticker", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("./");
  const lab = page.getByRole("tab", { name: "Lab" });
  const tech = page.getByRole("tab", { name: "Tech" });

  await lab.focus();
  await page.keyboard.press("ArrowRight");
  await expect(tech).toBeFocused();
  await expect(tech).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#ticker-headlines-panel")).toHaveAttribute(
    "aria-labelledby",
    "ticker-tab-technology",
  );
});

for (const viewport of [
  { width: 1920, height: 1080 },
  { width: 1366, height: 768 },
  { width: 1024, height: 768 },
  { width: 390, height: 844 },
]) {
  test(`does not create document scrolling at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("./");
    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      width: window.innerWidth,
      height: window.innerHeight,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.width);
    expect(dimensions.scrollHeight).toBeLessThanOrEqual(dimensions.height);
  });
}

test("exports every legal route and lists terms in the sitemap", async ({ page }) => {
  for (const route of [
    "privacy/quickreceipt/",
    "privacy/finishdose/",
    "privacy/driverwatch-nyc/",
    "terms/quickreceipt/",
    "terms/finishdose/",
    "terms/driverwatch-nyc/",
  ]) {
    expect((await page.request.get(route)).status(), route).toBe(200);
  }

  const sitemap = await (await page.request.get("sitemap.xml")).text();
  expect(sitemap).toContain("/wpgglabs.is-a.dev/terms/quickreceipt");
  expect(sitemap).toContain("/wpgglabs.is-a.dev/terms/finishdose");
  expect(sitemap).toContain("/wpgglabs.is-a.dev/terms/driverwatch-nyc");
});
