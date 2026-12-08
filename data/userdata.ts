

export interface  userdata{
    username : string
    password : string
}

export const validuser : userdata={
    username : "standard_user",
    password : "secret_sauce"
}

export const invaliduser : userdata={
    username : "kjf",
    password : "nfj"

}