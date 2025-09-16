'use client';

import { AnimatePresence, motion } from 'motion/react';
import './globals.css';
import './switch.css';

import { usePathname } from "next/navigation";

import { useEffect, useState } from "react";
import Splash from './Splash';
import Link from 'next/link';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [zoomed, setZoomed] = useState(false);
  const pathname = usePathname();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // don't zoom in on home page
    const zoomed_paths = ['/projects'];
    setZoomed(zoomed_paths.includes(pathname));
  }, [pathname]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500); // 3.5s splash
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en">
      <body className='antialiased'>
        <div className='backdrop' />
        <div className='reveal' />
        <div className='switch'>
          <div className={`body ${zoomed ? 'zoomed' : ''}`}>
            <div className="volume"></div>
            <div className='screen'>
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="splash"
                    className="w-full h-full"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                  >
                    <Splash />
                  </motion.div>
                ) : (
                  <motion.div
                    className="w-full h-full"
                    key='main'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                    {children}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="joy-con left">
            <div className="button-group">
              <div className="button arrow up"></div>
              <div className="button arrow right"></div>
              <div className="button arrow down"></div>
              <div className="button arrow left"></div>
            </div>
            
            <div className="stick"></div>
            <div className="select"></div>
            <div className="capture"></div>
            <div className="shoulder l"></div>
          </div>
          
          <div className="joy-con right">
            <div className="button-group">
              <div className="button letter" data-letter="X"></div>
              <div className="button letter" data-letter="A"></div>
              <div className="button letter" data-letter="B"></div>
              <div className="button letter" data-letter="Y"></div>
            </div>
            
            <div className="stick"></div>
            <div className="start"></div>
            <Link href='/' className="home" aria-label="Home Button"></Link>
            <div className="shoulder r"></div>
          </div>
        </div>

        <div className='fixed bottom-10 left-0 w-full text-center text-lg p-2 text-gray-400'>
          Click the Home Button to return to the main menu.
          <br />
          This Site is still under construction. Some pages may be incomplete.
        </div>
      </body>
    </html>
  );
}
