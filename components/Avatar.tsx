// components/Avatar.tsx
'use client';

import { auth } from '../lib/firebase';

export default function Avatar() {
  const user = auth.currentUser;

  if (!user) return null;

  return (
    <div className="flex items-center gap-2 my-4">
      {user.photoURL && (
        <img src={user.photoURL} alt="User Avatar" className="w-10 h-10 rounded-full" />
      )}
      <span className="font-medium">{user.displayName || user.email}</span>
    </div>
  );
}
