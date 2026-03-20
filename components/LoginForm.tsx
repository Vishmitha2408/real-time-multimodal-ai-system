'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';
import { FaRobot } from 'react-icons/fa';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/');
    } catch (error: any) {
      alert('Login failed: ' + error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/');
    } catch (error: any) {
      alert('Google Sign-In failed: ' + error.message);
    }
  };

  const goToSignup = () => {
    router.push('/signup');
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[#111418] px-4"
      style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}
    >
      <div className="bg-[#1e252d] w-full max-w-md p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-lg font-bold text-center w-full">
            <span className="flex items-center justify-center gap-2">
              <FaRobot className="text-xl" />
              Chatbot
            </span>
          </h2>
        </div>

        <h1 className="text-white text-[22px] font-bold text-center mb-6">
          Welcome Back
        </h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl text-white bg-[#283039] h-14 placeholder:text-[#9caaba] px-4 text-base focus:outline-none focus:ring-2 focus:ring-[#3490f3]"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl text-white bg-[#283039] h-14 placeholder:text-[#9caaba] px-4 text-base focus:outline-none focus:ring-2 focus:ring-[#3490f3]"
          />

          <button
            onClick={handleLogin}
            className="w-full h-12 rounded-full bg-[#3490f3] text-white text-sm font-bold hover:bg-blue-600 transition"
          >
            Login
          </button>

          <p className="text-[#9caaba] text-sm text-center">Or login with</p>

          <button
            onClick={handleGoogleLogin}
            className="w-full h-12 flex items-center justify-center rounded-full bg-[#283039] text-white text-sm font-bold gap-2 hover:bg-[#37404a] transition"
          >
            <FcGoogle className="text-xl" />
            <span>Login with Google</span>
          </button>

          <p
            className="text-[#9caaba] text-sm text-center underline cursor-pointer pt-2"
            onClick={goToSignup}
          >
            Don’t have an account? Sign Up
          </p>
        </div>
      </div>
    </div>
  );
}
