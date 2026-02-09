export const TOKEN_KEY = "admin_token"


//fake login function
export const login = ({username,password}) =>{
    console.log({username,password},"login fnt data");

    
    
    if(username==="admin" && password==="1234"){
        localStorage.setItem(TOKEN_KEY,"logged_in")
        return true
    }
    return false
}

//fake logout function
export const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
}


//check if logged in
export const isLoggedIn = () =>{
    return !!localStorage.getItem(TOKEN_KEY)
}
