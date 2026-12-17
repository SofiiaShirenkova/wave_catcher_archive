"use client";

import { useState, useRef } from "react";

export default function AudioCard({
  id,
  images,
  title,
  color_overlay,
  year_text,
  audio,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="pb-5">
      <div className={`relative ${color_overlay ? "bg-yellow-400" : ""}`}>
        {images?.map((image) => (
          <img
            key={image}
            className="w-full h-auto mix-blend-multiply"
            src={image}
            alt={title || "archive image"}
          />
        ))}

        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="absolute bottom-2 hover:opacity-70 transition-opacity"
        >
          {isPlaying ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-12 h-12 text-white mix-blend-screen"
            >
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-12 h-12 text-white mix-blend-screen"
            >
              <path d="M6 3l16 9-16 9V3z" />
            </svg>
          )}
        </button>
      </div>

      <div className="pt-2">
        <p>{title}</p>
        <p className="pt-[0.5]">{year_text}</p>
      </div>

      <audio
        ref={audioRef}
        src={audio}
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
}
