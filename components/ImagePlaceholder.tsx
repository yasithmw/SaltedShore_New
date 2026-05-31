/**
 * Stand-in for the concept's <image-slot> web component.
 *
 * Renders a styled, labelled placeholder block. When real photos are
 * ready, give this component a `src` and render a next/image here —
 * every call site already passes a label, so it's a one-file change.
 */
type Shape = "circle" | "rounded" | "rect";

type ImagePlaceholderProps = {
  label: string;
  shape?: Shape;
  /** corner radius in px, used when shape="rounded" */
  radius?: number;
  className?: string;
};

export default function ImagePlaceholder({
  label,
  shape = "rounded",
  radius = 18,
  className,
}: ImagePlaceholderProps) {
  const style =
    shape === "rounded" ? { borderRadius: `${radius}px` } : undefined;

  return (
    <div
      className={`img-slot${className ? ` ${className}` : ""}`}
      data-shape={shape}
      style={style}
      role="img"
      aria-label={label}
    >
      {label}
    </div>
  );
}
