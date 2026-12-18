import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE || 'http://127.0.0.1:4321';

test.describe('career state', () => {
	test('profile and experience show Sabre current role and ended KBR stint', async ({ page }) => {
		await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
		await expect(page.getByText('Director of Technical Strategy', { exact: true }).first()).toBeVisible();

		await page.goto(`${BASE}/profile/`, { waitUntil: 'domcontentloaded' });

		const structuredData = await page.evaluate(() =>
			Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((script) => {
				try {
					return JSON.parse(script.textContent ?? '{}') as unknown;
				} catch {
					return null;
				}
			}),
		);
		const personSchema = structuredData.find(
			(item): item is { jobTitle?: string; worksFor?: { name?: string } } =>
				typeof item === 'object' && item !== null && '@type' in item && item['@type'] === 'Person',
		);
		const experienceSchema = structuredData.find(
			(item): item is { name?: string; itemListElement?: Array<{ name?: string }> } =>
				typeof item === 'object' && item !== null && 'name' in item && item.name === 'Adam Boas Experience',
		);

		expect(personSchema?.jobTitle).toBe('Director of Technical Strategy');
		expect(personSchema?.worksFor?.name).toBe('Sabre Systems');
		expect(experienceSchema?.itemListElement?.[0]?.name).toBe('Sabre Systems — Director of Technical Strategy');
		await expect(
			page.locator('p').filter({
				hasText: 'Sabre Systems Director of Technical Strategy, shaping enterprise and business-unit growth priorities',
			}),
		).toBeVisible();
		await expect(
			page.locator('.profile-proof-cell').filter({
				hasText: /original policy statements that became\s+DoWI 8430\.01/,
			}),
		).toBeVisible();
		await expect(page.getByRole('cell', { name: 'Sabre Systems' })).toBeVisible();
		await expect(page.getByRole('cell', { name: '2026 - present' })).toBeVisible();
		await expect(page.getByRole('cell', { name: '2025 - 2026' }).first()).toBeVisible();
		await expect(page.getByRole('cell', { name: 'Senior Solutions Architect' })).toBeVisible();

		await page.goto(`${BASE}/experience/`, { waitUntil: 'domcontentloaded' });
		await expect(page.getByRole('cell', { name: 'Sabre Systems' })).toBeVisible();
		await expect(page.getByRole('cell', { name: '2026 - present' })).toBeVisible();
		await expect(page.getByRole('cell', { name: '2025 - present' })).toHaveCount(0);

		await page.goto(`${BASE}/experience/sabre-systems-solutions-architect-2026/`, {
			waitUntil: 'domcontentloaded',
		});
		await expect(page.getByRole('heading', { name: 'Sabre Systems' })).toBeVisible();
		await expect(page.locator('p').filter({ hasText: /^Director of Technical Strategy$/ })).toBeVisible();
		await expect(page.getByText('Senior Technical Strategist / Solutions Architect')).toHaveCount(0);

		await page.goto(`${BASE}/full/`, { waitUntil: 'domcontentloaded' });
		const currentFullRole = page.locator('.resume-role').first().getByRole('heading', { level: 3 });
		await expect(currentFullRole).toContainText('Sabre Systems');
		await expect(currentFullRole).toContainText('Director of Technical Strategy');
		await expect(page.getByText(/Director of Technical Strategy who connects enterprise direction/)).toBeVisible();
		await expect(
			page.getByText(/drafted the original policy statements that became DoWI 8430\.01/).first(),
		).toBeVisible();
		await expect(page.getByText(/effective September 8, 2026/)).toBeVisible();
		await expect(
			page.locator('.resume-role').filter({ hasText: 'Booz Allen Hamilton' }).filter({ hasText: '2024 - 2025' }),
		).toContainText('Senior Solutions Architect');
		await expect(page.getByText(/forthcoming DoD Instruction on Modern Software Development/)).toHaveCount(0);
		await expect(page.getByText('Senior Solutions Architect and Acting Emerging Markets Lead')).toHaveCount(0);
	});
});
