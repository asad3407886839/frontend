

// import React from 'react';
// import { Link } from 'react-router-dom';
// import a1 from '../../assets/s1.png';
// import a2 from '../../assets/tun2.png';
// import 'animate.css';

// const HeroSection = () => {
//   return (
//     <div className="relative">
//       <div className="min-h-screen mt-16">
//         <div className="grid grid-cols-1 gap-12 px-4 ml-0 lg:grid-cols-2 lg:ml-56 lg:px-0">

//           {/* Text Section */}
//           <div className="text-center lg:text-left animate__animated animate__backInLeft">
//   <h2 className="text-4xl font-bold text-black sm:text-5xl md:text-6xl">
//     INVEST YOUR
//   </h2>
//   <h1 className="mt-2 text-5xl font-bold text-black sm:text-6xl md:text-7xl">
//     MONEY!
//   </h1>
//   <p className="mt-6 text-xl font-normal text-gray-600 md:text-2xl">
//     JOIN OUR COMMUNITY OF INVESTORS TODAY AND <br/>TAKE CONTROL OF YOUR FINANCIAL FUTURE<br/> WITH DK GROUP
//   </p>
//   <div className="mt-8">
//     <Link to="/pricing">
//       <button className='px-8 py-3 text-xl font-semibold text-white rounded-lg shadow-2xl bg-gradient-to-r from-yellow-300 to-yellow-600'>
//         View Our Plan
//       </button>
//     </Link>
//   </div>
// </div>
//           {/* Images Section */}
//           <div className="relative">
//             <img
//               className="absolute lg:top-12 lg:left-20 top-0 left-0 h-[50%] sm:h-[75%] lg:h-[170%] transition-transform duration-500 ease-in-out transform hover:scale-105"
//               src={a1}
//               alt="Investment illustration 1"
//             />
//           </div>
//         </div>
//       </div>
      
//       <img
//         className="absolute lg:top-46 top-[20%] mt-32 w-[96%] sm:w-[70%] lg:w-[60%] h-[60%] sm:h-[80%] lg:h-[82%] lg:right-80  right-3 mx-auto"
//         src={a2}
//         alt="Investment illustration 2"
//       />
//     </div>
//   );
// };

// export default HeroSection;







import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import a1 from '../../assets/s1.png';
import a2 from '../../assets/tun2.png';
import 'animate.css';

const HeroSection = () => {
  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative">
      <div className="min-h-screen mt-16">
        <div className="grid grid-cols-1 gap-12 px-4 ml-0 lg:grid-cols-2 lg:ml-56 lg:px-0">

          {/* Text Section */}
          <div className="text-center lg:text-left animate__animated animate__backInLeft">
            <h2 className="text-4xl font-bold text-black sm:text-5xl md:text-6xl">
              INVEST YOUR
            </h2>
            <h1 className="mt-2 text-5xl font-bold text-black sm:text-6xl md:text-7xl">
              MONEY!
            </h1>
            <p className="mt-6 text-xl font-normal text-gray-600 md:text-2xl">
              JOIN OUR COMMUNITY OF INVESTORS TODAY AND <br/>TAKE CONTROL OF YOUR FINANCIAL FUTURE<br/> WITH DK GROUP
            </p>
            <div className="mt-8">
              <Link to="/pricing">
                <button className='px-8 py-3 text-xl font-semibold text-white rounded-lg shadow-2xl bg-gradient-to-r from-yellow-300 to-yellow-600'>
                  View Our Plan
                </button>
              </Link>
            </div>
          </div>

          {/* Images Section */}
          <div className="relative">
            <img
              className="absolute lg:top-12 lg:left-20 top-0 left-0 h-[50%] sm:h-[75%] lg:h-[170%] transition-transform duration-500 ease-in-out transform hover:scale-105"
              src={a1}
              alt="Investment illustration 1"
            />
          </div>
        </div>
      </div>
      
      <img
        className="absolute lg:top-46 top-[20%] mt-32 w-[96%] sm:w-[70%] lg:w-[60%] h-[60%] sm:h-[80%] lg:h-[82%] lg:right-80 right-3 mx-auto"
        src={a2}
        alt="Investment illustration 2"
      />
    </div>
  );
};

export default HeroSection;
