


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Video, ShieldCheck } from "lucide-react"; // modern icons

const JoinRoom = () => {
  const [roomId, setRoomId] = useState("");
  const navigate = useNavigate();

  return (
    <div id="joinsection">
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-900 via-gray-900 to-black py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-20 lg:max-w-none lg:grid-cols-2 items-center">
            
            {/* Left Section */}
            <div className="max-w-xl lg:max-w-lg">
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Join a <span className="text-rose-500">LiveConnect</span> Room
              </h2>
              <p className="mt-4 text-lg text-gray-300">
                Connect instantly with your team, friends, or clients. 
                Just enter your room ID and start your live video call in seconds 🚀
              </p>

              {/* Input + Button */}
              <div className="mt-8 flex max-w-md gap-x-3">
                <input
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  id="room-id"
                  name="roomId"
                  type="text"
                  className="flex-auto rounded-xl bg-white/10 px-4 py-3 text-base text-white placeholder:text-gray-400 
                  focus:outline-none focus:ring-2 focus:ring-rose-500 sm:text-sm shadow-md"
                  placeholder="Enter Room ID"
                />

                <button
                  onClick={() => navigate(`/room/${roomId}`)}
                  disabled={roomId.length === 0}
                  type="submit"
                  className="rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-lg 
                  hover:bg-rose-500 
                  focus-visible:outline-offset-2 focus-visible:outline-rose-400 disabled:opacity-50"
                >
                  JOIN NOW
                </button>
              </div>
            </div>

            {/* Right Section - Features */}
            <dl className="grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:pt-4">
              <div className="flex flex-col items-start">
                <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/20">
                  <Video className="w-7 h-7 text-rose-400" />
                </div>
                <dt className="mt-4 text-lg font-semibold text-white">Crystal-clear video</dt>
                <dd className="mt-2 text-base text-gray-400">
                  Enjoy smooth, high-definition video calls powered by LiveConnect.
                </dd>
              </div>

              <div className="flex flex-col items-start">
                <div className="rounded-lg bg-white/10 p-3 ring-1 ring-white/20">
                  <ShieldCheck className="w-7 h-7 text-indigo-400" />
                </div>
                <dt className="mt-4 text-lg font-semibold text-white">Secure & Private</dt>
                <dd className="mt-2 text-base text-gray-400">
                  All calls are encrypted to ensure your conversations stay safe.
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Background Shape */}
        <div
          className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 blur-3xl xl:-top-10"
          aria-hidden="true"
        >
          <div
            className="aspect-[1155/678] w-[70rem] bg-gradient-to-tr from-rose-500 to-indigo-500 opacity-30"
            style={{
              clipPath:
                "polygon(74% 44%, 100% 62%, 97% 27%, 85% 0%, 81% 2%, 72% 32%, 60% 62%, 52% 68%, 47% 58%, 45% 34%, 27% 77%, 0% 65%, 18% 100%, 28% 77%, 76% 98%, 74% 44%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default JoinRoom;
