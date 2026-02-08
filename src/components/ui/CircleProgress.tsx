"use client";

import { useEffect, useState } from "react";

interface CircleProgressProps {
  current: number;
  goal: number;
  size?: number;
}

export default function CircleProgress({
  current,
  goal,
  size = 160,
}: CircleProgressProps) {
  const [animatedOffset, setAnimatedOffset] = useState<number | null>(null);

  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = Math.min((current / goal) * 100, 100);
  const targetOffset = circumference - (percentage / 100) * circumference;
  const isComplete = current >= goal;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedOffset(targetOffset);
    }, 100);
    return () => clearTimeout(timer);
  }, [targetOffset]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF2D78" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-bg-elevated)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isComplete ? "var(--color-status-confirmed)" : "url(#progressGradient)"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset ?? circumference}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`text-3xl font-bold ${
            isComplete ? "text-status-confirmed" : "text-text-primary"
          }`}
        >
          {current}
        </span>
        <span className="text-sm text-text-muted">/ {goal}</span>
      </div>
    </div>
  );
}
