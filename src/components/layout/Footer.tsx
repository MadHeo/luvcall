export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-bold text-accent">서툰</span>
            <span className="text-lg font-bold text-text-primary">라이브</span>
          </div>
          <p className="text-sm text-text-muted text-center">
            서툴어도 괜찮아, 함께라면 즐거우니까
          </p>
          <p className="text-xs text-text-muted">
            &copy; 2026 서툰라이브
          </p>
        </div>
      </div>
    </footer>
  );
}
