

import {validuser, invaliduser } from "..//data//userdata"
import {customlogintest, expect} from "..//fixtures//fixtureinitiator"

// test("login", async({page})=>{
//     await page.goto("https://saucedemo.com");
//     await page.getByPlaceholder("USername").fill("standard_user")
//     await page.getByPlaceholder("Password").fill("secret_sauce")
//     await page.getByRole("button",{name : "Login"}).click()
//     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
// })

customlogintest ("Login", async({page,customLogin})=>{
    
    await customLogin.open()
    await customLogin.login(validuser.username, validuser.password)
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")  

})

customlogintest("invalid user login",async({page,customLogin})=>{
  

  await customLogin.open()
  await customLogin.login(invaliduser.username, invaliduser.password)
  await expect (page.getByText("Epic sadface: Username and password do not match any user in this service")).toBeVisible()

})