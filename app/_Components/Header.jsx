"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RegisterLink, LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";

export default function Header() {
  const { user } = useKindeBrowserClient();

  const Menu = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Contact Us", path: "/contact" },
  ];

  return (
    <div className="flex items-center justify-between p-3 shadow-sm">
      <Image src="/medical.png" alt="Logo" height={50} width={50} />

      <ul className="md:flex gap-8 hidden">
        {Menu.map((item) => (
          <li key={item.id}>
            <Link
              href={item.path}
              className="hover:text-teal-700 cursor-pointer hover:scale-105 transition-all"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      {!user && (
        <LoginLink>
          <Button>Get Started With Sign in</Button>
        </LoginLink>
      )}

      {user && user.picture && (
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <Image
                src={user.picture || "/default-avatar.png"}
                width={25}
                height={25}
                alt="Profile"
                className="rounded-full"
              />
              <span>{user.given_name}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-60 flex flex-col gap-2">
            <span className="text-sm text-gray-700 px-2">
              Signed in as <b>{user.email}</b>
            </span>

            <Link href="/MyBooking">
              <Button variant="outline" className="w-full">
                My Booking
              </Button>
            </Link>

            <LogoutLink>
              <Button variant="destructive" className="w-full">
                Log Out
              </Button>
            </LogoutLink>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}




