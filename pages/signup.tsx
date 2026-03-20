// pages/signup.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, email, password);
      router.push('/'); // redirect to dashboard
    } catch (err: any) {
      alert('Signup failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#14191f] text-white font-[Manrope] flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between p-4 pb-2">
          <h2 className="text-lg font-bold flex-1 text-center pl-12">Create Account</h2>
          <div className="w-12 flex justify-end">
            <button className="text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" />
              </svg>
            </button>
          </div>
        </div>

        <h1 className="text-[22px] font-bold text-center pt-5 pb-3">Sign up for IntelliSolution</h1>

        <div className="max-w-[480px] mx-auto px-4 py-2">
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-[#293542] rounded-xl text-white h-14 p-4 text-base placeholder:text-[#9badc0] mb-3"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#293542] rounded-xl text-white h-14 p-4 text-base placeholder:text-[#9badc0] mb-3"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#293542] rounded-xl text-white h-14 p-4 text-base placeholder:text-[#9badc0] mb-4"
          />

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full h-10 bg-[#d2e2f3] text-[#14191f] rounded-full font-bold"
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>

          <p className="text-sm text-center text-gray-400 mt-4">
            Already have an account?{' '}
            <Link href="/auth" className="text-blue-400 underline">Login here</Link>
          </p>
        </div>
      </div>

      <div>
        <div
          className="w-full bg-center bg-no-repeat bg-cover aspect-square hidden dark:block"
          style={{ backgroundImage: 'url("/dark.svg")', aspectRatio: '390 / 320' }}
        />
        <div
          className="w-full bg-center bg-no-repeat bg-cover aspect-square block dark:hidden"
          style={{ backgroundImage: 'url("/light.svg")', aspectRatio: '390 / 320' }}
        />
      </div>
    </div>
  );
}
