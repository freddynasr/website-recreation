import React from "react";
import { Play } from "lucide-react";
import type { playlistSong } from "@/lib/types";

type BottomPlayBarProps = {
  song: playlistSong | null;
};

const BottomPlayBar = ({ song }: BottomPlayBarProps) => {
  if (!song) {
    return null;
  }

  return (
    <div className="sticky bottom-0 z-10 mt-6 rounded-3xl border border-zinc-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </button>

        <div className="min-w-0">
          <p className="truncate text-lg font-semibold text-zinc-900">
            {song.name}
          </p>
          <p className="truncate text-sm text-zinc-500">{song.artist_name}</p>
        </div>

        <div className="ml-auto text-sm text-zinc-500">{song.duration}</div>
      </div>
    </div>
  );
};

export default BottomPlayBar;
