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
    const customizedCart = new carting(page)
    await use2(customizedCart)

}})

 export{expect}

// type fixture={
//     customlogin : login
//     customcarting : carting
// }

// export const customlogintest = base.extend<fixture>({customlogin:async({page},use)=>{const logins = new login(page); await use(logins)}}) 

// export const customcarttest = base.extend<fixture>({customcarting:async({page},use)=>{ const carts= new carting(page); await use(carts)}})

// export{expect}

