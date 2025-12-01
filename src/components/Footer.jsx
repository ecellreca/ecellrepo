
import React from "react";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";


 function Footer() {

  
       const Links = [
    { label: "About", to: "/about" },
    { label: "Events", to: "/events" },
    { label: "Team", to: "/team" },
    { label: "Join Us", to: "/signup" },
  ]; 

  return (
    <footer className="w-full border-b bg-gray-900/40 text-white mt-20 border-t border-white-700">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col items-center justify-center gap-4">

        {/* Club Name */}
        <h2 className="text-lg font-semibold">
          E-Cell • REC Azamgarh
        </h2>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
          {Links.map((item, index) => (
            <Link
              key={index}
              to={item.to}
              className="hover:text-yellow-400 transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>


        <Separator className="bg-white/20 w-full" />

        {/* Bottom text */}
         <p>
            <span>Design and Developed by </span>
            <span className="text-yellow-600 font-bold">Aditya Shukla</span>
        </p>
        <p className="text-xs text-gray-200 text-center">
          © {new Date().getFullYear()} E-Cell • Rajkiya Engineering College Azamgarh — All Rights Reserved
        </p>
       
      </div>
    </footer>
  );
}


export default Footer;

