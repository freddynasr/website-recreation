import { fetchApi } from "@/lib/connections";
import PlaylistSongsList from "@/components/custom/playlists/playlistSongsList";
import type { playlistResponse } from "@/lib/types";
import React from "react";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const Playlist = async ({ params }: Props) => {
  const { id } = await params;
  const res = (await fetchApi(`projects/${id}/songs`, "GET")) as
    | playlistResponse
    | undefined;
  console.log(res);
  return (
    <div className="bg-[#ececec] px-6 py-8">
      <div className="mx-auto mb-6 flex max-w-375 items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-zinc-900">
            {res?.name || "Playlist"}
          </h1>
          <p className="mt-2 text-lg text-zinc-500">
            {res?.items?.length ?? 0} songs
          </p>
        </div>
      </div>

      <PlaylistSongsList playlistId={id} songs={res?.items ?? []} />
    </div>
  );
};

export default Playlist;
