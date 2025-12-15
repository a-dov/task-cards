import { style, styleVariants } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css.ts";

export const frame = style({
  boxSizing: "border-box",
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  border: `1px solid ${themeVars.color.gray["200"]}`,
  background: themeVars.color.gray["200"],
});

export const frameSize = styleVariants({
  card: {
    width: 212,
    height: 283,
    borderRadius: 8,
  },
  modal: {
    width: 352,
    height: 528,
    borderRadius: 6,
  },
});

export const fullImage = style({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
});

export const splitStack = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: 0,
});

export const splitStackSize = styleVariants({
  card: {
    gap: 4,
    width: 110,
    height: 224,
  },
  modal: {
    gap: 8,
    width: 200,
    height: 408,
  },
});

export const stackImage = style({
  boxSizing: "border-box",
  objectFit: "cover",
  display: "block",
  border: `1px solid ${themeVars.color.white}`,
  boxShadow: "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
  borderRadius: 8,
});

export const stackImageSize = styleVariants({
  card: {
    width: 110,
    height: 110,
  },
  modal: {
    width: 200,
    height: 200,
  },
});
