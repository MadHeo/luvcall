interface ProgressBarProps {
  current: number;
  goal: number;
}

export default function ProgressBar({ current, goal }: ProgressBarProps) {
  const percentage = Math.min((current / goal) * 100, 100);
  const isAlmostThere = current >= goal - 5 && current < goal;
  const isComplete = current >= goal;

  return (
    <div
      className={`h-2 bg-bg-elevated rounded-full overflow-hidden ${
        isAlmostThere ? "animate-glow-pulse" : ""
      }`}
    >
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${
          isComplete
            ? "bg-status-confirmed"
            : "bg-linear-to-r from-progress-start to-progress-end"
        }`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
