"use client";

import React from "react";
import {
  CircleMinus,
  Download,
  GripVertical,
  Play,
  Radio,
  Share2,
} from "lucide-react";
import type { playlistSong } from "@/lib/types";

type PlaylistSongRowProps = {
  song: playlistSong;
  isEditing: boolean;
  isActive: boolean;
  onSelect: (songId: number) => void;
};

const formatAddedDate = (dateString?: string) => {
  if (!dateString) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
};

const PlaylistSongRow = ({
  song,
  isEditing,
  isActive,
  onSelect,
}: PlaylistSongRowProps) => {
  const showPremiumBadge = song.access_tier !== "free" || !song.downloadable;

  return (
    <div
      className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-4 py-3 transition ${
        isActive ? "bg-white shadow-sm" : "bg-transparent"
      }`}>
      <div className="flex items-center gap-4">
        {isEditing ? (
          <div className="cursor-grab text-zinc-400 active:cursor-grabbing">
            <GripVertical className="h-5 w-5" />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onSelect(song.id)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </button>
        )}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={song.album_art_thumbnail_url || song.album_art_url}
          alt={song.album_art_url ? `${song.name} cover` : song.name}
          className="h-16 w-16 rounded-xl object-cover"
        />

        <div className="min-w-0">
          <p className="truncate text-2xl font-semibold text-zinc-900">
            {song.name}
          </p>
          <p className="truncate text-lg text-zinc-500">{song.artist_name}</p>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-6 text-zinc-400">
        <span className="text-lg text-zinc-400">{song.duration}</span>
        <Radio className="h-5 w-5" />
        <Share2 className="h-5 w-5" />
        <CircleMinus className="h-5 w-5" />

        {showPremiumBadge ? (
          <span className="inline-flex min-w-36 items-center justify-center rounded-full bg-primary px-6 py-3 text-xl font-medium text-white">
            Premium
          </span>
        ) : (
          <button type="button" className="text-zinc-400">
            <Download className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="w-28 text-right text-lg text-zinc-400">
        {formatAddedDate(song.project_song?.created_at)}
      </div>
    </div>
  );
};

export default PlaylistSongRow;
