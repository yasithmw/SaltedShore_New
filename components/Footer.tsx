import { footerStickers } from "@/lib/content";
import Scallop from "./Scallop";

export default function Footer() {
  return (
    <footer>
      <Scallop className="foot-scallop" />
      <div className="wrap">
        <div className="foot-main2">
          <div className="foot-brand2">
            <div className="flogo">Salted Shore</div>
            <div className="ftag">gelato by the sea, made fresh</div>
            <p>
              Small-batch gelato churned every morning on Weligama Bay. Pop in,
              grab a cone, and say hello.
            </p>
          </div>
          <div className="foot-right">
            <div className="foot-stickers">
              {footerStickers.map((sticker, i) => (
                <a key={`${sticker.label}-${i}`} href={sticker.href}>
                  {sticker.label}
                </a>
              ))}
            </div>
            <div className="foot-social">
              <a href="#top" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" />
                </svg>
              </a>
              <a href="#top" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 9V7c0-1 .5-1.5 1.5-1.5H17V2.5h-2.5C12 2.5 11 4 11 6v3H8.5v3H11v9h3v-9h2.2l.3-3H14z" />
                </svg>
              </a>
              <a href="#top" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.8 5-1.3A10 10 0 1012 2zm0 2a8 8 0 11-4.2 14.8l-.4-.2-2.9.8.8-2.8-.2-.4A8 8 0 0112 4zm-2.5 4c-.2 0-.5 0-.7.4-.3.4-.9 1-.9 2.3s.9 2.6 1 2.8c.2.2 1.8 2.9 4.5 3.9 2.2.8 2.7.7 3.2.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.4-.3-.2-1.5-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.6.9-.8 1.1-.1.1-.3.2-.5.1-.3-.2-1.1-.5-2-1.3-.7-.6-1.2-1.4-1.4-1.7-.1-.2 0-.4.1-.5l.4-.5.3-.5c.1-.2 0-.3 0-.5l-.7-1.8c-.2-.4-.4-.4-.6-.4h-.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="foot-bar">
          <span>© 2026 Salted Shore · Weligama, Sri Lanka</span>
          <span className="hand">made fresh, every day ☀</span>
        </div>
      </div>
    </footer>
  );
}
