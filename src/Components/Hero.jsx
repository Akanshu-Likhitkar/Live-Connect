import React from "react";

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-zinc-900 via-black to-zinc-950 text-white">
      <div className="mx-auto max-w-screen-xl px-6 lg:px-12 py-20 lg:py-32 grid md:grid-cols-2 items-center gap-16">
        
        {/* Left Content */}
        <div className="space-y-8 text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Go Live with
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">
              LiveConnect
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-lg mx-auto md:mx-0">
            LiveConnect is a next-generation video calling and collaboration
            platform designed to bring people closer — whether you’re connecting
            with friends, collaborating with teammates, or hosting online events.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#joinsection"
              className="rounded-xl bg-purple-600 px-6 py-3 font-semibold shadow-lg hover:bg-purple-700 hover:shadow-purple-500/30 transition-all duration-300"
            >
              🚀 Get Started
            </a>
         
          </div>
        </div>

        {/* Right Image */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600 to-purple-400 rounded-2xl blur-3xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
          <img
            src="https://thecodingjourney.com/_next/image?url=%2Fassets%2Fhero.png&w=1080&q=75"
            alt="Video call preview"
            className="relative w-[350px] sm:w-[420px] lg:w-[480px] mx-auto rounded-2xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
