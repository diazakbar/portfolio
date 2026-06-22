"use client";

import { useState, useEffect } from "react"; // 1. Tambahkan useEffect di sini
import Loader from "./Loader"; 
import MobileBlocker from "./MobileBlocker"; 

interface LoaderWrapperProps {
  children: React.ReactNode;
}

const LoaderWrapper: React.FC<LoaderWrapperProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  // 2. Tambahkan logika auto-scroll ke atas saat refresh
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Memaksa browser untuk TIDAK mengingat posisi scroll terakhir
      window.history.scrollRestoration = "manual";
      
      // Langsung giring layar ke posisi paling atas (0, 0)
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <MobileBlocker />
      {isLoading ? <Loader setHideLoader={setIsLoading} /> : children}
    </>
  );
};

export default LoaderWrapper;