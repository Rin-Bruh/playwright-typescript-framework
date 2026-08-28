import {test, expect} from '../../fixtures/hooks-fixture';
import pimData from '../../data/ui-data/pim-module-data.json';

test('[PIM] Verify that a new employee is successfully created in the PIM module', {
  tag: ['@UI', '@UAT'],
  annotation:{
    type:'Test Case Link',
    description:'https://example.com/test-cases/4'
  }
}, async ({ gotoUrl, leftNavigationPage, pimPage }) => {
  await test.step("Open PIM Module", async () => {
    await leftNavigationPage.openPimModule();
  });

  await test.step("Add a new employee in PIM Module", async () => {
    await pimPage.addEmployee(pimData.first_name, pimData.middle_name, pimData.last_name);
    await expect(pimPage.newEmployeeNameHeading).toHaveText(`${pimData.first_name} ${pimData.last_name}`);
  });
  
});