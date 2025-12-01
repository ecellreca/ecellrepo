


import { useEffect, useState } from "react";

export default function EcellPageWrapper({ children }) {
  const [loading, setLoading] = useState(true);
  const MIN_TIME = 3000; // 3 seconds

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), MIN_TIME);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-screen">
      {/* LOADING SCREEN */}
      {loading && (
        <div className="
          fixed inset-0 flex flex-col justify-center items-center 
          bg-black z-50 
          transition-opacity duration-700
          opacity-100
        ">
          {/* Outer rotating ring */}
          <div className="relative w-24 h-24">
            <div className="
              absolute inset-0 border-4 border-yellow-400 
              border-t-transparent rounded-full 
              animate-spinSlow
            "></div>

            {/* Inner pulse circle */}
            <div className="
              absolute inset-4 bg-yellow-500 rounded-full 
              animate-pulseGlow
            "></div>
          </div>

          {/* Text */}
          <p className="text-yellow-400 font-semibold text-lg mt-6 tracking-wide">
            E-Cell REC Azamgarh
          </p>
          <p className="text-gray-400 text-sm">Igniting Innovations...</p>
        </div>
      )}

      {/* PAGE CONTENT (hidden until loader leaves) */}
      <div className={loading ? "opacity-0" : "opacity-100 transition-opacity duration-700"}>
        {children}
      </div>
    </div>
  );
}


