import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('Form Layouts page', () => {
  test.describe.configure({ retries: 2 });

  test.beforeEach(async ({ page }) => {
    await page.getByText('Forms').click();
    await page.getByText('Form Layouts').click();
  });

  test('Input fields', {tag: ['@smoke', '@fields']}, async({ page }, testInfo) => {
    if(testInfo.retry){
       //clean test data
    }
    const usingTheGridEmailInput = page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: 'Email'});
    await usingTheGridEmailInput.fill('test@test.com');
    await usingTheGridEmailInput.clear();
    await usingTheGridEmailInput.pressSequentially('test@teste.com', { delay: 100 });

    // extract the value
    const inputValue = await usingTheGridEmailInput.inputValue();
    expect(inputValue).toEqual('test@teste.com');

    // assertions
    await expect(usingTheGridEmailInput).toHaveValue('test@teste.com');
    await expect(usingTheGridEmailInput).toHaveValue(/teste.com/);
  });

  test('Radio buttons', {tag: ['@smoke', '@radio']}, async({ page }) => {
    const usingTheGridForm = page.locator('nb-card', { hasText: 'Using the Grid'});
    await usingTheGridForm.getByLabel('Option 1').check({ force: true });
    await usingTheGridForm.getByRole('radio', { name: 'Option 2'}).check({ force: true });

    // prefer not doing like this
    const radioStatus = await usingTheGridForm.getByRole('radio', { name: 'Option 2'}).isChecked();
    expect(radioStatus).toBeTruthy();

    // it is better doing like this
    await expect(usingTheGridForm.getByRole('radio', { name: 'Option 2'})).toBeChecked();
    await expect(usingTheGridForm.getByRole('radio', { name: 'Option 1'})).not.toBeChecked();
  });

  test('Radio buttons with Visual testing', {tag: ['@smoke', '@radio']}, async({ page }) => {
    const usingTheGridForm = page.locator('nb-card', { hasText: 'Using the Grid'});
    await usingTheGridForm.getByLabel('Option 2').check({ force: true });
    await usingTheGridForm.getByRole('radio', { name: 'Option 1'}).check({ force: true });
    await expect(usingTheGridForm).toHaveScreenshot({ maxDiffPixels: 100 });

    // // prefer not doing like this
    // const radioStatus = await usingTheGridForm.getByRole('radio', { name: 'Option 2'}).isChecked();
    // expect(radioStatus).toBeTruthy();

    // // it is better doing like this
    // await expect(usingTheGridForm.getByRole('radio', { name: 'Option 2'})).toBeChecked();
    // await expect(usingTheGridForm.getByRole('radio', { name: 'Option 1'})).not.toBeChecked();
  });
});

test('Checkboxes', async ({ page }) => {
  await page.getByText('Modal & Overlays').click();
  await page.getByText('Toastr').click();
  // await page.getByRole('checkbox', { name: 'Hide on click' }).click({ force: true });
  // await page.getByRole('checkbox', { name: 'Hide on click' }).check({ force: true });
  await page.getByRole('checkbox', { name: 'Hide on click' }).uncheck({ force: true });

  const allCheckBoxes = page.getByRole('checkbox');

  for (const box of await allCheckBoxes.all()) {
    await box.uncheck({ force: true });
    await expect(box).not.toBeChecked();

    // or
    // await box.check({ force: true });
    // await expect(box).toBeChecked();
  }

});

test('List and dropdowns', async ({ page }) => {
  await page.getByText('Modal & Overlays').click();
  await page.getByText('Toastr').click();

  // standard dropdown
  // await page.getByRole('combobox').selectOption('info');
  // or with locator
  await page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox').selectOption('info');
  await expect(page.getByRole('combobox')).toHaveValue('info');

  // custom dropdowns
  // option 1
  await page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select').click();
  await page.getByRole('list').getByText('bottom-end').click();
  // option 2
  await page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select').click();
  await page.locator('nb-option', { hasText: 'top-start' }).click();
  await expect(page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')).toHaveText('top-start');

  // looping through the list
  const positionDropdownField = page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select');
  await positionDropdownField.click();
  const allListValues = await page.locator('nb-option').allTextContents();
  console.log(allListValues); // array of

  for (const listValue of allListValues) {
    console.log(listValue); // values one by one
    await page.locator('nb-option', { hasText: listValue }).click();
    await expect(positionDropdownField).toHaveText(listValue);
    await positionDropdownField.click();
  }

});

test('Tooltip', async ({ page }) => {
  await page.getByText('Modal & Overlays').click();
  await page.getByText('Tooltip').click();

  await page.getByRole('button', { name: 'Top' }).hover();
  await expect(page.getByRole('tooltip')).toHaveText('This is a tooltip');
});

// how to interact with default browser dialog boxes
test('Dialog box', async ({ page }) => {
  await page.getByText('Tables & Data').click();
  await page.getByText('Smart Table').click();

  // WARNING: you need to declare this page.on listener BEFORE you create the action
  page.on('dialog', dialog => {
    expect(dialog.message()).toEqual('Are you sure you want to delete?');
    dialog.accept();
  });

  await page.locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click();
  await expect(page.locator('tr', { hasText: 'mdo@gmail.com' })).not.toBeVisible();
});

test('Web tables', async ({ page }) => {
  await page.getByText('Tables & Data').click();
  await page.getByText('Smart Table').click();

  // 1) how to select row by any visible text
  const tableRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' });
  await tableRowByEmail.locator('.nb-edit').click();
  await tableRowByEmail.getByPlaceholder('Age').fill('35');
  await tableRowByEmail.locator('.nb-checkmark').click();
  await expect(tableRowByEmail.locator('td').last()).toHaveText('35');

  // 2) get row by a specific column value
  // const tableRowById = page.getByRole('row').filter({ has: page.locator('td').nth(1).getByText('10') })
  const tableRowById = page.getByRole('row').filter({ has: page.getByRole('cell').nth(1).getByText('10') })
  await tableRowById.locator('.nb-edit').click();
  await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.commmm');
  await page.locator('tbody').locator('.nb-checkmark').click();
  await expect(tableRowById.locator('td').nth(5)).toHaveText('test@test.commmm');

  // 3) loop through table rows
  const ages = ['20', '30', '40', '200']

  for (let age of ages) {
    await page.getByPlaceholder('Age').fill(age);

    if (age == '200') {
      await expect(page.locator('tbody')).toContainText('No data found');
    } else {
      await expect(page.locator('tbody tr').first().locator('td').last()).toHaveText(age);
      const allTableRows = await page.locator('tbody tr').all();
      // console.log(allTableRows);
      for (let row of allTableRows) {
        // console.log(row);
        await expect(row.locator('td').last()).toHaveText(age);
      }
    }
  }
});

test('Datepicker', async ({ page }) => {
  await page.getByText('Forms').click();
  await page.getByText('Datepicker').click();

  const calendarInputField = page.getByPlaceholder('Form Picker');
  await calendarInputField.click();

  const date = new Date();
  date.setDate(date.getDate() + 140);
  const expectedDay = date.getDate().toString();
  const expectedMonth = date.toLocaleString('En-US', { month: 'short'});
  const expectedMonthLong = date.toLocaleString('En-US', { month: 'long'});
  const expectedYear = date.getFullYear();
  const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`;

  let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent();
  const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`;
  while (!currentMonthAndYear?.includes(expectedMonthAndYear)) {
    await page.locator('.next-month').click();
    currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent();
  }

  await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click();
  await expect(calendarInputField).toHaveValue(expectedDate);
});

test('Sliders', async ({ page }) => {
  // 1 setting the attribute values
  // const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle');
  // await tempGauge.evaluate(element => {
  //   element.setAttribute('cx', '232.630');
  //   element.setAttribute('cy', '232.630');
  // });
  // await tempGauge.click();
  // ----------------------------------

  // 2 using mouse movement
  const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger');
  await tempBox.scrollIntoViewIfNeeded();

  const box = await tempBox.boundingBox();
  const x = box?.x + box?.width / 2;
  const y = box?.y + box?.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 100, y);
  await page.mouse.move(x + 100, y + 100);
  await page.mouse.up();
  await expect(tempBox).toContainText('30');
});

test('Iframe', async ({ page }) => {
  await page.getByText('Modal & Overlays').click();
  await page.getByText('Dialog').click();

  const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]');
  await frameLocator.getByRole('button', { name: 'Open Dialog with esc close' }).click();
});

test('Drag and Drop', async ({ page }) => {
  await page.getByText('Extra cOmponents').click();
  await page.getByText('Drag & Drop').click();
  // 1
  await page.getByText('Clean my room').dragTo(page.locator('#drop-list'));

  // 2
  await page.getByText('Get groceries').hover();
  await page.mouse.down();
  await page.locator('#drop-list').hover();
  await page.mouse.up();
});
