import Link from "next/link";
import { Artist } from "@/types/artist";
import { STATUS_LABELS } from "@/lib/constants";
import Badge from "@/components/ui/Badge";
import ProgressBar from "./ProgressBar";
import CallCounter from "./CallCounter";

interface ArtistCardProps {
  artist: Artist;
  hasCalled: boolean;
}

export default function ArtistCard({ artist, hasCalled }: ArtistCardProps) {
  const totalCalls = artist.callCount + (hasCalled ? 1 : 0);
  const isConfirmed = artist.status === "confirmed" || totalCalls >= artist.goalCount;
  const isAlmostThere = totalCalls >= artist.goalCount - 5 && totalCalls < artist.goalCount;

  return (
    <Link href={`/artists/${artist.id}`} className="group block">
      <div
        className={`bg-bg-card rounded-2xl overflow-hidden transition-all duration-300 hover:bg-bg-card-hover hover:scale-[1.02] hover:shadow-lg ${
          isAlmostThere
            ? "ring-1 ring-luv-pink/30 hover:shadow-luv-pink/10"
            : isConfirmed
              ? "ring-1 ring-status-confirmed/30 hover:shadow-status-confirmed/10"
              : "hover:shadow-luv-pink/5"
        }`}
      >
        {/* Image Area */}
        <div className="relative aspect-[4/3] bg-bg-elevated overflow-hidden">
          <div
            className={`w-full h-full flex items-center justify-center transition-all duration-500 ${
              isConfirmed ? "" : "grayscale-[30%] group-hover:grayscale-0"
            }`}
          >
            {artist.imageUrl ? (
              <img
                src={artist.imageUrl}
                alt={artist.nameKo}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-bg-elevated to-bg-card flex items-center justify-center">
                <span className="text-4xl font-bold text-text-muted/30">
                  {artist.nameKo[0]}
                </span>
              </div>
            )}
          </div>
          {/* Status Badge */}
          <div className="absolute top-3 right-3">
            <Badge
              text={STATUS_LABELS[artist.status]}
              variant={
                isConfirmed
                  ? "green"
                  : artist.status === "completed"
                    ? "gray"
                    : "pink"
              }
            />
          </div>
        </div>

        {/* Info Area */}
        <div className="p-5">
          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {artist.genreTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] text-text-muted px-2 py-0.5 rounded-full bg-bg-elevated"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Name */}
          <h3 className="text-lg font-bold text-text-primary group-hover:text-white transition-colors">
            {artist.nameKo}
          </h3>
          <p className="text-xs text-text-muted mt-0.5">{artist.name}</p>

          {/* Description */}
          <p className="text-sm text-text-secondary mt-2 line-clamp-2">
            {artist.description}
          </p>

          {/* Progress */}
          <div className="mt-4">
            <ProgressBar current={totalCalls} goal={artist.goalCount} />
            <CallCounter current={totalCalls} goal={artist.goalCount} />
          </div>
        </div>
      </div>
    </Link>
  );
}
