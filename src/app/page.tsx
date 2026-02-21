import { artists } from "@/data/artists";
import ArtistGrid from "@/components/artists/ArtistGrid";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
          서툴어도 괜찮아
          <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-accent to-coral">
            함께라면 즐거우니까
          </span>
        </h1>
        <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          이제 막 시작하는 아티스트를 응원해주세요.
          <br />
          <span className="text-accent font-medium">50명</span>의 응원이
          모이면, 서툴지만 멋진 공연이 시작됩니다.
        </p>
      </section>

      {/* Artist Grid Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">응원을 기다리는 아티스트</h2>
          <span className="text-sm text-text-muted">
            {artists.length}팀
          </span>
        </div>
        <ArtistGrid artists={artists} />
      </section>
    </div>
  );
}
