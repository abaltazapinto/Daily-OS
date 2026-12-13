import { darkTheme, lightTheme, type Theme } from "myapps-ui";

import { useColorScheme } from "@/hooks/use-color-scheme";

/**
 * Pilot adapter: selects the myapps-ui Theme matching Daily OS's current
 * color scheme, using the same rule as `useTheme` (anything other than
 * "dark" resolves to light). Daily OS keeps owning theme selection.
 */
export function useMyAppsUiTheme(): Theme {
  return useColorScheme() === "dark" ? darkTheme : lightTheme;
}
