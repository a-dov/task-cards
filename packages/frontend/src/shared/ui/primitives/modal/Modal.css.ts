import { style } from "@vanilla-extract/css";
import { shadow, themeVars } from "@/theme.css.ts";

export const overlay = style({
  position: "fixed",
  inset: 0,
  background: "rgba(16, 24, 40, 0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 24,
  zIndex: 50,
});

export const panel = style([
  shadow.xl,
  {
    width: 400,
    height: 652,
    background: themeVars.color.white,
    borderRadius: 12,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
]);
