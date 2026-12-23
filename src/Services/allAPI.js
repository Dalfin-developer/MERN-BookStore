import apiService from "../API/apiService";

// Register API
export const registerAPI = async (userData) => {
    return apiService("POST", "/register", userData)
}

// Login API
export const loginAPI = async (userData) => {
    return apiService("POST", "/login", userData)
}

// Google Login API
export const googleLoginAPI = async (userData) => {
    return await  apiService("POST", "/google-login", userData)
}

// update API called when the cilicking the reset nutton in edit component
export const userUpdateAPI = async (userId,userData) => {
    return await apiService("PUT",`/user/${userId}`, userData)
}
