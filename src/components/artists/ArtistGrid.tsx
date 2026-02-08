"use client";

import { Artist } from "@/types/artist";
import { useLocalCalls } from "@/hooks/useLocalCalls";
import ArtistCard from "./ArtistCard";

interface ArtistGridProps {
  artists: Artist[];
}

export default function ArtistGrid({ artists }: ArtistGridProps) {
  const { hasCalled, isLoaded } = useLocalCalls();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {artists.map((artist) => (
        <ArtistCard
          key={artist.id}
          artist={artist}
          hasCalled={isLoaded ? hasCalled(artist.id) : false}
        />
      ))}
    </div>
  );
}
