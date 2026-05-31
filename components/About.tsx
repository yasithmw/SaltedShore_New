import { aboutPoints, type AboutPoint } from "@/lib/content";
import ImagePlaceholder from "./ImagePlaceholder";
import Scallop from "./Scallop";

function PointIcon({ icon }: { icon: AboutPoint["icon"] }) {
  switch (icon) {
    case "clock":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.6" />
          <path
            d="M24 14v10l7 4"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "drop":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M24 9c0 8-7 11-7 18a7 7 0 0014 0c0-7-7-10-7-18z"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wave":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M8 30c4 0 4-4 8-4s4 4 8 4 4-4 8-4 4 4 8 4"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="24" cy="16" r="5" stroke="currentColor" strokeWidth="2.6" />
        </svg>
      );
  }
}

export default function About() {
  return (
    <section className="about" id="about">
      <Scallop className="scallop-top" />
      <div className="wrap">
        <div className="about-top">
          <div className="about-photo">
            <ImagePlaceholder
              label="Drop a shop / team photo"
              shape="rounded"
              radius={28}
            />
            <span className="stamp">
              fresh
              <br />
              since
              <br />
              2026
            </span>
          </div>
          <div>
            <span className="eyebrow">Hello, we&apos;re brand new</span>
            <h2>
              No big story.
              <br />
              Just <em>really</em> fresh gelato.
            </h2>
            <p>
              We won&apos;t pretend we&apos;ve been here for generations — we
              literally just opened. Salted Shore exists for one simple reason:
              to share honest, fresh gelato with everyone who wanders down to
              the bay.
            </p>
            <p>
              Every batch is made the same day, in small amounts, with fruit
              from growers nearby. Sell out? Good. We&apos;ll churn more
              tomorrow.
            </p>
            <div className="sign">see you at the shop! ☀</div>
          </div>
        </div>
        <div className="about-points">
          {aboutPoints.map((point) => (
            <div className="apoint" key={point.title}>
              <div className="pic">
                <PointIcon icon={point.icon} />
              </div>
              <h4>{point.title}</h4>
              <p>{point.body}</p>
              <div className="cap">{point.cap}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
