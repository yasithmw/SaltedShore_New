import ImagePlaceholder from "./ImagePlaceholder";
import Scallop from "./Scallop";

export default function Hero() {
  return (
    <header className="hero">
      <div className="sun" />
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="pill">
              <span className="dot" />
              Open daily on Weligama Bay
            </span>
            <h1>
              Gelato by
              <br />
              the sea,
              <br />
              <em>made fresh!</em>
            </h1>
            <p className="lede">
              Small-batch scoops churned this morning, a few steps from the
              surf. Real island fruit, big friendly flavours, zero fuss.
            </p>
            <div className="hero-cta">
              <a href="#flavors" className="btn btn-lotus">
                See the Menu
              </a>
              <a href="#visit" className="btn btn-white">
                Find the shop
              </a>
            </div>
          </div>
          <div className="hero-photo">
            <span className="disc" />
            <span className="sticker s1">
              fresh
              <br />
              today!
            </span>
            <span className="sticker s2">
              Rs 650
              <br />a scoop
            </span>
            <ImagePlaceholder
              label="Drop a cone photo"
              shape="rounded"
              radius={220}
            />
          </div>
        </div>
      </div>
      <Scallop className="scallop" />
    </header>
  );
}
