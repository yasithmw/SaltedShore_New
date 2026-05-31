import { navLinks } from "@/lib/content";

export default function Nav() {
  return (
    <nav>
      <div className="nav-in">
        <a href="#top" className="logo">
          <svg viewBox="0 0 34 34" fill="none">
            <circle cx="17" cy="17" r="16" fill="#FBE4B0" />
            <path
              d="M4 22c3 0 3-3 6.5-3s3.5 3 6.5 3 3-3 6.5-3 3.5 3 6.5 3"
              stroke="#AD1457"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M5 27c3 0 3-2.4 6-2.4S14 27 17 27s3-2.4 6-2.4S26 27 29 27"
              stroke="#77C5D5"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          Salted Shore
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
