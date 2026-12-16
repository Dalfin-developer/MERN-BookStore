import React, { useEffect, useState } from 'react'
import { FaBars, FaFacebook, FaInstagram, FaTwitter, FaUser } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Header() {
  const [toggle, setToggle] = useState()
  const [dp, setDp] = useState("")
  const [token, setToken] = useState("")
  useEffect(() => {
    const updateUser = () => {
      const userToken = sessionStorage.getItem("token")
      const userData = sessionStorage.getItem("user")

      if (userToken && userData) {
        const user = JSON.parse(userData)

        setDp(user.picture || "")
        setToken(userToken)
      } else {
        setDp("")
        setToken("")
      }
    }

    // Check user details when Header loads
    updateUser()

    // Listen for login updates
    window.addEventListener("userLoggedIn", updateUser)

    return () => {
      window.removeEventListener("userLoggedIn", updateUser)
    }
  }, [])

  return (
    <>
      {/* Header top part  */}
      <div className='grid grid-cols-3  p-3 '>
        {/* logo */}
        <div className='flex items-center'>
          <img height={'50px'} width={'50px'} src="https://pngimg.com/uploads/book/book_PNG51090.png" alt="Logo" />
          <h1 className='text-2xl ms-3 font-bold md:hidden'>BookStore</h1>
        </div>
        {/* title */}
        <div className='md:flex justify-center items-center hidden'>
          <h1 className='text-3xl font-bold'>Bookstore</h1>
        </div>
        {/* login */}
        <div className='md:flex items-center justify-end hidden'>
          <FaInstagram />
          <FaTwitter className='mx-2' />
          <FaFacebook />
          {!token ?
            <Link to={'/login'} className='flex items-center ms-3 border px-3 py-1 rounded-2xl hover:bg-black hover:text-white'>
              <FaUser className='me-1' /> Login</Link> :
            <div>
              {/* Profile icon */}
              <button className='shadow-sm rounded hover:bg-gray-100 ms-1 p-1'>
                <img
                  width="40"
                  height="40"
                  style={{ borderRadius: "50%" }}
                  src={dp || "https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"}
                  alt="profile picture"
                /></button>
              {/* dropdownmenu */}
              <div className='bg-white absolute right-0'>
                {/* Profile Link */}
                <Link>Profile</Link>
                {/* Logout button */}
              </div>
            </div>
          }</div>
      </div>
      {/* Header links  */}
      <nav className='bg-black text-white md:flex justify-center items-center p-3 '>
        {/* Menu and login at small screen  */}
        <div className='flex justify-between text-1xl md:hidden'>
          <button onClick={() => setToggle(!toggle)}><FaBars /></button>
          <Link to={'/login'} className='flex items-center ms-3 border px-3 py-1 rounded-2xl hover:bg-white hover:text-black'><FaUser className='me-1' /> Login</Link>

        </div>
        <ul className={toggle ? 'flex flex-col' : 'md:flex hidden'}>
          <li><Link to={'/'} className='md:mx-4'>Home</Link></li>
          <li><Link to={'/books'} className='md:mx-4'>Books</Link></li>
          <li><Link to={'/contact'} className='md:mx-4'>Contact</Link></li>
        </ul>
      </nav>
    </>
  )
}

export default Header
