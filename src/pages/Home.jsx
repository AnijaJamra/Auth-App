import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useSelector } from 'react-redux';

function Home() {

const { user } = useSelector(state => state.auth)

const navigate = useNavigate()

useEffect( () => {

  if(!user){
    navigate("/login")
  }
},[user])

  return (
    <div className="min-h-screen  p-2 flex items-center justify-center px-2 md:mx-4 my-4">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-white rounded-xl shadow-2xl p-2 md:p-5">
          <div className="flex justify-center mb-6">
            <Sparkles className="text-yellow-500" size={64} />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Welcome to Our App
          </h1>
          
          {user ? (

            <div>
              <p className="text-xl text-gray-600 mb-8">
                Hello {user.name || user.email}! You're successfully logged in.
              </p>
              <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-6 rounded-xl">
                <h2 className="text-2xl font-semibold mb-2">You're all set! 🎉</h2>
                <p>Enjoy exploring our amazing features and services.</p>
              </div>
            </div>
          ) 
          
          : (
            <div>
              <p className="text-xl text-gray-600 mb-8">
                Discover amazing features and connect with our community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 transform hover:scale-105"
                >
                  <span>Get Started</span>
                  <ArrowRight size={20} />
                </Link>
                <Link
                  to="/login"
                  className="flex items-center justify-center space-x-2 bg-white border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 transform hover:scale-105"
                >
                  <span>Sign In</span>
                </Link>
              </div>
            </div>
          )}
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Fast</h3>
              <p className="text-blue-700">Lightning quick performance and seamless experience.</p>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-green-800 mb-2">Secure</h3>
              <p className="text-green-700">Your data is protected with top-tier security.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-purple-800 mb-2">Simple</h3>
              <p className="text-purple-700">Clean, intuitive design that just works.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;