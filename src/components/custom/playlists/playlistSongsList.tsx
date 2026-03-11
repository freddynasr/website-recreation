"use client";

import React from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable } from "@dnd-kit/react/sortable";
import { ChevronDown, Pencil, Search } from "lucide-react";
import type { playlistSong } from "@/lib/types";
import Dropzone from "@/components/custom/dnd/dropzone";
import DragableCard from "@/components/custom/dnd/dragable-card";
import PlaylistSongRow from "@/components/custom/playlists/playlistSongRow";
import BottomPlayBar from "@/components/custom/playlists/bottomPlayBar";

type PlaylistSongsListProps = {
  playlistId: string;
  songs: playlistSong[];
};

const buildInitialSongs = (songs: playlistSong[], storageKey: string) => {
  if (typeof window === "undefined") {
    return songs;
  }

  const rawValue = window.localStorage.getItem(storageKey);
  if (!rawValue) {
    return songs;
  }

  try {
    const storedIds = JSON.parse(rawValue);
    if (!Array.isArray(storedIds)) {
      return songs;
    }

    const songMap = new Map(songs.map((song) => [song.id, song]));
    const orderedSongs = storedIds
      .map((songId) => songMap.get(songId))
      .filter((song): song is playlistSong => Boolean(song));
    const remainingSongs = songs.filter((song) => !storedIds.includes(song.id));

    return [...orderedSongs, ...remainingSongs];
  } catch {
    return songs;
  }
};

const PlaylistSongsList = ({ playlistId, songs }: PlaylistSongsListProps) => {
  const storageKey = `playlist-order-${playlistId}`;
  const [orderedSongs, setOrderedSongs] = React.useState<playlistSong[]>(() =>
    buildInitialSongs(songs, storageKey),
  );
  const [searchTerm, setSearchTerm] = React.useState("");
  const [isEditing, setIsEditing] = React.useState(false);
  const [activeSongId, setActiveSongId] = React.useState<number | null>(
    buildInitialSongs(songs, storageKey)[0]?.id ?? null,
  );

  React.useEffect(() => {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify(orderedSongs.map((song) => song.id)),
    );
  }, [orderedSongs, storageKey]);

  React.useEffect(() => {
    setActiveSongId((currentSongId) => {
      if (
        currentSongId &&
        orderedSongs.some((song) => song.id === currentSongId)
      ) {
        return currentSongId;
      }

      return orderedSongs[0]?.id ?? null;
    });
  }, [orderedSongs]);

  const filteredSongs = React.useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    if (!normalizedSearch) {
      return orderedSongs;
    }

    return orderedSongs.filter((song) => {
      return (
        song.name.toLowerCase().includes(normalizedSearch) ||
        song.artist_name.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [orderedSongs, searchTerm]);

  const activeSong = React.useMemo(() => {
    return orderedSongs.find((song) => song.id === activeSongId) ?? null;
  }, [activeSongId, orderedSongs]);

  const renderSongRows = (rows: playlistSong[]) => {
    return rows.map((song, index) => {
      const row = (
        <PlaylistSongRow
          song={song}
          isEditing={isEditing && searchTerm.trim() === ""}
          isActive={activeSongId === song.id}
          onSelect={setActiveSongId}
        />
      );

      if (isEditing && searchTerm.trim() === "") {
        return (
          <DragableCard key={song.id} id={String(song.id)} index={index}>
            {row}
          </DragableCard>
        );
      }

      return <div key={song.id}>{row}</div>;
    });
  };

  return (
    <section className="mx-auto max-w-375 px-6 pb-10">
      <div className="rounded-[2rem] bg-[#f4f4f4] p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex w-full max-w-sm items-center rounded-full border border-zinc-200 bg-white px-4 py-3 text-zinc-400">
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              type="text"
              placeholder="Search"
              className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
            />
            <Search className="h-5 w-5" />
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
              <span>Sort by Custom</span>
              <ChevronDown className="h-5 w-5 text-zinc-400" />
            </button>

            <button
              type="button"
              onClick={() => setIsEditing((current) => !current)}
              className={`flex h-12 w-12 items-center justify-center rounded-full ${
                isEditing
                  ? "bg-primary text-white"
                  : "bg-zinc-200 text-zinc-900"
              }`}
              aria-pressed={isEditing}>
              <Pencil className="h-5 w-5" />
            </button>
          </div>
        </div>

        {isEditing && searchTerm.trim() !== "" ? (
          <p className="mb-4 text-sm text-zinc-500">
            Clear search to rearrange songs.
          </p>
        ) : null}

        {isEditing && searchTerm.trim() === "" ? (
          <DragDropProvider
            onDragEnd={(event) => {
              const { source } = event.operation;

              if (isSortable(source)) {
                const { initialIndex, index } = source;
                if (initialIndex !== index) {
                  setOrderedSongs((currentSongs) => {
                    const nextSongs = [...currentSongs];
                    const [movedSong] = nextSongs.splice(initialIndex, 1);
                    if (!movedSong) {
                      return currentSongs;
                    }
                    nextSongs.splice(index, 0, movedSong);
                    return nextSongs;
                  });
                }
              }
            }}>
            <Dropzone
              id={`playlist-${playlistId}`}
              className="min-h-0 space-y-2">
              {renderSongRows(orderedSongs)}
            </Dropzone>
          </DragDropProvider>
        ) : (
          <div className="space-y-2">{renderSongRows(filteredSongs)}</div>
        )}
      </div>

      <BottomPlayBar song={activeSong} />
    </section>
  );
};

export default PlaylistSongsList;
