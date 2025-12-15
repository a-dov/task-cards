import { style } from "@vanilla-extract/css";
import { themeVars } from "@/theme.css.ts";

export const card = style({
  boxSizing: "border-box",
  background: themeVars.color.white,
  border: `1px solid ${themeVars.color.gray["300"]}`,
  boxShadow: "0px 1px 2px rgba(16, 24, 40, 0.05)",
  borderRadius: 8,
  padding: "8px 8px 16px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
  width: 228,
  height: 339,
});

export const wrapper = style({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: 0,
  gap: 8,
  isolation: "isolate",
  width: 212,
  height: 315,
});

export const image = style({
  position: "relative",
  width: 212,
  height: 283,
  borderRadius: 4,
  overflow: "hidden",
  background: themeVars.color.gray["100"],
});

export const imageImg = style({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
});

export const cardDisabled = style({
  borderColor: themeVars.color.gray["100"],
});

export const imageDisabledOverlay = style({
  position: "absolute",
  inset: 0,
  background: "rgba(229, 229, 229, 0.7)",
  pointerEvents: "none",
  zIndex: 1,
});

export const imageOverlay = style({
  position: "absolute",
  inset: 0,
  background: "linear-gradient(360deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.16) 100%)",
  pointerEvents: "none",
  zIndex: 2,
});

export const textRow = style({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  padding: "0px 4px",
  gap: 8,
  width: 212,
  minHeight: 24,
  alignSelf: "stretch",
});

export const textWrapper = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  padding: 0,
  gap: 6,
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
  left: "50%",
  top: "50%",
  transform: "translate(-50%, -50%) translateY(-16.5px)",
  width: 150,
  height: 74,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  gap: 4,
  zIndex: 4,
  pointerEvents: "none",
});

export const unsupportedIcon = style({
  width: 16,
  height: 16,
  flex: "0 0 auto",
});

export const unsupportedText = style({
  width: 150,
  textAlign: "center",
  color: themeVars.color.gray["700"],
});

export const actionButton = style({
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
});

export const actionIcon = style({
  width: 18,
  height: 18,
});
