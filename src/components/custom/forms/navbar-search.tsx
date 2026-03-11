import { Compass, Search } from "lucide-react";
import Link from "next/link";
import React, { use, useEffect } from "react";
import { useRouter } from "next/navigation";
type props = {
  focus: boolean;
  setFocus: (focus: boolean) => void;
};

const NavbarSearch = ({ focus, setFocus }: props) => {
  const router = useRouter();
  const [search, setSearch] = React.useState<string>("");
  useEffect(() => {
    if (search.trim() === "") {
      return;
    }
    const timeoutId = setTimeout(() => {
      router.push(`/search?q=${search}`);
    }, 500);
    return () => {
      clearTimeout(timeoutId);
    };
  }, [search]);
  return (
    <div className="navbarSearch">
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={focus ? "Start typing..." : "Search"}
        className={focus ? "expand" : ""}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
      />
      {
        <Link href="/not-found">
          <Compass />
        </Link>
      }
    </div>
  );
};

export default NavbarSearch;
