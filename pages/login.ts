import { Locator,Page } from "@playwright/test";

export class login{

    readonly page : Page
    readonly loginbutton : Locator

    constructor(page : Page){
        this.page = page;
        this.loginbutton= this.page.getByRole("button", {name : "Login"})
    }

    async open():Promise<void>{
        await this.page.goto("https://saucedemo.com")
    }
    
    async login(username : string, password : string):Promise<void> {
        await this.page.getByPlaceholder("Username").fill(username)
        await this.page.getByPlaceholder("Password").fill(password)
        await this.loginbutton.click();
    }
}