import { style } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css";

export const button = style({
  width: 21,
  height: 21,
  flex: "0 0 auto",
  background: "transparent",
  border: "none",
  padding: 0,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 6,
  selectors: {
    "&:focus-visible": {
      outline: `2px solid ${themeVars.color.primary["500"]}`,
      outlineOffset: 2,
    },
  },
});
