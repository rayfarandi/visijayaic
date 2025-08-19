// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-scroll";
// import bannerImage from "../../assets/banner-visijaya.png";

// const Hero = () => {
//   return (
//     <motion.section
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 0.8 }}
//       className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20"
//     >
//       <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
//         <div className="md:w-1/2 mb-10 md:mb-0">
//           <motion.h1
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.2, duration: 0.8 }}
//             className="text-4xl md:text-6xl font-bold mb-4"
//           >
//             VISIJAYA
//           </motion.h1>
//           <motion.p
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.4, duration: 0.8 }}
//             className="text-lg mb-6"
//           >
//             Leading Telecommunications & Data Communication Solutions
//           </motion.p>
//           <motion.p
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.6, duration: 0.8 }}
//             className="text-base-content/80 mb-8"
//           >
//             Established since 2001, providing innovative telecommunications
//             infrastructure, network optimization, and comprehensive digital
//             solutions across Indonesia.
//           </motion.p>
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.8, duration: 0.8 }}
//             className="flex flex-wrap gap-4"
//           >
//             <Link to="services" smooth={true} duration={500}>
//               <button className="btn btn-primary">Our Services</button>
//             </Link>
//             <Link to="contact" smooth={true} duration={500}>
//               <button className="btn btn-outline btn-primary">
//                 Get In Touch
//               </button>
//             </Link>
//           </motion.div>
//         </div>
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ delay: 0.5, duration: 0.8 }}
//           className="md:w-1/2 flex flex-col items-center justify-center"
//         >
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-md">
//             <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center shadow-lg">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-8 w-8 mx-auto text-orange-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M12 8v4l3 3m6-3a9 9 0 00-18 0 9 9 0 0018 0z"
//                 />
//               </svg>
//               <div className="text-2xl font-bold mt-2">20+</div>
//               <div className="text-sm">Years Experience</div>
//             </div>
//             <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center shadow-lg">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-8 w-8 mx-auto text-orange-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.336 2.857"
//                 />
//               </svg>
//               <div className="text-2xl font-bold mt-2">17</div>
//               <div className="text-sm">Team Members</div>
//             </div>
//             <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center shadow-lg">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-8 w-8 mx-auto text-orange-400"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
//                 />
//               </svg>
//               <div className="text-2xl font-bold mt-2">100+</div>
//               <div className="text-sm">Projects Completed</div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// };

// export default Hero;

import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import bannerImage from "../../assets/banner-visijaya.png";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-white py-20"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(29, 78, 216, 0.8), rgba(67, 56, 202, 0.8)), url(${bannerImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            VISIJAYA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg mb-6"
          >
            Leading Telecommunications & Data Communication Solutions
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-base-content/80 mb-8"
          >
            Established since 2001, providing innovative telecommunications
            infrastructure, network optimization, and comprehensive digital
            solutions across Indonesia.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="services" smooth={true} duration={500}>
              <button className="btn btn-primary">Our Services</button>
            </Link>
            <Link to="contact" smooth={true} duration={500}>
              <button className="btn btn-outline btn-primary">
                Get In Touch
              </button>
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="md:w-1/2 flex flex-col items-center justify-center"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-md">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 mx-auto text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 00-18 0 9 9 0 0018 0z"
                />
              </svg>
              <div className="text-2xl font-bold mt-2">20+</div>
              <div className="text-sm">Years Experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 mx-auto text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.336 2.857"
                />
              </svg>
              <div className="text-2xl font-bold mt-2">17</div>
              <div className="text-sm">Team Members</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg text-center shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 mx-auto text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <div className="text-2xl font-bold mt-2">100+</div>
              <div className="text-sm">Projects Completed</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;