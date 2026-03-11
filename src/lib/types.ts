export type route = {
  title: string;
  path: string;
};

export type accountMenuRoute = {
  title: string;
  path: string;
  section: "primary" | "secondary";
};

export type subscriptionPlan = {
  name: "Free" | "Premium" | "Pro";
  monthlyPrice: number;
  annualPrice: number;
  ctaLabel: string;
  isPopular?: boolean;
  isCurrentPlan?: boolean;
  features: string[];
};

export type playlistSong = {
  id: number;
  name: string;
  duration: string;
  duration_in_seconds: number;
  access_tier: string;
  artist_name: string;
  album_art_url: string;
  album_art_thumbnail_url: string;
  downloadable: boolean;
  downloaded: boolean;
  has_wav_song_file: boolean;
  project_song?: {
    id: number;
    song_order: number;
    created_at: string;
  };
};

export type playlistResponse = {
  id?: number;
  name?: string;
  items: playlistSong[];
};
