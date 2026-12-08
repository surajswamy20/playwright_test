import {Page, Locator} from "@playwright/test"

export class carting{
    readonly app_logo : Locator
    
    constructor(page:Page){
        this.app_logo = page.locator('.app_logo')
    }

    
    
}