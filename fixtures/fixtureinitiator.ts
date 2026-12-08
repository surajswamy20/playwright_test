import {test as base, expect} from "@playwright/test"
import { login} from "..//pages//login"
import {carting} from "..//pages//cart"
import { validuser } from "../data/userdata"

type fixture ={
    customLogin : login
    customcart : carting
   
}

export const customlogintest = base.extend<fixture>({customLogin:async({page},use)=>{
    const customizedLogin = new login(page)
    await use(customizedLogin)   

}})

export const customcarttest = base.extend<fixture>({customcart:async({page},use2)=>{
    const loginobj = new login(page)
    await loginobj.open()
    await loginobj.login(validuser.username, validuser.password)
    const customizedCart = new carting(page)
    await use2(customizedCart)

}})

 export{expect}



