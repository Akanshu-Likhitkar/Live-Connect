// import React from 'react'

// const Footer = () => {
//   return (
//     <>
    

//     <footer className="pt-10 bg-gray-800">
//     <div className="max-w-screen-xl mx-auto px-4 md:px-8">

       
//         <div className="flex justify-between items-center gap-12 md:flex-row flex-col">
//             <div className="flex-1 max-w-lg">
//                 <h3 className="text-white text-2xl font-bold">
//                     Get our beautiful newsletter straight to your inbox.
//                 </h3>
//             </div>
//             <div className="flex items-center mt-6 md:mt-0 gap-4">
//                 <div className="relative w-full md:w-64">
//                     <svg className="w-6 h-6 text-gray-400 absolute left-3 inset-y-0 my-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
//                         <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5..."></path>
//                     </svg>
                  
//                 </div>
      
//             </div>
//         </div>

       
//         <div className="flex-1 mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 justify-between">
//             <ul className="space-y-4 text-gray-300">
//                 <h4 className="text-gray-200 font-semibold sm:pb-2">Resources</h4>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Contact</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Support</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Documentation</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Pricing</a></li>
//             </ul>
//             <ul className="space-y-4 text-gray-300">
//                 <h4 className="text-gray-200 font-semibold sm:pb-2">About</h4>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Terms</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">License</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Privacy Policy</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">About TemplateSee</a></li>
//             </ul>
//             <ul className="space-y-4 text-gray-300">
//                 <h4 className="text-gray-200 font-semibold sm:pb-2">Explore</h4>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Showcase</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Roadmap</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Languages</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Blog</a></li>
//             </ul>
//             <ul className="space-y-4 text-gray-300">
//                 <h4 className="text-gray-200 font-semibold sm:pb-2">Company</h4>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Partners</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Team</a></li>
//                 <li><a href="https://javascript:void()" className="duration-150 hover:text-gray-400">Careers</a></li>
//             </ul>
//         </div>

        
//         <div className="mt-10 py-10 border-t border-gray-700 flex items-center justify-between sm:flex-row flex-col">
//             <p className="text-gray-300">
//                 © 2025 TemplateSee. All rights reserved.
//             </p>
//             <div className="flex items-center gap-x-6 text-gray-400 mt-6 sm:mt-0">
              
//                 <a href="https://javascript:void()">
//                     <svg className="w-6 h-6 hover:text-gray-500 duration-150" fill="currentColor" viewBox="0 0 48 48">
                       
//                     </svg>
//                 </a>
//                 <a href="https://javascript:void()">
//                     <svg className="w-6 h-6 hover:text-gray-500 duration-150" fill="currentColor" viewBox="0 0 48 48">
                      
//                     </svg>
//                 </a>
//                 <a href="https://javascript:void()">
//                     <svg className="w-6 h-6 hover:text-gray-500 duration-150" fill="currentColor" viewBox="0 0 48 48">
                      
//                     </svg>
//                 </a>
//             </div>
//         </div>
//     </div>
// </footer>




//     </>
//   )
// }

// export default Footer

























import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Video } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          
          {/* Branding */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Video className="w-8 h-8 text-rose-500" />
              <span className="text-2xl font-bold text-white">LiveConnect</span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Connect instantly with friends, teams, and clients. High-quality video calls, secure & easy.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2">
            <h4 className="text-white font-semibold mb-2">Quick Links</h4>
            <a href="#" className="hover:text-rose-500 transition-colors">Home</a>
            <a href="#" className="hover:text-rose-500 transition-colors">About</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Features</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Support</a>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-2">
            <h4 className="text-white font-semibold mb-2">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-rose-500"><FaFacebookF /></a>
              <a href="#" className="hover:text-rose-500"><FaTwitter /></a>
              <a href="#" className="hover:text-rose-500"><FaLinkedinIn /></a>
              <a href="#" className="hover:text-rose-500"><FaInstagram /></a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} LiveConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;



