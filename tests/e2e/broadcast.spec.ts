import { expect, test } from "@playwright/test";

test("renders minimal single-screen TV with zero clutter, correct X link, and no tracking", async ({
  page,
}) => {
  const errors: string[] = [];
  const failedResponses: string[] = [];
  const externalRequests: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) failedResponses.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    try {
      const url = new URL(request.url());
      if (url.hostname !== "127.0.0.1" && url.protocol.startsWith("http")) {
        externalRequests.push(url.href);
      }
    } catch {
      // Ignore non-URL schemes
    }
  });

  await page.goto("./?seed=1995");
  await page.waitForLoadState("networkidle");

  await expect(page.locator(".tv-brand-name")).toHaveText("wpggLabs");
  // Clutter removed: no channel button, no arrows, no CH counter, no visible copyright labels
  await expect(page.locator("#channel-readout")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Change channel" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Previous channel" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Next channel" })).toHaveCount(0);

  const mainText = await page.locator(".tv-main").innerText();
  expect(mainText).not.toMatch(/Public domain|Paraphrase of idea|CH \d+/i);

  const links = await page.locator(".tv-ext-links a").evaluateAll((els) =>
    els.map((el) => ({ text: el.textContent?.trim(), href: el.getAttribute("href") })),
  );
  expect(links).toEqual([
    { text: "GigLocale ↗", href: "https://giglocale.com" },
    { text: "GitHub ↗", href: "https://github.com/wpggLabs" },
    { text: "X ↗", href: "https://x.com/wpggx" },
  ]);

  const privacy = await page.evaluate(() => ({
    cookies: document.cookie,
    localKeys: Object.keys(localStorage),
    sessionKeys: Object.keys(sessionStorage),
    bodyText: document.body.innerText,
  }));

  expect({ errors, failedResponses, externalRequests }).toEqual({
    errors: [],
    failedResponses: [],
    externalRequests: [],
  });
  expect(privacy.cookies).toBe("");
  expect(privacy.localKeys).toEqual([]);
  expect(privacy.sessionKeys).toEqual([]);
  expect(privacy.bodyText).not.toMatch(
    /\b(New York|Brooklyn|Queens|Manhattan|wpgglabs@gmail\.com)\b/i,
  );
});

test("supports discreet source popover, paraphrase distinction, and safe footer clicks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./?seed=1995");
  await page.waitForLoadState("networkidle");

  const id1 = await page.locator(".tv-frame").getAttribute("data-quote-id");
  const toggle = page.getByRole("button", { name: "Source information" });
  await expect(toggle).toBeVisible();
  await toggle.click();

  // Opening source info must NOT advance quotation
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);
  const pop = page.locator("#source-popover");
  await expect(pop).toBeVisible();
  await expect(pop).toContainText(/Public domain/i);

  // Clicking inside popover must NOT advance quotation
  await pop.click({ position: { x: 10, y: 10 } });
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);

  // Clicking main area closes open popover first without advancing quotation
  await page.locator(".tv-main").click({ position: { x: 80, y: 120 } });
  await expect(pop).toHaveCount(0);
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);

  // Open again and close with Escape
  await toggle.click();
  await expect(pop).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(pop).toHaveCount(0);
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);

  // Clicking footer / Terms summary must NOT advance quotation
  await page.locator(".tv-footer").click({ position: { x: 500, y: 16 } });
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);
  await page.locator(".tv-terms-details summary").click();
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);
  await page.keyboard.press("Escape");

  // Verify paraphrase entries stay clearly distinguished on the main view
  let foundParaphrase = false;
  for (let i = 0; i < 12; i++) {
    const type = await page.locator(".tv-frame").getAttribute("data-quote-type");
    if (type === "paraphrase") {
      await expect(page.locator(".tv-author")).toContainText("(paraphrase)");
      foundParaphrase = true;
      break;
    }
    await page.keyboard.press("ArrowRight");
  }
  expect(foundParaphrase).toBe(true);
});

test("handles wheel scrolling, trackpad momentum, clicking, and no auto-cycling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./?seed=1995");
  await page.waitForLoadState("networkidle");

  const id1 = await page.locator(".tv-frame").getAttribute("data-quote-id");
  await page.waitForTimeout(1500);
  expect(await page.locator(".tv-frame").getAttribute("data-quote-id")).toBe(id1);

  // Click main area advances exactly once (rapid double-click guarded by cooldown)
  await page.locator(".tv-main").click({ position: { x: 100, y: 200 } });
  await page.waitForTimeout(40);
  await page.locator(".tv-main").click({ position: { x: 100, y: 200 } });
  const id2 = await page.locator(".tv-frame").getAttribute("data-quote-id");
  expect(id2).not.toBe(id1);

  // Wait past cooldown, then simulate trackpad momentum tail (20 decaying wheel events)
  await page.waitForTimeout(420);
  await page.evaluate(async () => {
    const deltas = [48, 44, 40, 36, 32, 28, 24, 20, 16, 14, 12, 10, 8, 6, 5, 4, 3, 2, 2, 1];
    for (const deltaY of deltas) {
      window.dispatchEvent(new WheelEvent("wheel", { deltaY, bubbles: true, cancelable: true }));
      await new Promise((r) => setTimeout(r, 16));
    }
  });
  await page.waitForTimeout(260);
  const id3 = await page.locator(".tv-frame").getAttribute("data-quote-id");
  expect(id3).not.toBe(id2);

  // Stepping back ONCE must restore id2 (proving momentum did NOT skip quotations)
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, -120);
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id2!);

  // Wait past cooldown and wheel-up again to return to id1
  await page.waitForTimeout(420);
  await page.mouse.wheel(0, -120);
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id1!);

  // Forward via wheel-down replays id2
  await page.waitForTimeout(420);
  await page.mouse.wheel(0, 120);
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id2!);

  // Keyboard arrows preserve exact history
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id3!);
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id2!);
});

test("supports vertical and horizontal touch swipes without double-activation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./?seed=1995");
  await page.waitForLoadState("networkidle");

  const swipe = async (x1: number, y1: number, x2: number, y2: number) => {
    await page.evaluate(
      ({ x1, y1, x2, y2 }) => {
        const el = document.querySelector(".tv-main");
        if (!el) throw new Error("Missing .tv-main");
        const startTouch = new Touch({
          identifier: 1,
          target: el,
          clientX: x1,
          clientY: y1,
        });
        const endTouch = new Touch({
          identifier: 1,
          target: el,
          clientX: x2,
          clientY: y2,
        });
        el.dispatchEvent(
          new TouchEvent("touchstart", {
            touches: [startTouch],
            changedTouches: [startTouch],
            bubbles: true,
            cancelable: true,
          }),
        );
        el.dispatchEvent(
          new TouchEvent("touchend", {
            touches: [],
            changedTouches: [endTouch],
            bubbles: true,
            cancelable: true,
          }),
        );
        // Simulate trailing synthetic click browsers may fire after touchend
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
      },
      { x1, y1, x2, y2 },
    );
  };

  const id1 = await page.locator(".tv-frame").getAttribute("data-quote-id");

  // Swipe left -> next
  await swipe(300, 420, 80, 420);
  const id2 = await page.locator(".tv-frame").getAttribute("data-quote-id");
  expect(id2).not.toBe(id1);

  // Wait past cooldown, swipe up -> next
  await page.waitForTimeout(420);
  await swipe(200, 560, 200, 280);
  const id3 = await page.locator(".tv-frame").getAttribute("data-quote-id");
  expect(id3).not.toBe(id2);

  // Swipe down -> previous (id2, proves no double-activation from trailing click)
  await page.waitForTimeout(420);
  await swipe(200, 280, 200, 560);
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id2!);

  // Swipe right -> previous (id1)
  await page.waitForTimeout(420);
  await swipe(80, 420, 300, 420);
  await expect(page.locator(".tv-frame")).toHaveAttribute("data-quote-id", id1!);
});

test("honors prefers-reduced-motion cleanly", async ({ browser }) => {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto("http://127.0.0.1:4173/wpgglabs.is-a.dev/?seed=1995");
  await expect(page.locator("body")).toHaveClass(/tv-reduced/);
  await page.locator(".tv-main").click({ position: { x: 100, y: 200 } });
  const anim = await page.locator(".tv-frame").evaluate((el) => getComputedStyle(el).animationName);
  expect(anim).toBe("none");
  await ctx.close();
});

test("handles legacy ?project= deep links safely without leaking private metadata", async ({
  page,
}) => {
  await page.goto("./?project=quickreceipt");
  const banner = page.locator(".tv-legal-banner");
  await expect(banner).toBeVisible();
  await expect(banner.getByRole("link", { name: "Privacy" })).toHaveAttribute(
    "href",
    "/wpgglabs.is-a.dev/privacy/quickreceipt/",
  );
  await expect(banner.getByRole("link", { name: "Terms" })).toHaveAttribute(
    "href",
    "/wpgglabs.is-a.dev/terms/quickreceipt/",
  );

  await page.goto("./?project=unknown-private-slug");
  await expect(page.locator(".tv-legal-banner")).toHaveCount(0);
});

for (const viewport of [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 320, height: 844 },
]) {
  test(`fits inside one viewport without scrolling at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("./?seed=1995");
    const dims = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      iw: window.innerWidth,
      sh: document.documentElement.scrollHeight,
      ih: window.innerHeight,
    }));
    expect(dims.sw).toBeLessThanOrEqual(dims.iw);
    expect(dims.sh).toBeLessThanOrEqual(dims.ih);
  });
}

test("exports every legal route, lists terms in sitemap, and strips personal data from JSON-LD", async ({
  page,
}) => {
  for (const route of [
    "privacy/",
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

  await page.goto("./");
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(jsonLd).toContain('"@type":"WebSite"');
  expect(jsonLd).toContain("https://x.com/wpggx");
  expect(jsonLd).not.toMatch(/x\.com\/wpggLabs|PostalAddress|New York|email|wpgglabs@gmail/i);
});
