interface CallCounterProps {
  current: number;
  goal: number;
}

export default function CallCounter({ current, goal }: CallCounterProps) {
  const isComplete = current >= goal;
  const isAlmostThere = current >= goal - 5 && current < goal;

  return (
    <div className="flex items-center justify-between mt-2">
      <span className="text-sm">
        <span
          className={`font-bold ${
            isComplete
              ? "text-status-confirmed"
              : isAlmostThere
                ? "text-luv-pink"
                : "text-text-primary"
          }`}
        >
          {current}
        </span>
        <span className="text-text-muted">/{goal} 러브콜</span>
      </span>
      {isAlmostThere && (
        <span className="text-xs text-luv-pink font-medium">
          거의 다 왔어요!
        </span>
      )}
      {isComplete && (
        <span className="text-xs text-status-confirmed font-medium">
          공연 확정!
        </span>
      )}
    </div>
  );
}
