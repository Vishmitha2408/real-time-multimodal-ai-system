'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, googleProvider } from '../lib/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { FcGoogle } from 'react-icons/fc';
import { FaTimes } from 'react-icons/fa';
import Link from 'next/link';

export default function SignUpForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setSuccessMsg('Account created successfully! Redirecting to Login...');
      setTimeout(() => router.push('/login'), 3000);
    } catch (error: any) {
      alert('Sign Up failed: ' + error.message);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      setSuccessMsg('Account created successfully! Redirecting to Login...');
      setTimeout(() => router.push('/login'), 3000);
    } catch (error: any) {
      alert('Google Sign-Up failed: ' + error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error: any) {
      alert('Logout failed: ' + error.message);
    }
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-[#121417] justify-between overflow-x-hidden" style={{ fontFamily: 'Manrope, \"Noto Sans\", sans-serif' }}>
      {/* Header with Logout */}
      <div className="flex items-center justify-between bg-[#121417] px-4 py-2">
        <h1 className="text-white text-xl font-bold">IntelliSolution</h1>
        {user ? (
          <button onClick={handleLogout} className="text-white underline text-sm">Logout</button>
        ) : (
          <Link href="/login" className="text-white underline text-sm">Login</Link>
        )}
      </div>

      <div>
        <div className="flex items-center bg-[#121417] p-4 pb-2 justify-between">
          <button onClick={() => router.back()} className="text-white size-12 flex items-center">
            <FaTimes className="text-xl" />
          </button>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Sign up</h2>
        </div>

        <div className="flex max-w-[480px] flex-wrap gap-4 px-4 py-3">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="form-input w-full rounded-xl text-white focus:outline-0 focus:ring-0 border-none bg-[#2b3036] h-14 placeholder:text-[#a1abb5] p-4 text-base"
          />
        </div>

        <div className="flex max-w-[480px] flex-wrap gap-4 px-4 py-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-input w-full rounded-xl text-white focus:outline-0 focus:ring-0 border-none bg-[#2b3036] h-14 placeholder:text-[#a1abb5] p-4 text-base"
          />
        </div>

        <div className="flex max-w-[480px] flex-wrap gap-4 px-4 py-3">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-input w-full rounded-xl text-white focus:outline-0 focus:ring-0 border-none bg-[#2b3036] h-14 placeholder:text-[#a1abb5] p-4 text-base"
          />
        </div>

        <div className="flex px-4 py-3">
          <button
            onClick={handleSignUp}
            className="w-full h-12 rounded-full bg-[#d2e2f3] text-[#121417] text-base font-bold"
          >
            Sign up
          </button>
        </div>

        <div className="flex px-4 py-3">
          <button
            onClick={handleGoogleSignUp}
            className="w-full h-12 flex items-center justify-center rounded-full bg-[#2b3036] text-white text-base font-bold gap-2"
          >
            <FcGoogle className="text-xl" />
            <span>Sign up with Google</span>
          </button>
        </div>

        {successMsg && (
          <p className="text-[#a1abb5] text-sm text-center px-4 pt-1 pb-3">{successMsg}</p>
        )}
      </div>

      <div>
        <p
          onClick={() => router.push('/login')}
          className="text-[#a1abb5] text-sm text-center underline px-4 pt-1 pb-3 cursor-pointer"
        >
          Already have an account? Sign in
        </p>
        <div className="h-5 bg-[#121417]" />
      </div>
    </div>
  );
}
