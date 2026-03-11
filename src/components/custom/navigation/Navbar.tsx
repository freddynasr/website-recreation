"use client";
import React, { useEffect, useState } from "react";
import Logo from "../svg/logo";
import NavbarSearch from "../forms/navbar-search";
import SideBar from "./SideBar";
import { LoggedInNavRoutes, NavRoutes } from "@/lib/constants";
import Link from "next/link";
import SubscriptionModal from "../modals/subscriptionModal";
import LoginSignupModal from "../modals/loginSignupModal";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/redux/auth";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";
import { Bell, Sparkles } from "lucide-react";
import UserAccountMenu from "./UserAccountMenu";
import { fetchApi } from "@/lib/connections";

const Navbar = () => {
  const [focus, setFocus] = useState<boolean>(false);
  const [accountName, setAccountName] = useState<string>("Freddy");
  const [accountImage, setAccountImage] = useState<string>("");
  const [accountBannerImage, setAccountBannerImage] = useState<string>("");
  const [points, setPoints] = useState<number>(100);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  useEffect(() => {
    const getAccount = async () => {
      if (!isAuthenticated) {
        return;
      }

      try {
        const response = await fetchApi("account", "GET");

        const owner = response.teams?.[0]?.owner;

        setAccountName(
          response.profile_name || owner?.profile_name || "Freddy",
        );
        setAccountImage(
          response.profile_image_url || owner?.profile_image_url || "",
        );
        setAccountBannerImage(
          response.banner_image_url || owner?.banner_image_url || "",
        );
        setPoints(response.points ?? owner?.points ?? 100);
      } catch {
        // Keep fallback account values when API is unavailable.
      }
    };

    getAccount();
  }, [isAuthenticated]);

  const handleLogout = () => {
    Cookies.remove("authematic");
    dispatch(logout());
    router.refresh();
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <Link href="/">
          <Logo />
        </Link>
        <SubscriptionModal />
        <NavbarSearch focus={focus} setFocus={setFocus} />
        <SideBar />
      </div>
      <div className="navbar-right">
        <div className="buttons">
          {isAuthenticated ? (
            <div className="loggedInRoutes">
              {LoggedInNavRoutes.map((route) => (
                <Link href={route.path || "#"} key={route.title}>
                  {route.title}
                </Link>
              ))}
              <button type="button" className="pointsBadge">
                <Sparkles className="h-4 w-4" />
                <span>{points} Points</span>
              </button>
            </div>
          ) : (
            <>
              {NavRoutes.map((route) => (
                <Link href={route.path} key={route.title}>
                  {route.title}
                </Link>
              ))}
              <LoginSignupModal
                buttonText="Login"
                buttonType="Outline"
                type="login"
              />
            </>
          )}
        </div>
        {!isAuthenticated ? (
          <LoginSignupModal buttonText="Join Free " type="signup" />
        ) : (
          <>
            <button
              type="button"
              className="notificationBtn"
              aria-label="Notifications">
              <Bell size={24} />
            </button>
            <UserAccountMenu
              displayName={accountName}
              avatarUrl={accountImage}
              bannerUrl={accountBannerImage}
              onSignOut={handleLogout}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
