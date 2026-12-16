import { expect, request } from "@playwright/test";
import  {customlogintest} from "..//fixtures//fixtureinitiator"

customlogintest ("check post api", async({request})=>{
    const responce = await request.post("https://jsonplaceholder.typicode.com/posts"
        ,{data:{title : "independent qa", body:"API coding Assesment", userId:2}})
     expect(responce.status()).toBeGreaterThanOrEqual(200)
    const body = await responce.json()
    expect(body.title).toEqual("independent qa")
    expect(body).toMatchObject({title : "independent qa", body:"API coding Assesment", userId:2})
    expect(body).toMatchObject({id:expect.any(Number)})
   
    console.log(body);

})
customlogintest("check get api", async({request})=>{
    const responce = await request.post("https://jsonplaceholder.typicode.com/posts/1",
        {headers:{"content-type":"application/json"},data:{title:"independent qa", body 
        :"api coding assesment", userId : 3}});

    expect(responce.status()).toBeGreaterThanOrEqual(200)
    const body = await responce.json()
    console.log(body)
    //await expect(body.userId).toEqual("1")
   // await expect(body).toMatchObject({id :"1"})
})

