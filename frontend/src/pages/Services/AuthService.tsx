import apiClient from "../../config/apiClient";
import type LoginData from "../../Models/LoginData";
import type RegisterData  from "../../Models/RegisterData";


export const registerUser= async(signUpData : RegisterData)=>{
    const response= await apiClient.post('/Users/register', signUpData);
    return response.data;
}

export const loginUser= async(loginData : LoginData)=>{
    const response= await apiClient.post('/Users/login', loginData);
    return response.data;
}