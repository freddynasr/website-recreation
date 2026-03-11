"use client";

import React from "react";
import Link from "next/link";
import {
  Download,
  LogOut,
  Music2,
  Play,
  Settings,
  Sparkles,
  SquareArrowOutUpRight,
  UserPlus,
} from "lucide-react";
import { AccountMenuRoutes } from "@/lib/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type UserAccountMenuProps = {
  displayName: string;
  avatarUrl?: string;
  bannerUrl?: string;
  onSignOut: () => void;
};

const itemIconByTitle: Record<string, React.ReactNode> = {
  "Licenses & Downloads": <Download size={20} />,
  "My Playlists": <Music2 size={20} />,
  Trackfluencer: <Play size={20} />,
  Points: <Sparkles size={20} />,
  "View Profile": <SquareArrowOutUpRight size={20} />,
  "Add Channel": <UserPlus size={20} />,
  Settings: <Settings size={20} />,
  "Sign out": <LogOut size={20} />,
};

const UserAccountMenu = ({
  displayName,
  avatarUrl,
  bannerUrl,
  onSignOut,
}: UserAccountMenuProps) => {
  const firstLetter = displayName.charAt(0).toUpperCase() || "U";
  const primaryItems = AccountMenuRoutes.filter(
    (item) => item.section === "primary",
  );
  const secondaryItems = AccountMenuRoutes.filter(
    (item) => item.section === "secondary",
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="accountAvatarTrigger"
          aria-label="Open account menu">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={displayName}
              className="accountAvatarImage"
            />
          ) : (
            <span className="accountAvatarFallback">{firstLetter}</span>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="accountMenuContent">
        <DropdownMenuLabel className="accountMenuHeader">
          <div className="accountMenuCover">
            <div className="accountMenuIdentity">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="accountAvatarSmallImage"
                />
              ) : (
                <div className="accountAvatarSmall">{firstLetter}</div>
              )}
              <p>{displayName}</p>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="accountMenuSeparator" />

        {primaryItems.map((item) => (
          <DropdownMenuItem
            asChild
            key={item.title}
            className="accountMenuItem">
            <Link href={item.path || "#"}>
              {itemIconByTitle[item.title]}
              <span>{item.title}</span>
            </Link>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator className="accountMenuSeparator" />

        {secondaryItems.map((item) => {
          if (item.title === "Sign out") {
            return (
              <DropdownMenuItem
                key={item.title}
                className="accountMenuItem"
                onClick={onSignOut}>
                {itemIconByTitle[item.title]}
                <span>{item.title}</span>
              </DropdownMenuItem>
            );
          }

          return (
            <DropdownMenuItem
              asChild
              key={item.title}
              className="accountMenuItem">
              <Link href={item.path || "#"}>
                {itemIconByTitle[item.title]}
                <span>{item.title}</span>
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserAccountMenu;
