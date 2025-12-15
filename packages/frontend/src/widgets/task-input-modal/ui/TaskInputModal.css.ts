import { style } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css.ts";

export const content = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "24px 24px 0px",
  gap: 20,
});

export const actions = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: "32px 24px 24px",
});

export const primaryButton = style({
  boxSizing: "border-box",
  width: 352,
  height: 44,
  appearance: "none",
  WebkitAppearance: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "10px 18px",
  background: themeVars.color.gray["900"],
  border: `1px solid ${themeVars.color.gray["900"]}`,
  boxShadow: "0px 1px 2px rgba(16, 24, 40, 0.05)",
  borderRadius: 8,
  color: themeVars.color.white,
  fontSize: 16,
  lineHeight: "24px",
  fontWeight: 600,
  cursor: "pointer",
  selectors: {
    "&:focus-visible": {
      outline: `2px solid ${themeVars.color.primary["400"]}`,
      outlineOffset: 2,
    },
  },
});
