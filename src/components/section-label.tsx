import { TypedText } from "@/components/typed-text";

export function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`mono-label mb-4 ${
        light ? "text-white/60" : "text-body-muted"
      }`}
    >
      {typeof children === "string" ? <TypedText text={children} speed={38} /> : children}
    </p>
  );
}
