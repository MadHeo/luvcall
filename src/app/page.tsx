import { artists } from "@/data/artists";
import ArtistGrid from "@/components/artists/ArtistGrid";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
          당신의{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-luv-pink to-luv-purple">
            러브콜
          </span>
          이
          <br />
          공연을 만듭니다
        </h1>
        <p className="mt-6 text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          좋아하는 인디 아티스트에게 러브콜을 보내세요.
          <br />
          <span className="text-luv-pink font-medium">50명</span>의 러브콜이
          모이면, 공연이 시작됩니다.
        </p>
      </section>

      {/* Artist Grid Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">러브콜 모집중인 아티스트</h2>
          <span className="text-sm text-text-muted">
            {artists.length}팀
          </span>
        </div>
        <ArtistGrid artists={artists} />
      </section>
    </div>
  );
}
