import { expect, test } from "@playwright/test";

test("hero motion responds to scroll while ordinary sections stay static", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const heroLayer = page.locator(".editorial-hero__motion-layer");
  const programs = page.locator(".editorial-programs");

  await expect(heroLayer).toBeVisible();
  await expect(programs).toBeVisible();

  const heroBefore = await heroLayer.evaluate((node) => getComputedStyle(node).transform);
  const programsBefore = await programs.evaluate((node) => getComputedStyle(node).transform);

  // Scroll past the top of the hero image frame. On phones the frame sits below the
  // headline, so a fixed offset breaks whenever the headline wording changes length.
  await page.evaluate(() => {
    const frame = document.querySelector(".editorial-hero__motion-frame");
    const frameTop = frame ? frame.getBoundingClientRect().top + window.scrollY : 0;
    window.scrollTo({ top: frameTop + 320, behavior: "instant" });
  });
  await page.waitForTimeout(650);

  const heroAfter = await heroLayer.evaluate((node) => getComputedStyle(node).transform);
  const programsAfter = await programs.evaluate((node) => getComputedStyle(node).transform);

  expect(heroAfter).not.toBe(heroBefore);
  expect(programsBefore).toBe("none");
  expect(programsAfter).toBe("none");
  await expect(page.locator("body")).toHaveCSS("overflow-y", /auto|visible/);
});

test("reduced motion keeps hero and ordinary sections static and readable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const heroLayer = page.locator(".editorial-hero__motion-layer");
  const programs = page.locator(".editorial-programs");

  const heroBefore = await heroLayer.evaluate((node) => getComputedStyle(node).transform);
  const programsBefore = await programs.evaluate((node) => getComputedStyle(node).transform);

  await page.evaluate(() => window.scrollTo({ top: 720, behavior: "instant" }));
  await page.waitForTimeout(250);

  const heroAfter = await heroLayer.evaluate((node) => getComputedStyle(node).transform);
  const programsAfter = await programs.evaluate((node) => getComputedStyle(node).transform);

  expect(heroAfter).toBe(heroBefore);
  expect(programsBefore).toBe("none");
  expect(programsAfter).toBe("none");
  await expect(programs).toHaveCSS("opacity", "1");
});


test("living header changes state with scroll direction", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const header = page.locator(".editorial-header");
  await expect(header).toHaveAttribute("data-scroll-mode", "top");

  await page.evaluate(() => window.scrollTo({ top: 620, behavior: "instant" }));
  await page.waitForTimeout(220);
  await expect(header).toHaveAttribute("data-scroll-mode", /down|up/);

  await page.evaluate(() => window.scrollTo({ top: 220, behavior: "instant" }));
  await page.waitForTimeout(220);
  await expect(header).toHaveAttribute("data-scroll-mode", "up");
});

test("primary controls provide pressed-state visual feedback", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const menu = page.getByRole("button", { name: /^menu$/i });
  const before = await menu.evaluate((node) => getComputedStyle(node).transform);
  const box = await menu.boundingBox();
  expect(box).not.toBeNull();

  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(90);
  const pressed = await menu.evaluate((node) => getComputedStyle(node).transform);

  expect(pressed).not.toBe(before);
  await page.mouse.up();
});

test("accessibility drawer enters as a spatial spring", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: /^accessibility$/i });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();

  const drawer = page.locator(".accessibility-drawer__panel");
  await expect(drawer).toBeVisible();
  await expect(drawer).toHaveCSS("opacity", "1");
  const transform = await drawer.evaluate((node) => getComputedStyle(node).transform);
  expect(transform === "none" || transform.includes("matrix")).toBeTruthy();
});


test("meaningful lower-page copy stays readable without reveal choreography", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const story = page.locator(".editorial-story");
  const storyCopy = story.locator(".editorial-story__copy > p:not(.editorial-kicker)");
  await expect(storyCopy).toBeAttached();

  const effectiveOpacity = await storyCopy.evaluate((node) => {
    let current: Element | null = node;
    let opacity = 1;
    while (current) {
      opacity *= Number.parseFloat(getComputedStyle(current).opacity || "1");
      current = current.parentElement;
    }
    return opacity;
  });

  expect(effectiveOpacity).toBeGreaterThanOrEqual(0.8);
});

test("rendered primary touch targets remain at least 44px after motion transforms", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const targets = [
    page.getByRole("button", { name: /^menu$/i }),
    page.getByRole("link", { name: /tell us what's important/i }).first(),
  ];

  await page.evaluate(() => window.scrollTo({ top: 620, behavior: "instant" }));
  await page.waitForTimeout(250);

  for (const target of targets) {
    await expect(target).toBeVisible();
    const box = await target.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
  }
});
