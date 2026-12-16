import axios from 'axios'

const axiosInstance = axios.create({
    baseURL:"http://localhost:3000",
    timeout:5000
})

//global error handling

axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("API response recived ");
        return response
    },(error)=>{
        if(error.response){
            const status = error.response.status
            if(status=== 401){
                console.log("Unothorized access");
                
            }
             else if(status=== 404){
                console.log("API or resource not found ");
                
            }
             else if(status=== 500){
                console.log("Server Error");
                
            }
            else if(error.request){
                return error.request
                
            }
             else{
                console.log("Http error : ",status);
                
            }
        }
        return Promise.reject(error)
    }
    
)
export default axiosInstance