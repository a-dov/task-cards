import { style } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css.ts";

export const page = style({
  minHeight: "100vh",
  padding: 24,
  background: themeVars.color.gray["50"],
  color: themeVars.color.gray["900"],
});

export const header = style({
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 16,
});

export const panel = style({
  background: themeVars.color.white,
  border: `1px solid ${themeVars.color.gray["200"]}`,
  borderRadius: 12,
  padding: 16,
});

export const taskList = style({
  display: "flex",
  flexDirection: "column",
  gap: 12,
  marginTop: 12,
});

export const taskRow = style({
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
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
