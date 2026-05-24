const { chromium } = require('playwright');

const USUARIO = 'gtdelao04';
const PASSWORD = '12345678';

async function main() {
  console.log('Abriendo navegador...');

  const browser = await chromium.launch({
    headless: true
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  page.on('dialog', async dialog => {
    console.log('Popup detectado:', dialog.message());
    await dialog.accept();
  });

  console.log('Entrando en login...');
  await page.goto('https://www.invesfleet.com/invesfleet/login.aspx', {
    waitUntil: 'domcontentloaded'
  });

  console.log('Rellenando usuario...');
  await page.getByRole('textbox', { name: 'Usuario' }).fill('gtdelao04');

  console.log('Rellenando contraseña...');
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('12345678');

  console.log('Haciendo login...');
  await page.getByRole('button', { name: 'Inicio de sesión' }).click();

  console.log('Esperando carga después del login...');
  await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});

  await page.screenshot({ path: 'despues-login.png', fullPage: true });

  console.log('Buscando pestaña Nuevas...');
  await page.getByText('Nuevas', { exact: true }).waitFor({ timeout: 60000 });
  await page.getByText('Nuevas', { exact: true }).click();

  console.log('Entrado en Nuevas. Iniciando vigilancia...');

  while (true) {
    try {
      console.log('Revisando órdenes...', new Date().toLocaleTimeString());

      await page.getByText('Nuevas', { exact: true }).click();

      const frame = page.locator('#iframe_Top_ordenes').contentFrame();

      const aceptar = frame.getByRole('button', { name: /Aceptar/ }).first();

      if (await aceptar.count() === 0) {
        console.log('No hay órdenes. Sigo vigilando...');
        await page.waitForTimeout(10000);
        continue;
      }

      console.log('Orden detectada. Aceptando...');
      await aceptar.click();

      await frame.getByRole('textbox', {
        name: 'Tiempo Demora (min.)'
      }).fill('30');

      await frame.getByRole('button', {
        name: 'Aceptar',
        exact: true
      }).click();

      console.log('Orden aceptada');

      await page.waitForTimeout(5000);
    } catch (error) {
      console.log('ERROR:', error.message);

      await page.screenshot({
        path: `error-${Date.now()}.png`,
        fullPage: true
      });

      await page.waitForTimeout(10000);
    }
  }
}

main().catch(error => {
  console.error('ERROR FATAL:', error);
  process.exit(1);
});
