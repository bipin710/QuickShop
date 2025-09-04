import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import favicon from '../assets/favicon.svg';
import Google from '../assets/google.jpg';
import { IoEye } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";
import { authDateContext } from '../context/AuthContext';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const { serverUrl } = useContext(authDateContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/registration`,
        { name, email, password },
        { withCredentials: true }
      );
      console.log(result.data);
      navigate("/login");
    } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Signup failed");
    }
  };

 const googleSignUp = async () => {
  try {
    const response = await signInWithPopup(auth,provider) 
    let user = response.user
    let name = user.displayName;
    let email = user.email; 
    
    const result = await axios .post(serverUrl + "/api/auth/googlelogin", {name, email},{withCredentials:true})
    console.log(result.data);
    
  } catch (error) {
    console.log(error);
    
  }
 }

  return (
    <div className="w-screen h-screen bg-gradient-to-b from-[#141414] to-[#0c2025] text-white flex flex-col items-center">
      {/* Header */}
      <div
        className="w-full h-[80px] flex items-center px-[30px] gap-2 cursor-pointer"
        onClick={() => navigate('/')}
      >
        <img className="w-[40px]" src={favicon} alt="favicon" />
        <h1 className="text-[22px] font-sans font-semibold">QuickShop</h1>
      </div>

      {/* Page Title */}
      <div className="w-full h-[100px] flex flex-col items-center justify-center gap-1">
        <span className="text-[45px] font-semibold">SignUp Page</span>
        <span className="text-[20px]">Welcome to QuickShop, place your order</span>
      </div>

      {/* Signup Form Box */}
      <div className="max-w-[600px] w-[90%] h-[500px] bg-[#00000025] border border-[#96969635] backdrop-blur-2xl rounded-lg flex items-center justify-center">
        <form onSubmit={handleSignup} className="w-[90%] h-[90%] flex flex-col items-center justify-start gap-5">
          
          {/* Google Signup Button */}
          <div
            className="w-[90%] h-[50px] bg-[#42656cae] rounded-md flex items-center gap-4 px-4 cursor-pointer
            hover:bg-[#507f85] transition"
            onClick={googleSignUp}
          >
            <img src={Google} alt="Google" className="w-[30px] h-[30px]" />
            Sign up with Google
          </div>

          {/* OR Divider */}
          <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
            <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
            OR
            <div className='w-[40%] h-[1px] bg-[#96969635]'></div>
          </div>

          {/* Form Inputs */}
          <div className='w-[90%] flex flex-col items-center justify-center gap-[15px]'>

            <input
              type="text"
              className='w-full h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
              placeholder='UserName'
              required
              onChange={(e) => setName(e.target.value)}
              value={name}
            />

            <input
              type="email"
              className='w-full h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold'
              placeholder='Email'
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />

            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                className='w-full h-[50px] border-[2px] border-[#96969635] backdrop:blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold pr-[50px]'
                placeholder='Password'
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              <div
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-[20px] cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <IoMdEyeOff /> : <IoEye />}
              </div>
            </div>

            {/* Submit Button */}
            <button className='w-full h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold'>
              Create Account
            </button>

            {/* Login Redirect */}
            <p className='flex gap-[10px]'>
              You have an account?
              <span
                className='text-[#5555f6cf] text-[17px] font-semibold cursor-pointer'
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
