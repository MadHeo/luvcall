"use client";

import { useState } from "react";
import { ArtistStatus } from "@/types/artist";

interface CallButtonProps {
  artistId: string;
  status: ArtistStatus;
  hasCalled: boolean;
  isGoalReached: boolean;
  onToggle: () => void;
}

export default function CallButton({
  status,
  hasCalled,
  isGoalReached,
  onToggle,
}: CallButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  const isDisabled = status === "completed" || isGoalReached;

  const handleClick = () => {
    if (isDisabled) return;
    setIsAnimating(true);
    onToggle();
    setTimeout(() => setIsAnimating(false), 600);
  };

  if (isGoalReached || status === "confirmed") {
    return (
      <button
        disabled
        className="w-full py-4 rounded-full font-bold text-status-confirmed bg-status-confirmed/10 border border-status-confirmed/30 cursor-default flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
        공연 확정!
      </button>
    );
  }

  if (status === "completed") {
    return (
      <button
        disabled
        className="w-full py-4 rounded-full font-bold text-status-completed bg-status-completed/10 border border-status-completed/30 cursor-default"
      >
        공연 완료
      </button>
    );
  }

  if (hasCalled) {
    return (
      <button
        onClick={handleClick}
        className="w-full py-4 rounded-full font-bold border-2 border-luv-pink text-luv-pink bg-transparent hover:bg-luv-pink/10 transition-all active:scale-95 flex items-center justify-center gap-2 group"
      >
        <span className={isAnimating ? "animate-heart" : ""}>
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
              clipRule="evenodd"
            />
          </svg>
        </span>
        <span className="group-hover:hidden">러브콜 보냄</span>
        <span className="hidden group-hover:inline">러브콜 취소하기</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className="w-full py-4 rounded-full font-bold text-white bg-linear-to-r from-luv-pink to-luv-purple hover:from-luv-pink-light hover:to-luv-purple-light transition-all active:scale-95 flex items-center justify-center gap-2"
    >
      <span className={isAnimating ? "animate-heart" : ""}>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      </span>
      러브콜 보내기
    </button>
  );
}
