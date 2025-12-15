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
  maxWidth: 1200,
  margin: "0 auto",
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

export const button = style({
  border: `1px solid ${themeVars.color.gray["300"]}`,
  borderRadius: 10,
  padding: "8px 12px",
  background: themeVars.color.white,
  cursor: "pointer",
});

export const content = style({
  maxWidth: 1200,
  margin: "0 auto",
  padding: 24,
});

export const taskGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, 212px)",
  gap: 16,
  justifyContent: "start",
});
