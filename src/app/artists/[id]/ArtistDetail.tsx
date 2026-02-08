"use client";

import Link from "next/link";
import { Artist } from "@/types/artist";
import { STATUS_LABELS } from "@/lib/constants";
import { useLocalCalls } from "@/hooks/useLocalCalls";
import Badge from "@/components/ui/Badge";
import CircleProgress from "@/components/ui/CircleProgress";
import CallButton from "@/components/artists/CallButton";
import ProgressBar from "@/components/artists/ProgressBar";

interface ArtistDetailProps {
  artist: Artist;
}

export default function ArtistDetail({ artist }: ArtistDetailProps) {
  const { hasCalled, toggleCall, isLoaded } = useLocalCalls();

  const userHasCalled = isLoaded ? hasCalled(artist.id) : false;
  const totalCalls = artist.callCount + (userHasCalled ? 1 : 0);
  const isGoalReached = totalCalls >= artist.goalCount;
  const remaining = Math.max(artist.goalCount - totalCalls, 0);

  return (
    <div>
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors mb-8"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        아티스트 목록으로
      </Link>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-bg-card">
          {artist.imageUrl ? (
            <img
              src={artist.imageUrl}
              alt={artist.nameKo}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-bg-elevated to-bg-card flex items-center justify-center">
              <span className="text-8xl font-bold text-text-muted/20">
                {artist.nameKo[0]}
              </span>
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div>
          {/* Status */}
          <Badge
            text={STATUS_LABELS[isGoalReached ? "confirmed" : artist.status]}
            variant={
              isGoalReached || artist.status === "confirmed"
                ? "green"
                : artist.status === "completed"
                  ? "gray"
                  : "pink"
            }
          />

          {/* Name */}
          <h1 className="text-3xl sm:text-4xl font-bold mt-4">
            {artist.nameKo}
          </h1>
          <p className="text-text-secondary mt-1">{artist.name}</p>

          {/* Genre Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {artist.genreTags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-text-muted px-3 py-1 rounded-full bg-bg-elevated"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Progress Section */}
          <div className="flex items-center gap-8 mt-8">
            <CircleProgress
              current={totalCalls}
              goal={artist.goalCount}
              size={140}
            />
            <div>
              <p className="text-3xl font-bold">
                <span
                  className={
                    isGoalReached
                      ? "text-status-confirmed"
                      : "text-text-primary"
                  }
                >
                  {totalCalls}
                </span>
                <span className="text-text-muted text-xl">
                  /{artist.goalCount}
                </span>
              </p>
              <p className="text-text-secondary mt-1">러브콜</p>
              {!isGoalReached && (
                <p className="text-sm text-text-muted mt-2">
                  목표까지{" "}
                  <span className="text-luv-pink font-medium">
                    {remaining}명
                  </span>{" "}
                  남음
                </p>
              )}
              {isGoalReached && (
                <p className="text-sm text-status-confirmed mt-2 font-medium">
                  목표 달성! 공연이 확정되었습니다
                </p>
              )}
            </div>
          </div>

          {/* Mobile progress bar */}
          <div className="mt-6 lg:hidden">
            <ProgressBar current={totalCalls} goal={artist.goalCount} />
          </div>

          {/* Call Button */}
          <div className="mt-8">
            <CallButton
              artistId={artist.id}
              status={artist.status}
              hasCalled={userHasCalled}
              isGoalReached={isGoalReached}
              onToggle={() => toggleCall(artist.id)}
            />
          </div>

          {/* Concert Info */}
          <div className="mt-8 bg-bg-card rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider">
              공연 정보
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-text-muted">공연 장소</span>
                <p className="font-medium mt-0.5">{artist.venue}</p>
              </div>
              <div>
                <span className="text-xs text-text-muted">예정일</span>
                <p className="font-medium mt-0.5">{artist.targetDate}</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          {Object.keys(artist.socialLinks).length > 0 && (
            <div className="flex gap-3 mt-6">
              {artist.socialLinks.instagram && (
                <SocialLink label="Instagram" />
              )}
              {artist.socialLinks.youtube && (
                <SocialLink label="YouTube" />
              )}
              {artist.socialLinks.spotify && (
                <SocialLink label="Spotify" />
              )}
              {artist.socialLinks.soundcloud && (
                <SocialLink label="SoundCloud" />
              )}
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <section className="mt-16">
        <h2 className="text-xl font-bold mb-4">아티스트 소개</h2>
        <p className="text-text-secondary leading-relaxed max-w-3xl">
          {artist.longDescription}
        </p>
      </section>
    </div>
  );
}

function SocialLink({ label }: { label: string }) {
  return (
    <span className="text-xs text-text-muted px-3 py-1.5 rounded-full bg-bg-elevated hover:bg-bg-card-hover transition-colors cursor-pointer">
      {label}
    </span>
  );
}
