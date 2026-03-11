"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { login } from "@/lib/redux/auth";
import { useAppDispatch } from "@/lib/redux/hooks";

type props = {
  type: "login" | "signup";
  buttonText: string;
  buttonType?: "Outline";
};

const LoginSignupModal = ({ buttonText, buttonType, type }: props) => {
  const [islogin, setIslogin] = React.useState<boolean>(type === "login");
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    Cookies.set("authematic", "c95e90bcda5c440f2c364fe7f3370a43");
    dispatch(login());
    router.refresh();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={buttonType === "Outline" ? "outline" : "default"}>
          {buttonText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {islogin ? " Sign in to your Account" : "Sign up to Thematic"}
          </DialogTitle>
        </DialogHeader>

        <form className="loginform" onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>
          <input type="email" name="email" placeholder="Enter Email address" />

          <div className="switch">
            <label className="">
              {islogin ? "Don't have an account?" : "Already have an account?"}
            </label>
            <button
              type="button"
              className="login-switch-button"
              onClick={() => setIslogin((prev) => !prev)}>
              {islogin ? "Sign up" : "Sign in"}
            </button>
          </div>
          <Button className="w-full">{islogin ? "Sign in" : "Sign up"}</Button>
        </form>

        <div>
          By logging in you agree to our <Link href="">Terms of Use</Link> and
          <Link href="">Privacy Policy</Link> and agree they are a condition of
          using the Thematic service.
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LoginSignupModal;
