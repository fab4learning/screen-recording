"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ICONS } from "@/constants";
import { authClient } from "@/lib/auth-client";

export const Navbar = () => {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="navbar">
      <nav>
        <Link href={"/"}>
          <Image src={ICONS.logo} alt="Logo" width={32} height={32} />
          <h1>SnapCast</h1>
        </Link>
        {user && (
          <figure>
            <button onClick={() => router.push(`/profile/${user.id}`)}>
              <Image
                src={user.image || ""}
                alt="User"
                width={36}
                height={36}
                className="aspect-square rounded-full"
              />
            </button>
            <button className="cursor-pointer">
              <Image
                src={ICONS.logout}
                alt="logout"
                width={24}
                height={24}
                className="rotate-180"
              />
            </button>
          </figure>
        )}
      </nav>
    </header>
  );
};
