"use client";

import React from "react";
import Cookies from "js-cookie";
import { Provider } from "react-redux";
import { setAuthenticated } from "@/lib/redux/auth";
import { store } from "@/lib/redux/store";

const AuthHydrator = ({ children }: { children: React.ReactNode }) => {
  React.useEffect(() => {
    const authCookie = Cookies.get("authematic");
    store.dispatch(setAuthenticated(Boolean(authCookie)));
  }, []);

  return <>{children}</>;
};

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <AuthHydrator>{children}</AuthHydrator>
    </Provider>
  );
};

export default Providers;
