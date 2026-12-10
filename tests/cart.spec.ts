import { login} from "..//pages//login"
import { validuser } from "../data/userdata"

import {customcarttest,expect} from "..//fixtures//fixtureinitiator"

customcarttest.beforeEach("login process", async({page})=>{
     const loginobj = new login(page)
        await loginobj.open()
        await loginobj.login(validuser.username, validuser.password)
})

customcarttest ("test inventory", async({page,customcart})=>{   
    await expect(page.locator('.title')).toHaveText("Products")      
})

customcarttest("page logo", async({page, customcart})=>{    
    await expect(page.locator('.app_logo')).toContainText("Swag Labs")  
})