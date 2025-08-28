import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, LogIn, UserPlus, LogOut } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';

function Navbar() {


const { user } = useSelector(state => state.auth)

const dispatch = useDispatch()

const handleLogout = () => {
  dispatch(logoutUser())
}


  return (
    <nav className="bg-white shadow-lg">
      <div className="  px-4 sm:px-2 lg:px-5">
        <div className="flex justify-between items-center h-15">
          <div className="flex items-center space-x-8">
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-800 hover:text-blue-600 transition-colors duration-200"
            >
              <Home size={20} />
              <span className="font-medium">Home</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {user.name || user.email}!</span>
                <button
                 onClick={handleLogout}
                  className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center space-x-2 bg-[#186F65] hover:bg-[#006769] text-white px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  <LogIn size={18} />
                  <span>Login</span>
                </Link>
                <Link
                  to="/register"
                  className="flex items-center space-x-2 bg-[#8AA624] hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  <UserPlus size={18} />
                  <span>Register</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;