import { shop } from "@/lib/content";
import ImagePlaceholder from "./ImagePlaceholder";

const stripPhotos = [
  { id: "c2-s1", label: "A scoop" },
  { id: "c2-s2", label: "The shop" },
  { id: "c2-s3", label: "The beach" },
  { id: "c2-s4", label: "A cone" },
  { id: "c2-s5", label: "Happy faces" },
];

export default function Visit() {
  return (
    <section className="visit" id="visit">
      <div className="wrap">
        <div className="vtitle">
          <span className="eyebrow">Come say hi</span>
          <h2>
            Your ticket to <em>the bay</em>
          </h2>
        </div>
        <div className="ticket">
          <div className="tk-stub">
            <span className="tk-notch top" />
            <span className="tk-notch bot" />
            <span className="tk-perf" />
            <span className="tk-eyebrow">Admit one · &amp; a friend</span>
            <h3>
              Find us on <em>the bay</em>
            </h3>
            <div className="tk-rows">
              <div className="tk-row">
                <span className="lab">Where</span>
                <span className="val">
                  {shop.where[0]}
                  <br />
                  {shop.where[1]}
                </span>
              </div>
              <div className="tk-row">
                <span className="lab">Hours</span>
                <span className="val">{shop.hours}</span>
              </div>
              <div className="tk-row">
                <span className="lab">Say hi</span>
                <span className="val">{shop.social}</span>
              </div>
            </div>
            <div className="tk-foot">
              <span className="tk-barcode" />
              <a href="#flavors" className="btn btn-lotus">
                Flavors
              </a>
            </div>
          </div>
          <div className="tk-photo">
            <ImagePlaceholder label="Drop a beach / shop photo" shape="rect" />
            <span className="board">now boarding · gelato o&apos;clock</span>
          </div>
        </div>
        <div className="tk-strip">
          {stripPhotos.map((photo) => (
            <div className="ph" key={photo.id}>
              <ImagePlaceholder label={photo.label} shape="rect" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
