import { expect } from "@playwright/test";
import { test } from "../fixtures/hooks-fixture";

// test.beforeEach('Before each Hook', async({loginPage}) => {
//   await loginPage.gotoOrangeHrm();
// });

// test.afterEach('After each Hook', async({userPage}) => {
//   await userPage.logout();
// });

test("Temp test", async ({page, gotoUrl }) => {

  console.log(process.env.BASE_URL);
  console.log(process.env.USER_NAME);
  console.log(process.env.PASSWORD);

  // const commonUtilsObj = new CommonUtils();
  // commonUtilsObj.encryptData('Admin');

  // await loginPage.gotoOrangeHrm();
  // await loginPage.loginOrangeHrm("Admin", "admin123");

  // const commonUtilsObj = new CommonUtils();
  //commonUtilsObj.encryptData('admin123');

  // const decryptedUserName = commonUtils.decryptData(process.env.USER_NAME!);
  // const decryptedPassword = commonUtils.decryptData(process.env.PASSWORD!);

  //await loginPage.gotoOrangeHrm();
  //await loginPage.loginOrangeHrm(decryptedUserName, decryptedPassword);
  console.log(await page.title());
});

test("Temp test 2", async ({page, gotoUrl}) => {
  //await loginPage.gotoOrangeHrm();
  await expect(page).toHaveTitle("OrangeHRM");
})

test("Temp test 3", async ({page, gotoUrl, logout}) => {
  //await loginPage.gotoOrangeHrm();
  await expect(page).toHaveTitle("OrangeHRM");
})
