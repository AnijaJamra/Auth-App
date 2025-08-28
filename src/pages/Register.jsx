import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { registerUser } from '../features/auth/authSlice';

function Register() {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  

  const { user , isLoading , isError , message } = useSelector(state => state.auth)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const { name, email, password, confirmPassword } = formData


  const handleChange = (e) => {
    setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
    
  }
  

  const handleSubmit = (e) => {
    e.preventDefault()
   
    if(password !== confirmPassword) {
      toast.error("Passwords Do Not Match", { position : "top-center"})
    } else {
      dispatch(registerUser(formData))
    }
  }



  useEffect( () => {

   if(user){
    navigate("/")
   }

   if(isError && message){
   toast.error(message, { position : 'top-center'} )
   }

  },[user,isError, message , navigate])

  if(isLoading){
  return (
  <div className='min-h-screen p-16 flex justify-center  items-center'>
    <img className='rounded-full h-40 w-40' src='https://i.pinimg.com/originals/f9/5d/76/f95d769500148e2c3698612456cf3e49.gif' alt="" />
  </div>
  )
}




  return (
    <div className="min-h-screen pt-2 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Join Us Today</h2>
            <p className="text-gray-600 mt-2">Create your new account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                id="name"
                name="name"
                onChange={handleChange}
                value={name}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                 id="email"
                 name="email"
                  onChange={handleChange}
                  value={email}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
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
                id="password"
                name="password"
                onChange={handleChange}
                type={showPassword ? "text" : "password"}
                value={password}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                  placeholder="Create a password"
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  onChange={handleChange}
                  value={confirmPassword}
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? 
                  <EyeOff size={20} /> : <Eye size={20} />
                  } 
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#803D3B] hover: text-white py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-green-600 hover:text-green-700 font-semibold transition-colors duration-200"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;