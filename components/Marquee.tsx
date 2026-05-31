import { marqueeItems } from "@/lib/content";

export default function Marquee() {
  // Duplicated track so the -50% scroll animation loops seamlessly.
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marquee">
      <div className="mtrack">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
