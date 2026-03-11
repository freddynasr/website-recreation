import React from "react";

type Props = {
  searchParams: Promise<{
    q?: string;
  }>;
};

const Page = async ({ searchParams }: Props) => {
  const { q } = await searchParams;
  return <div>{q ?? ""}</div>;
};

export default Page;
