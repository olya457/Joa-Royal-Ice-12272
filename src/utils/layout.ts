export function getLayout(width: number, height: number, fontScale = 1) {
  const wide = width >= 560 && fontScale < 1.5;
  const compact = width < 380 || height < 700;
  return {
    wide,
    compact,
    short: height < 500,
    columns: wide ? 2 : 1,
    gutter: compact ? 14 : wide && width >= 900 ? 28 : 20,
    maxWidth: wide ? 1120 : 620,
    railWidth: width > height || (wide && width >= 760) ? 80 : 0,
  };
}
