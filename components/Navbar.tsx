import Link from "next/link";
import NavLinks from "./NavLinks";
import MobileNavToggle from "./MobileNavToggle";

const Navbar = () => {
  return (
    <nav className="relative bg-surface/70 backdrop-blur-xl border-b border-border px-6">
      <div className="flex items-center justify-between h-16">
        <Link href="/" className="font-heading font-bold text-lg text-primary">
          CalcKa₹o SaveKa₹o
        </Link>

        <div className="hidden md:flex">
          <NavLinks />
        </div>
        <MobileNavToggle />
      </div>
    </nav>
  );
};

export default Navbar;
