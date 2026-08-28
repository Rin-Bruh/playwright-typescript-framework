import {test, expect} from "../../fixtures/hooks-fixture";
import loginModuleData from "../../data/ui-data/login-module-data.json";

test.use({storageState:{
  cookies: [],
  origins: []
}})

test('[Login] Verify that the user cannot log in with an invalid password',{
  tag: ['@UI', '@UAT'],
  annotation:{
    type:'Test Case Link',
    description:'https://example.com/test-cases/1'
  }
}, async ({ gotoUrl, loginPage, commonUtils }) => {
  const userName = commonUtils.decryptData(process.env.USER_NAME!);
  await loginPage.loginOrangeHrm(userName, loginModuleData.wrong_password),
  //await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text);
  await expect(loginPage.invalidCredentialsErrorPopup).toHaveText("qwerty");
  await expect(loginPage.usernameInput).toBeVisible();
})

test.describe("Invalid Login Tests", {
  tag:'@InvalidLogin',
  annotation:{
    type:'Story Link',
    description:'https://example.com/test-suites/1'
  }
},() => {
  test('[Login] Verify that the user cannot log in with an invalid username',{
    tag: ['@UI', '@UAT'],
    annotation:{
      type:'Test Case Link',
      description:'https://example.com/test-cases/2'
    }
  }, async ({ gotoUrl, loginPage, commonUtils }) => {
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginOrangeHrm(loginModuleData.wrong_username, password),
    await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text);
    await expect(loginPage.usernameInput).toBeVisible();
  })

  test('[Login] Verify that the user cannot log in with an invalid username and password',{
    tag: ['@UI', '@DEV'],
    annotation:{
      type:'Test Case Link',
      description:'https://example.com/test-cases/3'
    }
  }, async ({ gotoUrl, loginPage, commonUtils }) => {
    await loginPage.loginOrangeHrm(loginModuleData.wrong_username, loginModuleData.wrong_password),
    await expect(loginPage.invalidCredentialsErrorPopup).toHaveText(loginModuleData.invalid_credentials_text);
    await expect(loginPage.usernameInput).toBeVisible();
  })

})

test('[Login] Verify that the user can log in with valid username and password',{
    tag: ['@VISUAL', '@UAT'],
    annotation:{
      type:'Test Case Link',
      description:'https://example.com/test-cases/4'
    }
  }, async ({ gotoUrl, loginPage, commonUtils, leftNavigationPage }) => {
    const userName = commonUtils.decryptData(process.env.USER_NAME!);
    const password = commonUtils.decryptData(process.env.PASSWORD!);
    await loginPage.loginOrangeHrm(userName, password);
    await expect(leftNavigationPage.orangeHrmLogo).toHaveScreenshot('OrangeHrmBrandLogo.png');
    await expect(leftNavigationPage.leftNavigationPanel).toHaveScreenshot('LeftNavPanel.png');
  })
