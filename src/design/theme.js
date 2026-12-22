import { webDarkTheme, webLightTheme } from "@fluentui/react-components";

const fontFamilyBase = '"Segoe UI Variable", "Segoe UI", -apple-system, BlinkMacSystemFont, "Noto Sans", "Microsoft YaHei", "PingFang SC", "Hiragino Sans", "Yu Gothic UI", sans-serif';

export const lightTheme = { ...webLightTheme, fontFamilyBase };
export const darkTheme = { ...webDarkTheme, fontFamilyBase };
