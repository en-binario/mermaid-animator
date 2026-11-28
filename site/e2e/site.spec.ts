import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const ROUTES = [
  '/',
  '/docs/',
  '/docs/getting-started/',
  '/docs/guide/playback/',
  '/docs/guide/export/',
  '/docs/authoring/annotations/',
  '/docs/authoring/sidecar-files/',
  '/docs/reference/settings/',
  '/docs/reference/commands/',
  '/docs/accessibility-and-privacy/',
  '/docs/legal/',
  '/docs/changelog/',
];

const extension = join(__dirname, '..', '..', 'packages', 'extension');
const manifest = JSON.parse(readFileSync(join(extension, 'package.json'), 'utf8'));
const SCHEMA_URL = 'https://mermaid-animator.enbinario.com/schemas/animator.schema.json';

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  return errors;
}

for (const route of ROUTES) {
  test.describe(route, () => {
    test('loads without errors and links back to EnBinario and the repository', async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(route);
      await expect(page.locator('h1').first()).toBeVisible();
      await expect(page.locator('footer a[href="https://enbinario.com"]').first()).toBeAttached();
      await expect(page.locator('footer a[href="https://github.com/en-binario/mermaid-animator"]')).toBeAttached();
      expect(errors).toEqual([]);
    });

    for (const scheme of ['light', 'dark'] as const) {
      test(`has no axe violations (${scheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(route);
        await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
      });
    }

    test('has no horizontal page scroll', async ({ page }) => {
      await page.goto(route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

test('the settings reference lists every setting of the manifest', async ({ page }) => {
  await page.goto('/docs/reference/settings/');
  for (const id of Object.keys(manifest.contributes.configuration.properties)) {
    const anchor = id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    await expect(page.locator(`h3#${anchor}`)).toContainText(id);
  }
  // Localised manifest strings are resolved, never shown as %keys%.
  await expect(page.locator('main')).not.toContainText(/%[\w.]+%/);
});

test('the commands reference lists every command of the manifest', async ({ page }) => {
  await page.goto('/docs/reference/commands/');
  for (const c of manifest.contributes.commands) {
    await expect(page.locator('td code', { hasText: new RegExp(`^${c.command.replace(/\./g, '\\.')}$`) })).toBeAttached();
  }
  await expect(page.locator('main')).not.toContainText(/%[\w.]+%/);
});

test('the sidecar schema is served at its $id', async ({ request }) => {
  const res = await request.get('/schemas/animator.schema.json');
  expect(res.ok()).toBe(true);
  const served = await res.json();
  const bundled = JSON.parse(readFileSync(join(extension, 'schemas', 'animator.schema.json'), 'utf8'));
  expect(served.$id).toBe(SCHEMA_URL);
  expect(served).toEqual(bundled);
});

test('metadata points at the custom domain', async ({ page }) => {
  await page.goto('/docs/getting-started/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://mermaid-animator.enbinario.com/docs/getting-started/',
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://mermaid-animator.enbinario.com/img/social-card.png',
  );
});
