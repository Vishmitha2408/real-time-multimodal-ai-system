// components/Header.tsx
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function Header({ user }: { user: any }) {
  const router = useRouter();
  const logout = async () => {
    await signOut(auth);
    router.push('/login');
  };
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gray-900 shadow-md">
      <div className="flex items-center gap-2">
        <Image src="/robot.png" alt="logo" width={32} height={32} />
        <h1 className="text-xl font-bold text-blue-500">intelliSolution</h1>
      </div>
      <div className="flex items-center gap-3">
        <span>{user?.displayName || user?.email}</span>
        {user?.photoURL && (
          <Image
            src={user.photoURL}
            alt="user photo"
            width={32}
            height={32}
            className="rounded-full"
          />
        )}
        <button
          onClick={logout}
          className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </header>
  );
}