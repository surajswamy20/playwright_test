import{test, expect} from "@playwright/test"
import {login} from "..//pages//login"
import {validuser, invaliduser } from "..//data//userdata"
import {customlogintest} from "..//fixtures//fixtureinitiator"

// test("login", async({page})=>{
//     await page.goto("https://saucedemo.com");
//     await page.getByPlaceholder("USername").fill("standard_user")
//     await page.getByPlaceholder("Password").fill("secret_sauce")
//     await page.getByRole("button",{name : "Login"}).click()
//     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
// })

customlogintest ("Login", async({page, customLogin})=>{
    
    customLogin.open()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")  

})

customlogintest("invalid user login",async({page})=>{
  //  await page.open()

})