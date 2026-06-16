import "react";

// The scenes drive animations through CSS custom properties set inline
// (e.g. style={{ '--blink-delay': '0.4s' }}). Allow them on CSSProperties.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
