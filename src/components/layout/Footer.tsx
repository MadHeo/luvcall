export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            <span className="text-lg font-bold text-luv-pink">Luv</span>
            <span className="text-lg font-bold text-text-primary">Call</span>
          </div>
          <p className="text-sm text-text-muted text-center">
            당신의 러브콜이 공연을 만듭니다
          </p>
          <p className="text-xs text-text-muted">
            &copy; 2026 LuvCall
          </p>
        </div>
      </div>
    </footer>
  );
}
