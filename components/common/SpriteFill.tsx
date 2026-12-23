type SpriteFillProps = {
  src: string;
  sheetW: number;
  sheetH: number;
  x: number;
  y: number;
  w: number;
  h: number;
  className?: string;
  fill?: boolean;
};

export function SpriteFill({ src, sheetW, sheetH, x, y, w, h, className = '', fill = false }: SpriteFillProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute ${fill ? 'inset-0' : ''} ${className}`}
      style={{
        backgroundImage: `url(${src})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: `${(sheetW / w) * 100}% ${(sheetH / h) * 100}%`,
        backgroundPosition: `${(x / (sheetW - w)) * 100}% ${(y / (sheetH - h)) * 100}%`,
      }}
    />
  );
}