
// Pages/Room.jsx
import React, { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const Room = () => {
  const { roomID } = useParams();
  const containerRef = useRef(null);

  useEffect(() => {
    if (!roomID || !containerRef.current) return;

    const appID = 1567292452; // ✅ from ZEGOCLOUD console
    const serverSecret = "ff9f802c41499cdb06ad74a23c0b50c8"; // ⚠️ testing only
    const userID = Date.now().toString();
    const userName = "User_" + userID;

    try {
      // ✅ Correct method
      const token = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        roomID,
        userID,
        userName
      );

      const zp = ZegoUIKitPrebuilt.create(token);

      zp.joinRoom({
        container: containerRef.current,
        sharedLinks: [
          {
            name: "Copy Link",
            url: `${window.location.origin}/room/${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.VideoConference, // or OneONOneCall
        },
        turnOnCameraWhenJoining: true,
        turnOnMicrophoneWhenJoining: true,
      });
    } catch (err) {
      console.error("Zego error:", err);
    }
  }, [roomID]);

  return (
    <div className="h-30">
      <h2 style={{ textAlign: "center " }}>Room ID: {roomID}</h2>
      <div
        ref={containerRef}
        style={{ width: "100%", height: "100vh", background: "#111" }}
      />
    </div>
  );
};

export default Room;

