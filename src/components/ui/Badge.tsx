interface BadgeProps {
  text: string;
  variant?: "accent" | "green" | "gray";
}

export default function Badge({ text, variant = "accent" }: BadgeProps) {
  const styles = {
    accent: "bg-accent/10 text-accent border-accent/20",
    green: "bg-status-confirmed/10 text-status-confirmed border-status-confirmed/20",
    gray: "bg-status-completed/10 text-status-completed border-status-completed/20",
  };

  return (
    <span
      className={`text-xs px-2.5 py-0.5 rounded-full border ${styles[variant]}`}
    >
      {text}
    </span>
  );
}
