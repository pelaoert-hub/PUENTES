// Fichas de Brasil y Uruguay en Tramites, y su guia de refugio.
// Se prueban con el CDN de Supabase caido y funcionando: la ficha y los
// botones oficiales no dependen de la base de datos.

const { test, expect } = require('@playwright/test');

for (const cdnCaido of [false, true]) {
  test.describe(`Brasil y Uruguay (CDN ${cdnCaido ? 'caido' : 'normal'})`, () => {
    for (const pais of ['Brasil', 'Uruguay']) {
      test(`la ficha de ${pais} se ve entera y sin desborde`, async ({ page }) => {
        const errores = [];
        page.on('pageerror', e => errores.push(e.message));
        if (cdnCaido) await page.route(/cdn\.jsdelivr\.net/, r => r.abort());
        await page.goto('/#tramites');
        await page.locator(`#country-row .chip[data-country="${pais}"]`).click();
        await expect(page.locator(`#country-row .chip[data-country="${pais}"]`)).toHaveClass(/active/);
        const tarjetas = page.locator('#tramites-grid .card');
        await expect(tarjetas.first()).toBeVisible();
        expect(await tarjetas.count()).toBeGreaterThanOrEqual(3);
        // Los botones oficiales del pais, y el aviso de "sin enlaces" oculto
        const enlaces = await page.locator('#quick-actions a').evaluateAll(as => as.map(a => a.href));
        expect(enlaces.some(h => /gov\.br|gub\.uy|impo\.com\.uy/.test(h))).toBe(true);
        expect(enlaces.every(h => h.startsWith('https://'))).toBe(true);
        await expect(page.locator('#quick-actions-empty')).toBeHidden();
        const desborde = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(desborde).toBeLessThanOrEqual(0);
        expect(errores).toEqual([]);
      });
    }
  });
}

test('la guia de refugio en Brasil y Uruguay carga sin desborde', async ({ page }) => {
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));
  await page.goto('/guias/como-pedir-refugio-brasil-uruguay/');
  await expect(page.locator('h1')).toContainText('refugio en Brasil o Uruguay');
  expect(await page.locator('.bloque').count()).toBe(7);
  const hrefs = await page.locator('a.fuente').evaluateAll(as => as.map(a => a.href));
  expect(hrefs.every(h => h.startsWith('https://'))).toBe(true);
  const desborde = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(desborde).toBeLessThanOrEqual(0);
  expect(errores).toEqual([]);
});
