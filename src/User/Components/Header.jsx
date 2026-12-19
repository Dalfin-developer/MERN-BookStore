
  import React, { useEffect, useState } from 'react'
  import { FaBars, FaFacebook, FaInstagram, FaPowerOff, FaTwitter, FaUser } from 'react-icons/fa'
  import { FaGear } from 'react-icons/fa6'
  import { Link } from 'react-router-dom'
  import axiosInstance from '../../API/axiosInstance'

  function Header() {
    const [toggle, setToggle] = useState(false)
    const [dp, setDp] = useState("")
    const [token, setToken] = useState("")
    const [dropdown, setDropdown] = useState(false)
    const [userId, setUserid] = useState("")

    useEffect(() => {
      const updateUser = () => {
        const userToken = sessionStorage.getItem("token")
        const userData = sessionStorage.getItem("user")

        if (userToken && userData) {
          const user = JSON.parse(userData)

          setDp(user.picture || "")
          setToken(userToken)
          setUserid(user?._id)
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
        {/* Header top part */}
        <div className='grid grid-cols-3 p-3'>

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

            {!token ? (
              <Link
                to="/login"
                className="flex items-center whitespace-nowrap ms-3 border px-3 py-1 rounded-2xl transition-colors hover:bg-black hover:text-white"
              >
                <FaUser className="me-1" /> Login
              </Link>
            ) : (
              <div className="relative ms-1">

                {/* Profile icon */}
                <button
                  type="button"
                  onClick={() => setDropdown(!dropdown)}
                  className="rounded-full shadow-sm hover:bg-gray-100 p-1"
                >
                  <img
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
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </button>

                {/* dropdownmenu */}
                {dropdown &&
                  <div className="bg-white border border-gray-200 rounded-xl shadow-md py-1 w-40 mt-2 absolute right-0 z-50 text-gray-700">

                    {/* Profile Link */}
                    <Link
                      to={`/profile/${userId}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>

                    {/* Logout button */}
                    <button
                      type="button"
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>

                  </div>
                }
              </div>
            )}
          </div>
        </div>

        {/* Header links */}
        <nav className='bg-black text-white md:flex justify-center items-center p-3'>

          {/* Menu and login at small screen */}
          <div className='flex justify-between text-1xl md:hidden'>

            <button onClick={() => setToggle(!toggle)}>
              <FaBars />
            </button>

            {!token ?
              <Link
                to={'/login'}
                className='flex items-center ms-3 border px-3 py-1 rounded-2xl hover:bg-white hover:text-black'
              >
                <FaUser className='me-1' /> Login
              </Link>
              :
              <div className='relative'>

                <button
                  onClick={() => setDropdown(!dropdown)}
                  className='shadow rounded hover:bg-gray-100 ms-1 p-1'
                >
                  <img
                    width="40"
                    height="40"
                    style={{ borderRadius: "50%" }}
                    src={
                      !dp
                        ? "https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"
                        : dp.startsWith("http")
                          ? dp
                          : `${axiosInstance.defaults.baseURL}/uploads/${dp}`
                    }
                    alt="profile picture"
                  />
                </button>

                {/* dropdown menu */}
                {dropdown &&
                  <div className='bg-white absolute right-0 z-10 w-40 p-2 shadow rounded mt-2 ring-1 ring-black text-gray-700'>

                    {/* Profile link */}
                    <Link
                      to={`profile/${userId}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>

                    {/* Logout button */}
                    <button className='flex items-center text-red-600 text-sm px-3 py-2'>
                      <FaPowerOff className='me-1' />Logout
                    </button>

                  </div>
                }

              </div>
            }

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


