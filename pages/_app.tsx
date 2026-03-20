// pages/_app.tsx
import '../styles/globals.css';
import type { AppProps } from 'next/app';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <Component {...pageProps} />
    </div>
  );
}
