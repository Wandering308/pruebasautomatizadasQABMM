import { test, devices, expect } from '@playwright/test';

test.use({ ...devices['Pixel 5'],});

test('FillFormDesembolso', async ({ page }) => {
  // Aumenta tiempo por defecto del test
  test.setTimeout(400_000);

  await page.goto('https://tracking.worlds-connected.co/tracking/1/click/kCgNyy83FxciAUEHAIdjwG1PXV85ACGyV0qBX2jNhLyIvq1FEAO2XDBLkBBEoLzSf2ddx0Cmw3pIxs-6_hgGDqs0_mVLZdpDuYdWRLphF7sKUwSxtpUhw11tnK5GQo304o5_I__U4kn8rMUm0ng9ghx3KJsDBMXUBZrYg25gCZNiyMK7pyLaXSuEXqPfPzbmuwT2tt4DXLXVXM5GDtryRGjUB9GrA4YLLqF3L_GToJz3dYzvRLiTU-64-irj2o8Guv85alIx6VSSJJwlLSxLvcd6XUrcy2ERBwqlMSDhBkPAyAUh8kgHndTyPVXY-F18Pva4uhmi4bUPg5hHNnLItZ3x30NCD2CDUcu4eVX9fVxqq-z0o-47yCdYoErsAUlEXliww0aiAAFosZAbLUcKygCXGp8kvudK9K-il7ImtlHTYNcArMp7xLwF7HNNOn6EXygfNwBxe9J5O9fC25IlDm_HgouP6C3QpynvGmI9pLkjSpfallZuxoGO2EV8XCifqtpb-XVDMB8BfgrMJC7lPvhkISZlW4dM7YmDpbkshs5VvvuWqgqV_gBiWI1hU2vmosEZOMG6Cxjj5I_Tpr9vyG4pbWd7TVFC4f0dorXs8mqlipo5KiQmWds3PQ3cMX3UEECUpYBQ9aIAl2B7VlKYPLXGH4Vw9Z446pAfV2zth7jCHysV0Q4Rdm8P9ZwfWqS_uOfcL_vB-4ErdIq55h6LgQ==');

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
