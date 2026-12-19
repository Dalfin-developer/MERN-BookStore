import { useFormik } from 'formik'
import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import { ToastContainer, toast } from 'react-toastify'
import { googleLoginAPI, loginAPI, registerAPI } from '../Services/allAPI'
import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from "jwt-decode"


function Auth({ insideRegister }) {

    const [togglePasswordType, setTogglePasswordType] = useState(false)
    const navigate = useNavigate()

    const formik = useFormik({

        initialValues: {
            username: "Demo",
            email: "",
            password: ""
        },

        validationSchema: Yup.object({
            username: Yup.string().min(3, "must have atleast 3 characters").required("required"),
            email: Yup.string().email("Invalid Email").required("required"),
            password: Yup.string().required("required")
        }),

        onSubmit: (values, { resetForm }) => {

            if (insideRegister) {
                handleRegister(values, resetForm)
            }
            else {
                console.log("Login API Call")
                handleLogin(values)
                resetForm()
            }

        }

    })


    // LOGIN
    const handleLogin = async (userData) => {

        const result = await loginAPI(userData)

        console.log(result)

        if (result.status === 200) {

            toast.success("Login successfull")

            sessionStorage.setItem("token", result.data.token)

            sessionStorage.setItem("user", JSON.stringify(result.data.user))

            window.dispatchEvent(new Event("userLoggedIn"))

            console.log(result.data.user)

            setTimeout(() => {

                if (result.data.user.role === "admin") {
                    navigate('/admin')
                }
                else {
                    navigate("/")
                }

            }, 2500)

        }
        else {

            toast.error(result.response?.data || "Login failed")

        }

    }


    // REGISTER
    const handleRegister = async (userData, resetForm) => {

        const result = await registerAPI(userData)

        console.log(result)

        if (result.status === 201) {

            toast.success("Register successfull..Please Login")

            resetForm()

            navigate('/login')

        }
        else {

            toast.error(result.response?.data || "Registration failed")

        }

    }


    // GOOGLE LOGIN
    const handleGoogleLogin = async (credentialResponse) => {

        try {

            const { email, name, picture } = jwtDecode(credentialResponse.credential)

            console.log(email, name, picture)

            // API call
            const result = await googleLoginAPI({
                username: name,
                email,
                picture,
                password: "googlePassword"
            })

            console.log(result)

            if (result.status === 200) {

                toast.success("Login successfull")

                sessionStorage.setItem("token", result.data.token)

                sessionStorage.setItem("user", JSON.stringify(result.data.user))

                window.dispatchEvent(new Event("userLoggedIn"))

                setTimeout(() => {

                    if (result.data.user.role === "admin") {
                        navigate("/admin")
                    }
                    else {
                        navigate("/")
                    }

                }, 2500)

            }
            else {

                toast.error(result.response?.data || "Google login failed")

            }

        }
        catch (error) {

            console.log(error)
            toast.error("Google login failed")

        }

    }


    return (

        <div className='w-full min-h-screen flex justify-center items-center bg-[url(/landing.jpg)] bg-cover bg-center'>

            <div className='p-10'>

                <h1 className='font-bold text-5xl text-center text-white'>BOOKSTORE</h1>

                <div
                    style={{ width: '400px', borderRadius: "30px" }}
                    className='bg-black p-10 flex flex-col items-center justify-center my-5 text-white'
                >

                    <div style={{ borderRadius: '50%' }} className='p-5 border-2 border-white'>
                        <FaUser className='text-3xl' />
                    </div>

                    <h1 className='text-2xl mt-4'>
                        {insideRegister ? "Register" : "login"}
                    </h1>

                    <form onSubmit={formik.handleSubmit} className='my-3 w-full'>

                        {/* Username */}

                        {
                            insideRegister &&
                            <>

                                <input
                                    name='username'
                                    onChange={formik.handleChange}
                                    value={formik.values.username}
                                    type="text"
                                    placeholder='username'
                                    className='bg-white text-black p-2 w-full rounded-2xl'
                                />

                                <div className='text-yellow-500 text-xs mt-2'>
                                    {formik.errors.username}
                                </div>

                            </>
                        }


                        {/* Email */}

                        <input
                            name='email'
                            onChange={formik.handleChange}
                            value={formik.values.email}
                            type="email"
                            placeholder='email'
                            className='bg-white text-black p-2 mt-4 w-full rounded-2xl'
                        />

                        <div className='text-yellow-500 text-xs mt-2 mb-4'>
                            {formik.errors.email}
                        </div>


                        {/* Password */}

                        <div className='flex items-center'>

                            <input
                                name='password'
                                onChange={formik.handleChange}
                                value={formik.values.password}
                                type={togglePasswordType ? "password" : "text"}
                                placeholder='password'
                                className='bg-white text-black p-2 w-full rounded-2xl'
                            />

                            {
                                togglePasswordType ?

                                    <FaEyeSlash
                                        onClick={() => setTogglePasswordType(false)}
                                        style={{ marginLeft: "-30px" }}
                                        className='text-black cursor-pointer'
                                    />

                                    :

                                    <FaEye
                                        onClick={() => setTogglePasswordType(true)}
                                        style={{ marginLeft: "-30px" }}
                                        className='text-black cursor-pointer'
                                    />

                            }

                        </div>

                        <div className='text-yellow-500 text-xs mt-2'>
                            {formik.errors.password}
                        </div>


                        {/* Forgot password */}

                        <div className='flex justify-between'>

                            <p className='text-xs text-orange-400'>
                                never share your password with others
                            </p>

                            {!insideRegister &&
                                <button
                                    type="button"
                                    className='text-xs underline ms-20'
                                >
                                    Forgot Password
                                </button>
                            }

                        </div>


                        {/* Login or Register button */}

                        <div className='my-5 text-center w-full'>

                            {
                                insideRegister ?

                                    <button
                                        type="submit"
                                        className='bg-green-500 w-full p-2 rounded'
                                    >
                                        Register
                                    </button>

                                    :

                                    <button
                                        type="submit"
                                        className='bg-green-500 w-full p-2 rounded'
                                    >
                                        Login
                                    </button>

                            }

                        </div>

                    </form>


                    {/* Google Auth */}

                    {
                        !insideRegister &&

                        <div>

                            <p>-----------------or-----------------</p>

                            <div className='flex justify-center items-center w-full my-5'>

                                <GoogleLogin

                                    onSuccess={credentialResponse => {
                                        handleGoogleLogin(credentialResponse)
                                    }}

                                    onError={() => {
                                        console.log('Login Failed')
                                    }}

                                />

                            </div>

                        </div>

                    }


                    {/* New or existing user */}

                    <div>

                        {
                            insideRegister ?

                                <p className='text-blue-500'>
                                    Exising User?
                                    <Link to={"/login"} className='ms-4'>Login</Link>
                                </p>

                                :

                                <p className='text-blue-500'>
                                    New User?
                                    <Link to={'/register'} className='ms-4'>Register</Link>
                                </p>

                        }

                    </div>

                </div>

            </div>

            <ToastContainer
                position='top-center'
                theme='colored'
                autoClose={3000}
            />

        </div>

    )

}

export default Auth