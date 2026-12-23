
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../../Components/Footer'
import { FaCircleCheck } from 'react-icons/fa6'
import Edit from '../Components/Edit'
import UploadBooks from '../Components/UploadBooks'
import UploadStatus from '../Components/UploadStatus' 
import PurchaseHistory from '../Components/PurchaseHistory'
import axiosInstance from '../../API/axiosInstance'


function Profile() {
  const [currentTab,setCurrentTab]= useState(1)
  const [username,setUsername] = useState("")
  const [dp,setDp] = useState("")
  const [bio,setBio] = useState("")
  const[email,setEmail] = useState("")

  useEffect(() => {
    const userData = sessionStorage.getItem("user")

    if (userData) {
      const user = JSON.parse(userData)

      setDp(user.picture || "")
      setUsername(user?.username)
      setBio(user?.bio)
      setEmail(user?.email)
      console.log("hi this is ",email,dp,bio,username);
      
    } else {
      setDp("")
      setUsername("")
      setBio("")
    }
  }, [])

  return (
    <>
      <Header/>

      <div style={{height:'200px'}} className='bg-black'>
      </div>

      {/* Profile Picture */}
      <div
        style={{
          height:"230px",
          width:"230px",
          borderRadius:"50%",
          marginLeft:"75px",
          marginTop:"-130px"
        }}
        className='bg-white'
      >
        <img
          style={{
            height:"230px",
            width:"230px",
            borderRadius:"50%",
            padding:"15px"
          }}
          src={
                      !dp
                        ? "https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"
                        : dp.startsWith("http")
                          ? dp
                          : `${axiosInstance.defaults.baseURL}/uploads/${dp}`
                    }
          alt="profile picture"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg";
        }}
        />
      </div>

      {/* Username and edit option */}
      <div className='grid md:flex justify-between px-20 items-center '>
        <div className='flex items-center '>
          <h1 className='font-bold md:text-3xl text-2xl'>
            {username}
          </h1>

          <FaCircleCheck className='text-blue-500 md:ms-3 ms-1'/>
        </div>

        <div className='font-bold '>
          <Edit/>
        </div>
      </div>

      <p className='text-xl font-semibold md:px-20 px-5 '>
        {bio}
      </p>

      <p className='text-justify md:mx-20 m-5'>{bio}</p>       
      
      {/* upload book ,view status purchase history status */}

      <div className='flex justify-center items-center font-bold text-lg my-3'>

        <p
          onClick={()=>(setCurrentTab(1))}
          className={
            currentTab==1
            ? 'p-4 border-gray-200 border-t-2 border-r-2 rounded cursor-pointer '
            : 'p-4 border-gray-200 border-b-2 rounded cursor-pointer '
          }
        >
          Upload Book
        </p>

        <p
          onClick={()=>(setCurrentTab(2))}
          className={
            currentTab==2
            ? 'p-4 border-gray-200 border-t-2 border-r-2 border-l-2 rounded cursor-pointer '
            : 'p-4 border-gray-200 border-b-2 rounded cursor-pointer '
          }
        >
          Upload Book Status
        </p>

        <p
          onClick={()=>(setCurrentTab(3))}
          className={
            currentTab==3
            ? 'p-4 border-gray-200 border-t-2 border-l-2 rounded cursor-pointer '
            : 'p-4 border-gray-200 border-b-2 rounded cursor-pointer '
          }
        >
          Purchase History
        </p>

      </div>

      {currentTab==1&&<UploadBooks/>}
      {currentTab==2&&<UploadStatus/>}
      {currentTab==3&&<PurchaseHistory/>}

      <Footer/>
    </>
  )
}

export default Profile

