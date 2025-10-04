// import React from 'react';

// const Brand = () => {
//   return (
//     <section className="py-14 bg-zinc-700">
//       <div className="max-w-screen-xl mx-auto px-4 md:px-8 text-center">
//         <h3 className="text-3xl font-bold text-white mb-8">
//         Companies that Trust Us : 
//         </h3>
//        <div className="flex flex-wrap justify-center items-center gap-8">
//   <img src="https://img.icons8.com/color/96/zoom.png" alt="Zoom" className="h-12 md:h-16"/>
//   <img src="https://img.icons8.com/color/96/google-meet.png" alt="Google Meet" className="h-12 md:h-16"/>
//    <img src="https://img.icons8.com/color/96/microsoft-teams.png" alt="Microsoft Teams" className="h-12 md:h-16"/>

 
// </div>

//       </div>
//     </section>
//   );
// };

// export default Brand;










import React from 'react';

const Brand = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-zinc-800 via-zinc-900 to-black">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 text-center">
        <h3 className="text-6xl  font-extrabold  text-white mb-12">
          Companies that Trust Us :
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-10">
          <img
            src="https://img.icons8.com/color/96/zoom.png"
            alt="Zoom"
            className="h-14 md:h-26 hover:scale-110 transition-transform duration-300 shadow-lg rounded-lg"
          />
          <img
            src="https://img.icons8.com/color/96/google-meet.png"
            alt="Google Meet"
            className="h-14 md:h-26 hover:scale-110 transition-transform duration-300 shadow-lg rounded-lg"
          />
          <img
            src="https://img.icons8.com/color/96/microsoft-teams.png"
            alt="Microsoft Teams"
            className="h-14 md:h-26 hover:scale-110 transition-transform duration-300 shadow-lg rounded-lg"
          />
          <img
            src="https://img.icons8.com/color/96/skype.png"
            alt="Skype"
            className="h-14 md:h-26 hover:scale-110 transition-transform duration-300 shadow-lg rounded-lg"
          />
          <img
            src="https://img.icons8.com/color/96/slack.png"
            alt="Slack"
            className="h-14 md:h-26 hover:scale-110 transition-transform duration-300 shadow-lg rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Brand;


