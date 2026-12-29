import { test, expect } from "@playwright/test";

test("lista de Pokémon renderiza", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Todos os Pokémon" })).toBeVisible();
  await expect(page.getByText("bulbasaur", { exact: true })).toBeVisible();
  await expect(page.locator(".pokemon-grid")).toContainText("#1");
});

test("busca por nome filtra resultados", async ({ page }) => {
  await page.goto("/");
  await page.fill("#q", "pika");
  await page.getByRole("button", { name: "Buscar" }).click();
  await expect(page.getByRole("heading", { name: /Resultados para/ })).toBeVisible();
  await expect(page.getByText("pikachu", { exact: true })).toBeVisible();
  await expect(page.getByText("bulbasaur", { exact: true })).toHaveCount(0);
});

test("página de detalhe mostra tipos e stats", async ({ page }) => {
  await page.goto("/pokemon/25");
  await expect(page.getByRole("heading", { name: "pikachu" })).toBeVisible();
  await expect(page.getByText("electric", { exact: true })).toBeVisible();
  await expect(page.getByRole("cell", { name: "hp" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "speed" })).toBeVisible();
});

test("paginação avança para a página 2", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Próxima/ }).click();
  await expect(page.getByText("Página 2", { exact: true })).toBeVisible();
  await expect(page.getByText("spearow", { exact: true })).toBeVisible();
});

test("404 para Pokémon inexistente", async ({ page }) => {
  await page.goto("/pokemon/999999");
  await expect(page.getByText("Pokémon não encontrado")).toBeVisible();
});
