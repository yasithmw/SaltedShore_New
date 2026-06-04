import { navLinks } from "@/lib/content";

export default function Nav() {
  return (
    <nav>
      <div className="nav-in">
        <a href="#top" className="logo">
          <img src="/logo.svg" alt="Salted Shore" className="logo-img" />
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href + link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a href="#flavors" className="btn btn-lotus">
          See the Menu
        </a>
      </div>
    </nav>
  );
}
