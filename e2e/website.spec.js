// @ts-check
const { test, expect } = require("@playwright/test");

test("index page renders correctly", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("MMXXVI");
  await expect(page.locator("nav a")).toHaveText(["narcissism"]);
});

test(
  "narcissism presentation can be clicked through with all content loaded",
  async ({ page }) => {
    const brokenInternalUrls = [];

    // Block requests to other sites, like the Letterboxd posters
    await page.route("https://**", (route) => route.abort());

    page.on("response", (response) => {
      if (response.status() >= 400) {
        brokenInternalUrls.push(response.url());
      }
    });

    await page.goto("/");
    await page.getByRole("link", { name: "narcissism" }).click();

    await expect(page.locator("#sentence")).toHaveCSS("font-size", "48px");

    for (let slideNumber = 1; ; slideNumber++) {
      await expect(page).toHaveTitle(`narcissism - ${slideNumber} - MMXXVI`);
      await page.waitForLoadState();

      const nextSlideLink = page.getByRole("link", {
        name: "next slide please",
      });

      if ((await nextSlideLink.count()) === 0) {
        break;
      }

      await nextSlideLink.click();
    }

    await page.getByRole("link", { name: "we have to go back!" }).click();
    await expect(page).toHaveTitle("MMXXVI");

    expect(brokenInternalUrls).toEqual([]);
  },
);
