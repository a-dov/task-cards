import { style } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css.ts";

export const page = style({
  minHeight: "100vh",
  background: themeVars.color.gray["50"],
});

export const header = style({
  background: themeVars.color.white,
  borderBottom: `1px solid ${themeVars.color.gray["200"]}`,
});

export const headerInner = style({
  padding: "16px 24px",
  alignItems: "center",
  justifyContent: "space-between",
});

export const logo = style({
  height: 22,
  width: "auto",
  display: "block",
});

export const meta = style({
  color: themeVars.color.gray["600"],
});

export const metaRow = style({
  display: "flex",
  alignItems: "center",
  gap: 8,
});

export const retryButton = style({
  appearance: "none",
  WebkitAppearance: "none",
  background: "transparent",
  border: "none",
  padding: 0,
  font: "inherit",
  color: themeVars.color.primary["600"],
  cursor: "pointer",
  textDecoration: "underline",
  selectors: {
    "&:disabled": {
      opacity: 0.6,
      cursor: "not-allowed",
      textDecoration: "none",
    },
    "&:focus-visible": {
      outline: `2px solid ${themeVars.color.primary["400"]}`,
      outlineOffset: 2,
      borderRadius: 4,
    },
  },
});

export const content = style({
  padding: 24,
});

export const taskGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, 212px)",
  gap: 16,
  justifyContent: "start",
});

export const loadMoreSentinel = style({
  height: 1,
});
