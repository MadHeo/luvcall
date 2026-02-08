import { artists } from "@/data/artists";
import { notFound } from "next/navigation";
import ArtistDetail from "./ArtistDetail";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return artists.map((artist) => ({ id: artist.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const artist = artists.find((a) => a.id === id);
  if (!artist) return { title: "Not Found - LuvCall" };
  return {
    title: `${artist.nameKo} - LuvCall`,
    description: artist.description,
  };
}

export default async function ArtistPage({ params }: PageProps) {
  const { id } = await params;
  const artist = artists.find((a) => a.id === id);
  if (!artist) notFound();

  return <ArtistDetail artist={artist} />;
}
