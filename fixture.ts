import { test as base} from '@playwright/test';
import { PageManager } from './page-objects/page-manager';

type FixtureTypes = {
  pom: PageManager; //pom is a fixture name, you can use any name you want, but it should be unique and descriptive
  helloWorld: string; // second fixture
  greatDay: string; // third fixture
}

type WorkerFixture = {
  cupOfCoffee: string;
}

export const test = base.extend<FixtureTypes, WorkerFixture>({
  // pom is a fixture name
  pom: async({page}, use) => {
    // Everything we put BEFORE await use() will be executed BEFORE the test (precondition hooks, like setup hooks),
    // and everything we put AFTER will be executed AFTER the test (like teardown hooks).
    await page.goto('/');
    console.log('Hello World! This is a precondition hook, executed before the test.');
    const manager = new PageManager(page);
    await use(manager);
    console.log('Goodbye! This is a teardown hook, executed after the test.');
  },

  helloWorld: async({}, use) => {
    const myWorld = 'Hello World!';
    await use(myWorld);
    console.log('Goodbye!');
  },

  // greatDay is another fixture name
  greatDay: async({helloWorld}, use) => {
    const myDay = `Great day, ${helloWorld}!`;
    await use(myDay);
  },

  // worker fixture
  cupOfCoffee: [async({}, use, workerInfo) => {
    const cup = 'The cup of coffee No: ' + workerInfo.workerIndex + ' is ready!';
    await use(cup);

  }, { scope: 'worker' }],

});
