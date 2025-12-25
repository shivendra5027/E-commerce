import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      {/* LEFT: Logo + Brand */}
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.png"
          alt="TrendLama"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block text-md font-medium tracking-wider">
          TRENDLAMA.
        </p>
      </Link>

      {/* RIGHT: Search + Icons + Auth */}
      <div className="flex items-center gap-6">
        <SearchBar /> {/* Search input */}
        
        {/* Navigation + action icons */}
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>

        <Bell className="w-4 h-4 text-gray-600" /> {/* Notifications icon */}

        <ShoppingCartIcon /> {/* Cart with item count */}

        <Link href="/login">Sign in</Link> {/* Auth link */}
      </div>
    </nav>
  );
};

export default Navbar;
