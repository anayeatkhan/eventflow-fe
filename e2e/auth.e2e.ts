import { expect, test } from "@playwright/test";

test.describe("Auth", () => {
  test("shows loading state during sign in", async ({ page }) => {
    await page.route("**/sign-in", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      await new Promise((r) => setTimeout(r, 500));
      await route.fulfill({ status: 200, body: "{}" });
    });

    await page.goto("/sign-in");

    const usernameInput = page.getByPlaceholder("Enter your User ID");
    const passwordInput = page.getByPlaceholder("Enter your password");

    await expect(usernameInput).toBeVisible(); // wait for hydration
    await usernameInput.fill("john_doe");
    await passwordInput.fill("secret123");

    await expect(usernameInput).toBeVisible();
    await usernameInput.click();
    await usernameInput.fill("john_doe");
    await passwordInput.click();
    await passwordInput.fill("secret123");

    await page.getByRole("button", { name: /Log In/i }).click();

    await expect(page.getByText(/Logging In/i)).toBeVisible();
  });
});
