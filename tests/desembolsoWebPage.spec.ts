import { test, devices, expect } from '@playwright/test';

test.use({ ...devices['Desktop Chrome'] });

test('FillFormDesembolso', async ({ page }) => {
  // Aumenta tiempo por defecto del test
  test.setTimeout(400_000);

  await page.goto('https://tracking.worlds-connected.co/tracking/1/click/tVobavDPdQQPS8jSLSGGzRQ1wpKN9yrvC12sG9pstOHoPstcQPPzmRe0u6pOVatOqc6Qyk48310gRW56sHy9Gm92mTjIwU5vCOGN79kVCSX_70n1Q-C4leRqVH_rVqD7kwliJZQGlXOHaQ8jmnAscvLEgxnt05P95Zb6OSXUciP4HuA1CqkjK0QCfijFPO37C1r3BjwnC4e97d43DLdb4stJiqRj3zPVknEwG7bhMCctwKkkoY6K073epRRW8D5_8JcIU-bs6kl3mEcgEIw3y23LjwEcut3RyTJ4Xe1RqA8ZMd1g1R953ByNBKOOQJlqgv6_URJ3uZpLcvft0PsBHVJnSurNDYTshGK9X_FuI8-XImziVEa7b33Cze5MJ6K8TbQDxTLvCjNfO5oZl0Fp04yGiim6sr2MvwVKU62gdvGH71BiklQmSLe4tQcKIZo41wzQ1kmMkwMqDyaXEEAhbPxSoLW2VuFVx0wGQq94oF5cHbL0eo1iMQ3IIIftaXop4Cxktbkgyn3lvh1GnxiuLbQZ8YvrN1u7kQDHASjKWlCaZ-Gn7N2YKwydM_3gYJsqc7h9XZmoa5gBZdjpds9VcgMQPap8etOJIt9vGsa-cMlrU5ZirFI3SNPioKH5N5VfkPhSFtZDlXx7OsN-O8_l5manHztgALSb7DrcuBi_VMXH3PhyuA6wUw7qCD_2V96_ml2RfvYXSFinmu1Wfki1FQ==');

  
  await page.waitForTimeout(500);
  // Espera que el logo sea visible
  await expect(page.locator("//img[@alt='Logo BMM']")).toBeVisible({ timeout: 100000 });
  
  // Condiciones
  const condiciones = await page.locator("//div[@class='card docs-card']//div[1]//label[1]//input[1]")
  await condiciones.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await condiciones.click();
  // Scrolls to the element if it's not in view
  const parrafo_final_condiciones = await page.locator("//p[contains(text(),'La anterior información está relacionada con los d')]")
  await parrafo_final_condiciones.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByText("Entendido").click();
  await page.waitForTimeout(500);

  // Acuerdo uso firma
  const acuerdo_uso_firma = await page.getByText('Acuerdo de uso de firma electrónica', { exact: true })
  await acuerdo_uso_firma.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await acuerdo_uso_firma.click();
  // Scrolls to the element if it's not in view
  const parrafo_final_acuerdo_uso_firma = await page.locator("//p[contains(text(),'Terceros: Aquellas Compañías que ofrecen bienes y ')]")
  await parrafo_final_acuerdo_uso_firma.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByText('Entendido', { exact: true }).click();
  await page.waitForTimeout(500);

  // Pagaré
  const pagare = await page.getByLabel('Pagaré Documento que respalda tu compromiso de pago con el banco.')
  await pagare.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await pagare.click();
  // Scrolls to the element if it's not in view
  const parrafo_final_pagare = await page.locator("//p[contains(text(),'Este pagaré podrá ser diligenciado por el BANCO MU')]");
  await parrafo_final_pagare.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByText('Entendido', { exact: true }).click();
  await page.waitForTimeout(500);

  // click en botones Acepto, confirmar y validar su identidad
  await page.waitForTimeout(500);
  await page.getByText('Acepto', { exact: true }).click();
  await page.waitForTimeout(500);
  await page.getByText('Confirmar', { exact: true }).click();
  await page.waitForTimeout(500);
  await page.getByText('Valida tu identidad', { exact: true }).click();
  await page.waitForTimeout(200000);

  //Iframe QR
  // Get frame using frame's URL
  const frame = page.frame({ url: 'https://demorcs.olimpiait.com:6319/#/redirect/0cc072f4-2f53-4cbf-ad7d-70c8c71e8303' });
  //await expect(page.getByRole('heading', { name: 'Continúa el proceso en tu celular' })).toBeVisible({ timeout: 200000 });
  await frame?.getByRole('heading', {name: 'Continúa el proceso en tu celular'}).click({ timeout: 200000 });

  const iframeValidaIdentidad = page.locator('iframe[title="Validación de identidad"]').contentFrame();
  expect( iframeValidaIdentidad.getByText('Te pediremos algunas fotos')).toBeVisible({ timeout: 200000 });

  const aceptaAutorizacion = await iframeValidaIdentidad.getByRole("link",{name:'Acepto la autorización y'});
  await aceptaAutorizacion.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await iframeValidaIdentidad.getByRole("checkbox").click();
  await iframeValidaIdentidad.getByRole("button",{name:'Comenzar'}).click();
  await page.waitForTimeout(500);
  expect(  iframeValidaIdentidad.getByText('Permisos para acceder a la cá')).toBeVisible({ timeout: 3000 });

  
});
