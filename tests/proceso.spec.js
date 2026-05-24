import { test } from '@playwright/test';

test('vigilar ordenes', async ({ page }) => {
  await page.goto('https://www.invesfleet.com/invesfleet/login.aspx');

  await page.getByRole('textbox', { name: 'Usuario' }).fill('gtdelao04');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('12345678');
  await page.getByRole('button', { name: 'Inicio de sesión' }).click();

  await page.getByText('Nuevas').click();

  const frame = page.locator('#iframe_Top_ordenes').contentFrame();

  while (true) {
    const aceptar = frame.getByRole('button', { name: /Aceptar/ }).first();

    if (await aceptar.count() > 0) {
      await aceptar.click();

      await frame.getByRole('textbox', { name: 'Tiempo Demora (min.)' }).fill('30');
      await frame.getByRole('button', { name: 'Aceptar', exact: true }).click();

      console.log('Orden aceptada');
    } else {
      console.log('No hay órdenes. Sigo vigilando...');
    }

    await page.waitForTimeout(10000);
  }
});
