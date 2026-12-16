import apiService from "../API/apiService";

//register api : called by auth component when register button clicks
export const registerAPI = async(userData)=>{
    return apiService("POST","/register",userData)
    
}

//login api : called by auth component when login button clicks
export const loginAPI = async(userData)=>{
    return apiService("POST","/login",userData)
    
}

//google login api : called by auth component when login button clicks
export const googleLoginAPI = async(userData)=>{
    return apiService("POST","/google-login",userData)    
}