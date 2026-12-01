import { converter, parse } from "culori";
import type { Plugin } from "postcss";

const toRgb = converter("rgb");

/** Keep the same colours, but emit syntax understood by Windows 7's Chrome 109. */
export function rgbParts(value: string) {
  const parsed = parse(value);
  if (!parsed) return undefined;
  const rgb = toRgb(parsed);
  const channels = [rgb.r, rgb.g, rgb.b].map((n) => Math.round(Math.max(0, Math.min(1, n)) * 255));
  return { channels: channels.join(", "), alpha: rgb.alpha ?? 1 };
}

export function legacyCssColors(): Plugin {
  return {
    postcssPlugin: "deck-legacy-colours",
    OnceExit(root) {
      // Channel variables preserve theme switching and translucent token utilities.
      root.walkDecls((decl) => {
        if (decl.prop.endsWith("-rgb") || decl.prop.endsWith("-alpha")) return;
        const parts = rgbParts(decl.value);
        const alias = /^var\((--[\w-]+)\)$/.exec(decl.value.trim());
        if (decl.prop.startsWith("--") && (parts || alias?.[1])) {
          decl.cloneBefore({ prop: `${decl.prop}-rgb`, value: parts?.channels ?? `var(${alias?.[1]}-rgb)` });
          decl.cloneBefore({ prop: `${decl.prop}-alpha`, value: parts ? String(parts.alpha) : `var(${alias?.[1]}-alpha)` });
        }
        decl.value = decl.value.replace(/oklch\([^()]+\)/g, (colour) => {
          const result = rgbParts(colour);
          return result ? `rgba(${result.channels}, ${result.alpha})` : colour;
        });
        decl.value = decl.value.replace(
          /color-mix\(in (?:oklab|srgb),\s*var\((--[\w-]+)\)\s*([\d.]+)%,\s*transparent\)/g,
          (_, token: string, percentage: string) => `rgba(var(${token}-rgb), calc(var(${token}-alpha, 1) * ${Number(percentage) / 100}))`,
        );
        // Gradient interpolation hints and currentColor mixing are also newer than Chrome 109.
        decl.value = decl.value.replace(/\s+in oklab\b/g, "").replace(/color-mix\(in oklab,\s*currentcolor\s*[\d.]+%,\s*transparent\)/gi, "currentColor");
      });
    },
  };
}