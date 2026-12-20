import type { CSSProperties, ReactNode } from "react";

/**
 * Scales a board drawn at a fixed design size to the width of its container. The boards use
 * var(--u), one design pixel, for every length; `top` and `height` crop a band out of the board.
 */
export function Board({
  width,
  height,
  top = 0,
  className,
  label,
  children,
}: {
  width: number;
  height: number;
  top?: number;
  className?: string;
  /** When given, the board is a picture with this description; its text is hidden from screen readers. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <div className={`kb-frame ${className ?? ""}`} role={label ? "img" : undefined} aria-label={label}>
      <div className="kb" style={{ "--kb-w": width, aspectRatio: `${width} / ${height}` } as CSSProperties} aria-hidden={label ? true : undefined}>
        {top ? <div style={{ marginTop: `calc(${-top} * var(--u))` }}>{children}</div> : children}
      </div>
    </div>
  );
}
