import { flavors } from "@/lib/content";
import ImagePlaceholder from "./ImagePlaceholder";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export default function Flavors() {
  return (
    <section className="flavors" id="flavors">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Scoops of the week</span>
          <h2>
            Today&apos;s <em>three</em> favourites
          </h2>
          <p>
            A short, happy list that changes with the tides — whatever fruit is
            ripest on the island goes straight into the churn.
          </p>
        </div>
        <div className="flavor-grid">
          {flavors.map((flavor) => (
            <div className="flavor" key={flavor.id}>
              <span className="badge">{flavor.badge}</span>
              <div className="tub">
                <ImagePlaceholder label={flavor.placeholder} shape="circle" />
              </div>
              <h3>{flavor.name}</h3>
              <div className="tags">
                {flavor.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className="desc">{flavor.desc}</p>
              <div className="cardfoot">
                <div className="price">
                  {flavor.price}
                  <small>per scoop</small>
                </div>
                <a href="#visit" className="more">
                  Learn more <Arrow />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="flavors-cta">
          <span className="hint">there&apos;s plenty more where that came from</span>
          <a href="#visit" className="btn btn-lotus">
            Find More Breeze
          </a>
        </div>
      </div>
    </section>
  );
}
