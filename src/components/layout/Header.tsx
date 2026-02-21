import Link from "next/link";
import { auth } from "@/auth";
import KakaoLoginButton from "../auth/KakaoLoginButton";
import SignOutButton from "../auth/SignOutButton";

export default async function Header() {
  const session = await auth();

  return (
    <header className="fixed top-0 w-full z-50 bg-bg-primary/80 backdrop-blur-md border-b border-white/5">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1 group">
          <span className="text-2xl font-bold text-luv-pink transition-colors group-hover:text-luv-pink-light">
            Luv
          </span>
          <span className="text-2xl font-bold text-text-primary transition-colors group-hover:text-white">
            Call
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            아티스트
          </Link>
          <span className="text-sm text-text-muted cursor-default">
            About
          </span>
          {session ? (
            <div className="flex items-center gap-4">
              {session.user?.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={session.user.image}
                  alt={session.user.name ?? "User"}
                  className="w-8 h-8 rounded-full border border-white/10"
                />
              )}
              <SignOutButton />
            </div>
          ) : (
            <KakaoLoginButton />
          )}
        </div>
      </nav>
    </header>
  );
}
