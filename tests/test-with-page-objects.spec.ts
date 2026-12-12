import { test } from '../fixture';
import { faker} from '@faker-js/faker';

test('Navigate to form layouts page', {tag: '@smoke'}, async ({ pom }) => {
  await pom.navigateTo.formLayoutsPage();
  await pom.navigateTo.datepickerPage();
  await pom.navigateTo.toasterPage();
  await pom.navigateTo.tooltipPage();
  await pom.navigateTo.smartTablePage();
});

test('Parametrized page object methods', async({ pom, cupOfCoffee }) => {
  const randomFullName = faker.person.fullName();
  const randomEmail = faker.internet.email({ provider: 'test.com' });

  await pom.navigateTo.formLayoutsPage();
  await pom.formLayoutsPage.submitUsingTheGridForm(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!, 'Option 2');
  // await page.waitForTimeout(500);
  // await page.screenshot({ path: 'screenshots/formLayoutsPage.png' });
  // // const formLayoutPageBuffer = await page.screenshot();
  // // console.log(formLayoutPageBuffer.toString('base64'));
  await pom.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, true);
  // await page.locator('nb-card', { hasText: 'Inline form'}).screenshot({ path: 'screenshots/inlineFormPage.png' });
  await pom.navigateTo.datepickerPage();
  await pom.datepickerPage.selectCommonDatepickerDateFromToday(140);
  await pom.datepickerPage.selectDatePickerWithRangeFromToday(2, 10);
  console.log(cupOfCoffee);
});

// This test is just to demonstrate how to pass parameters from the test to the fixture and then to the page object methods
test('I am alive', async({ greatDay, cupOfCoffee }) => {
  console.log(greatDay);
  console.log(cupOfCoffee);
});
