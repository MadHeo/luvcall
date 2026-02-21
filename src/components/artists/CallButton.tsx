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
    setTimeout(() => setIsAnimating(false), 500);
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
        className="w-full py-4 rounded-full font-bold border-2 border-accent text-accent bg-transparent hover:bg-accent/10 transition-all active:scale-95 flex items-center justify-center gap-2 group"
      >
        <span className={isAnimating ? "animate-clap" : ""}>
          <span className="text-lg">👏</span>
        </span>
        <span className="group-hover:hidden">응원중!</span>
        <span className="hidden group-hover:inline">응원 취소하기</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className="w-full py-4 rounded-full font-bold text-bg-primary bg-linear-to-r from-accent to-coral hover:from-accent-light hover:to-coral-light transition-all active:scale-95 flex items-center justify-center gap-2"
    >
      <span className={isAnimating ? "animate-clap" : ""}>
        <span className="text-lg">👏</span>
      </span>
      응원하기
    </button>
  );
}
