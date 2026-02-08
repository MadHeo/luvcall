export type ArtistStatus = "calling" | "confirmed" | "completed";

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  spotify?: string;
  soundcloud?: string;
}

export interface Artist {
  id: string;
  name: string;
  nameKo: string;
  genre: string;
  genreTags: string[];
  description: string;
  longDescription: string;
  imageUrl: string;
  callCount: number;
  goalCount: number;
  status: ArtistStatus;
  venue: string;
  targetDate: string;
  socialLinks: SocialLinks;
}

export interface UserCallData {
  [artistId: string]: boolean;
}
