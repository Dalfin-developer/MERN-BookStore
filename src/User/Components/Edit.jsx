import React, { useEffect, useState } from 'react'
import { FaPen } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import axiosInstance from '../../API/axiosInstance'
import { ToastContainer, toast } from 'react-toastify'
import { userUpdateAPI } from '../../Services/allAPI'
import { useNavigate } from 'react-router-dom'



function Edit() {
  const [offcanvas,setOffcanvas] =useState(false)
  const [userDetails,setUserDetails]= useState({
    username:"",password:"",cPassword:"",picture:"",role:"",bio:"",id:""
  })
  const [existingPicture,setExistingPicture] = useState("")
  const [preview,setPreview]= useState("")
  const[imageFileType,setImageFileType] = useState(true)
  const [passwordMatch,setPasswordMatch] =useState(false)
  const navigate = useNavigate()

  useEffect(()=>{
    if(sessionStorage.getItem("user")){
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({...userDetails,username:user.username,role:user.role,bio:user.bio,id:user._id})
      // picture is stored in existingPicture
      setExistingPicture(user?.picture)
    }
  },[])
  // console.log(userDetails);
  // console.log(existingPicture);

  const handleFileUpload = (e)=>{
    // console.log(e.target.files[0]);
    const imageFile = e.target.files[0]
    if(imageFile.type.startsWith("image/")){
      setUserDetails({...userDetails,picture:imageFile})
      const url = URL.createObjectURL(imageFile)
      //preview state shows the preview of choosen image
      setPreview(url)
      setImageFileType(false)
    }else{
      setImageFileType(true)
    }    
  }
  //function to check password matches
  const checkPasswordMatch =(data)=>{
    setUserDetails({...userDetails,cPassword:data})
    userDetails.password == data?setPasswordMatch(false):setPasswordMatch(true)
  }
  
  //function to reset form called by the reset button when the resut button clicks
  const resetForm =()=>{
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({username:user.username,role:user.role,bio:user.bio,password:"",cPassword:"",picture:""})
    setExistingPicture(user.picture)
    setPreview("")
    setImageFileType(true)
    setPasswordMatch(false)
  }
  // this functions upadate user using the put api call
  const handleUpdateUser = async()=>{
  const {username,password,cPassword,picture,role,bio,id} =userDetails
  if(!username || !password || !cPassword ||!bio){
    toast.info("Please fill the form completely")
  }else if(!passwordMatch){
      const reqBody = new FormData()
      for(let key in userDetails){
        if(key!=='picture'){
          reqBody.append(key,userDetails[key])
        }else{
          preview?reqBody.append("picture",picture):reqBody.append("picture",existingPicture)
        }
      }
      //API call
      const result = await userUpdateAPI(id,reqBody)
      console.log(result);
      if(result.status==200){
        toast.success("User profile updated successfully..Please Login..")
        setTimeout(() => {
          navigate('/login')
        }, 2000);
      }
      
  }
  }
  
  
  return (
    <div>
      {/* Button */}
      <button onClick={()=>{setOffcanvas(true)}} className='flex items-center justify-center bg-black text-white p-2 rounded hover:bg-white hover:text-black hover:border-1'>
        <FaPen className='me-2' /> Edit
      </button>
      {/* off canvas design */}
      {offcanvas && 
       <div className='bg-gray-500/65 inset-0 fixed h-full w-full'>
        <div className='bg-white h-full z-50 fixed md:w-90 w-50 top-0 left-0'>
          {/* Head */}
          <div className='flex justify-between text-white items-center mb-5 bg-black p-3 text-2xl font-medium'>
            <h1 >Update User Profile</h1>
            <FaXmark onClick={()=>{setOffcanvas(false)}} />
          </div>
          {/* Body */}
          <div className="flex flex-col  justify-center items-center my-5">
            <label className='relative'>
              <input onChange={(e)=>{handleFileUpload(e)}} type="file" hidden />
              {
                existingPicture == ""?
                <img
                className="h-[100px] w-[100px] rounded-full object-cover"
                src={preview?preview:"https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"}
                alt="profile"
              />:
              existingPicture.startsWith("https://lh3")?<img
                className="h-[100px] w-[100px] rounded-full object-cover"
                src={preview?preview:existingPicture}
                alt="profile"
              />:
              <img
                className="h-[100px] w-[100px] rounded-full object-cover"
                src={preview?preview :`${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`}
                alt="profile"
              />
              }
  
              <button className="absolute bottom-0 right-0 bg-black text-white p-2 rounded z-50">
                <FaPen />
              </button>
            </label>
            {imageFileType&&<div className='text-yellow-500 mt-3'>*Please upload image file</div>}
          </div>

          {/* User name */}
          <div className='mb-3 w-full px-5'>
            <input value={userDetails.username} onChange={(e)=>{setUserDetails({...userDetails,username:e.target.value})}} type="text" placeholder='username' className='w-full bg-gray-200 rounded p-2' />
          </div>
          {/* Password */}
          <div className='mb-3 w-full px-5'>
            <input value={userDetails.password} onChange={(e)=>{setUserDetails({...userDetails,password:e.target.value})}} type="password" placeholder='password' className='w-full bg-gray-200 rounded p-2' />
          </div>
          {/* new password */}
          <div className='mb-3 w-full px-5'>
            <input value={userDetails.cPassword} onChange={(e)=>{checkPasswordMatch(e.target.value)}}  type="password" placeholder='new password' className='w-full bg-gray-200 rounded p-2' />
          </div>
          {passwordMatch && <div className='text-xs text-yellow-600 mb-3 px-5'>*password and the confirm password must be same</div>}
          {/* Bio */}
          <div className='mb-3 w-full px-5'>
            <input value={userDetails.bio} onChange={(e)=>{setUserDetails({...userDetails,bio:e.target.value})}} type="text" placeholder='Bio' className='w-full bg-gray-200 rounded p-2' />
          </div>
          {/* Reset and Update button */}
          <div className='flex justify-end mt-5 w-full px-3'>
            <button onClick={resetForm} className='bg-yellow-600 text-white font-bold px-4 py-1 rounded me-3'>RESET</button>
            <button onClick={handleUpdateUser} className='bg-green-600 text-white font-bold px-4 py-1 rounded me-3'>UPDATE</button>
          </div>
        </div>
      </div>}

      <ToastContainer position='top-center' theme='colored' autoClose={3000}/>
    </div>
  )
}

export default Edit
