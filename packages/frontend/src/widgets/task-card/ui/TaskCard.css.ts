import { style } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css.ts";

export const card = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "0px 0px 16px",
  gap: 8,
  width: 212,
  height: 339,
  filter: "drop-shadow(0px 1px 2px rgba(16, 24, 40, 0.05))",
  borderRadius: 8,
});

export const cardDisabled = style({});

export const imageWrapper = style({
  position: "relative",
  isolation: "isolate",
  width: 212,
  height: 283,
});

export const imageFrame = style({
  boxSizing: "border-box",
  position: "relative",
  width: 212,
  height: 283,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 8,
  overflow: "hidden",
  border: `1px solid ${themeVars.color.gray["200"]}`,
  background: themeVars.color.gray["200"],
});

export const image = style({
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
  gap: 4,
  width: 110,
  height: 224,
});

export const splitStackImage = style({
  boxSizing: "border-box",
  width: 110,
  height: 110,
  objectFit: "cover",
  display: "block",
  border: `1px solid ${themeVars.color.white}`,
  boxShadow: "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
  borderRadius: 8,
});

export const imageDisabledOverlay = style({
  position: "absolute",
  inset: 0,
  background: "rgba(229, 229, 229, 0.7)",
  pointerEvents: "none",
  zIndex: 1,
});

export const badge = style({
  position: "absolute",
  top: 8,
  right: 8,
  zIndex: 3,
});

export const badgeIcon = style({
  width: 12,
  height: 12,
  flex: "0 0 auto",
});

export const unsupportedOverlay = style({
  position: "absolute",
  left: 0,
  top: "50%",
  transform: "translateY(-50%)",
  width: 212,
  height: 54,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  gap: 8,
  zIndex: 4,
  pointerEvents: "none",
});

export const unsupportedIcon = style({
  width: 16,
  height: 16,
  flex: "0 0 auto",
});

export const unsupportedText = style({
  width: 212,
  lineHeight: "150%",
  textAlign: "center",
  color: themeVars.color.gray["700"],
});

export const infoRow = style({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  padding: "0px 4px",
  gap: 8,
  width: 212,
  height: 32,
});

export const pose = style({
  boxSizing: "border-box",
  width: 32,
  height: 32,
  borderRadius: 1100,
  overflow: "hidden",
  border: `1px solid ${themeVars.color.gray["200"]}`,
  position: "relative",
  background: themeVars.color.gray["200"],
  flex: "0 0 auto",
});

export const poseImage = style({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
});

export const poseOverlay = style({
  position: "absolute",
  inset: 0,
  background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 57.45%, rgba(0, 0, 0, 0.2) 85.11%)",
  pointerEvents: "none",
});

export const textWrapper = style({
  flex: 1,
  minWidth: 0,
});

export const title = style({
  color: themeVars.color.gray["900"],
  width: "100%",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

export const titleDisabled = style({
  color: themeVars.color.gray["400"],
});

export const actionButton = style({});

export const actionIcon = style({
  width: 18,
  height: 18,
});
