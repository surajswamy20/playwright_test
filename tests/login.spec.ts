import {validuser, invaliduser } from "..//data//userdata"
import {customlogintest, expect} from "..//fixtures//fixtureinitiator"


customlogintest ("Login", async({page,customLogin})=>{
    
    await customLogin.open()
    await customLogin.login(validuser.username, validuser.password)
    await page.screenshot({path : 'sceenshot.png'})
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

customlogintest("page_logo", async({page, customLogin})=>{
  await customLogin.open()
  await expect(page.getByText("Swag Labs")).toBeVisible()
})

customlogintest ("login button visisble", async({page,customLogin})=>{
  await customLogin.open()
  await expect (page.getByRole("button",{name:"Login"})).toBeVisible()
})


customlogintest("invalid user login",async({page,customLogin})=>{
  await customLogin.open()
  await customLogin.login(invaliduser.username, invaliduser.password)
  await expect (page.getByText("Epic sadface: Username and password do not match any user in this service")).toBeVisible()
})