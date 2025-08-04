import Link from "next/link";
import { auth } from "@/app/_lib/auth";

export default async function Navigation() {
  const session = await auth();

  return (
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/cabins"
            className="hover:text-accent-400 transition-colors"
          >
            Cabins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-accent-400 transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/account"
            className="hover:text-accent-400 transition-colors"
          >
            {session?.user && (
              <img
                src={session.user.image}
                alt={session.user.name}
                className="w-8 h-8 rounded-full inline-block mr-4"
                referrerPolicy="no-referrer"
              />
            )}
            Guest area
          </Link>
        </li>
      </ul>
    </nav>
  );
}
