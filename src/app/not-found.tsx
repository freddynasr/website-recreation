"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";

const NotFound = () => {
  const router = useRouter();

  return (
    <div className="bgNotFound">
      <Card className="notFoundCard">
        <div>
          <span>Error 404</span>
          <span> Lost track</span>
        </div>
        <div>404</div>
        <div>You&apos;re off the beat</div>
        <div>
          That page doesn’t exist (or it got remixed). Try heading back or
          search for what you need.
        </div>

        <div></div>
        <div>
          <Link href="/">
            <Button>Take me home</Button>
          </Link>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
        <div>
          <Link href="/">Search instead</Link>
          <Link href="/">Try AI search</Link>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;
