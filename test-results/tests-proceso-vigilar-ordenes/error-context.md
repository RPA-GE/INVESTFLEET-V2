# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/proceso.spec.js >> vigilar ordenes
- Location: tests/proceso.spec.js:3:5

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import { test } from '@playwright/test';
  2  | 
  3  | test('vigilar ordenes', async ({ page }) => {
  4  |   await page.goto('https://www.invesfleet.com/invesfleet/login.aspx');
  5  | 
  6  |   await page.getByRole('textbox', { name: 'Usuario' }).fill('gtdelao04');
  7  |   await page.getByRole('textbox', { name: 'Contraseña' }).fill('12345678');
  8  |   await page.getByRole('button', { name: 'Inicio de sesión' }).click();
  9  | 
  10 |   await page.getByText('Nuevas').click();
  11 | 
  12 |   const frame = page.locator('#iframe_Top_ordenes').contentFrame();
  13 | 
  14 |   while (true) {
  15 |     const aceptar = frame.getByRole('button', { name: /Aceptar/ }).first();
  16 | 
  17 |     if (await aceptar.count() > 0) {
  18 |       await aceptar.click();
  19 | 
  20 |       await frame.getByRole('textbox', { name: 'Tiempo Demora (min.)' }).fill('30');
  21 |       await frame.getByRole('button', { name: 'Aceptar', exact: true }).click();
  22 | 
  23 |       console.log('Orden aceptada');
  24 |     } else {
  25 |       console.log('No hay órdenes. Sigo vigilando...');
  26 |     }
  27 | 
> 28 |     await page.waitForTimeout(10000);
     |                ^ Error: page.waitForTimeout: Test ended.
  29 |   }
  30 | });
  31 | 
```