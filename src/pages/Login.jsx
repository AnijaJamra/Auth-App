import React, { useEffect, useState } from 'react';
import {  Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { loginUser } from '../features/auth/authSlice';

function Login() {
 
const [showPassword, setShowPassword] = useState(false);


const { user , isLoading , isError , message} = useSelector(state => state.auth)

const [formData , setFormData] = useState({
  email : "",
  password : ""
})

const { email , password } = formData

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name] : e.target.value
  })
}

const handleSubmit = (e) => {
  e.preventDefault()
  dispatch(loginUser(formData))
}

const dispatch = useDispatch()
const navigate = useNavigate()

useEffect( () => {

  if(user){
    navigate("/")

  }

   if(isError && message){
   toast.error(message, { position : 'top-center'} )

  
   }

  
},[ user , isError, message , navigate ])


if(isLoading){
  return (
  <div className='min-h-screen p-16 flex justify-center  items-center'>
    <img className='rounded-full h-40 w-40' src='https://i.pinimg.com/originals/f9/5d/76/f95d769500148e2c3698612456cf3e49.gif' alt="" />
  </div>
  )
}

  return (
    <div className="min-h-screen pt-1 flex items-center justify-center px-1">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                 id='email'
                 name='email'
                 type='email'
                 value={email}
                 onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                 id='password'
                 name='password'
                 type={showPassword ? 'text' : 'password'}
                 value={password}
                 onChange={handleChange}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                   {showPassword ?  
                  <EyeOff size={20} /> : <Eye size={20} />
                   }
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;