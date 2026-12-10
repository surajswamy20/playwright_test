

import {customcarttest,expect} from "..//fixtures//fixtureinitiator"

customcarttest ("test inventory", async({page,customcart})=>{   
    await expect(page.locator('.title')).toHaveText("Products")      
})

customcarttest("page logo", async({page, customcart})=>{    
    await expect(page.locator('.app_logo')).toHaveText("Swag Labs")  
})