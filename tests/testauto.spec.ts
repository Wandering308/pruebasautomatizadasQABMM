
console.log('>>> CARGÓ EL ARCHIVO testauto.spec.ts');

import { test, devices, expect } from '@playwright/test';

test.use({ ...devices['Desktop Chrome'] });

test('test', async ({ page }) => {
  console.log('>>> ENTRÓ AL TEST (antes de goto)');
  await page.goto('https://tracking.worlds-connected.co/tracking/1/click/mahpxV0E4zxB29PcRC6Px6Y_8jhJW6SbLDuxo1LcmO27HQNYgL8Crn1haoYR4EA-YS9RfMQAehvTPTsVnW3HMgAcTJ_WRdupq4BRwsQhlY3HIwaPfKgblGqWyVqbjSZKxRI5G9dZxsPOvnGJx2aV5r2UNTItxgllnZOAHla79F77qRdRhPJZctorhrfNzne1kbJXDQca8GlXKyb2T42IFfNlXhqXFgHELccpo_FzERKBzGqseMd0fTC2cfW7hqVULfI1cJXHkF5Ypu--1cBoCSKOENesFhBtQhoht6I2RG5mg4oisWpYnoLUWeQuiHpLn7Muvud-IruBvWgpml6UMObTHXVowcMsZeGRfxuBBinMLtZo96aE3a8By_yh8nr8NpCXF2S_TGxi74s0qcrBDDy-uSiMBRo54JaHCfscpxHucIFvco8r9-xVXC-KFbMm0BK4oWwEbQVtoqtZoFu_dDlFlGg-bu6MjuVpPygoP10_vTkaxNLG_nrrf9YRJ1Xcimj7hQgTCc2LvX0ACU5_Jft-1nnYvr67QJEfVFM7XsejAD3GrX4g1qWHQydqfUn6ZsVfLOq3IrbzG0HCqHCZYazTUfexBLTm5z0vkQzzK0aMVWm_6JHMx_wDp4Paype-JEMrFmc41OZt8_rZsRA_Ujk8Vh-xmz92l1_0St6Uw9fDJiXLKQZj_aTZMQJUwBZpVE0lhJk8iCslWgHJOr4OoA==', { waitUntil: 'commit', timeout: 120000 });
 console.log('>>> DESPUÉS DEL GOTO', page.url());
//await page.goto('');
  // Condiciones
  await page.waitForTimeout(2000);
  console.log('URL final:', page.url());
  const condiciones = await page.locator("//div[@class='card docs-card']//div[1]//label[1]//input[1]")
  await condiciones.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await condiciones.click();
  // Scrolls to the element if it's not in view
  const parrafo_final_condiciones = await page.locator("//p[contains(text(),'La anterior información está relacionada con los d')]")
  await parrafo_final_condiciones.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.getByText("Entendido").click();
  await page.waitForTimeout(2000);

  // Acuerdo uso firma
  const acuerdo_uso_firma = await page.getByText('Acuerdo de uso de firma electrónica', { exact: true })
  await acuerdo_uso_firma.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await acuerdo_uso_firma.click();
  // Scrolls to the element if it's not in view
  const parrafo_final_acuerdo_uso_firma = await page.locator("//p[contains(text(),'Terceros: Aquellas Compañías que ofrecen bienes y ')]")
  await parrafo_final_acuerdo_uso_firma.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.getByText('Entendido', { exact: true }).click();
  await page.waitForTimeout(2000);

  // Pagaré
  const pagare = await page.getByLabel('Pagaré Documento que respalda tu compromiso de pago con el banco.')
  await pagare.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await pagare.click();
  // Scrolls to the element if it's not in view
  const parrafo_final_pagare = await page.locator("//p[contains(text(),'Este pagaré podrá ser diligenciado por el BANCO MU')]");
  await parrafo_final_pagare.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await page.getByText('Entendido', { exact: true }).click();
  await page.waitForTimeout(2000);

  // click en botones Acepto, confirmar y validar su identidad
  await page.waitForTimeout(2000);
  await page.getByText('Acepto', { exact: true }).click();
  await page.waitForTimeout(2000);
  await page.getByText('Confirmar', { exact: true }).click();
  await page.waitForTimeout(2000);
  await page.getByText('Valida tu identidad', { exact: true }).click();
// pausa para biometria 
  await page.pause();

  await page.getByRole('button', { name: 'Confirmar datos' }).click();
  await page.getByRole('button', { name: 'Si, confirmar' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: 'Enviar código' }).click();

// pausa para otp 
  await page.pause();
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 6' }).click();
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 1' }).fill('9');
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 2' }).fill('1');
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 3' }).fill('5');
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 4' }).fill('4');
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 5' }).fill('3');
//   await page.getByRole('textbox', { name: 'One Time Password Input Number 6' }).fill('4');
  await page.getByRole('button', { name: 'Firmar con código' }).click();
  await page.getByRole('heading', { name: '¡Genial, tu proceso finalizó' }).click();
  await page.getByText('Gracias por creer en nosotros').click();
  await page.getByRole('img', { name: 'Icono de confirmacion' }).click();
});