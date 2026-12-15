import { useEffect } from "react";
import { Platform } from "react-native";

/**
 * Paints the web page itself in the app background. iOS tints the area under the
 * status bar with the page color, so an unpainted page shows up there as a white glow.
 */
export function useDocumentBackground(background: string, isDark: boolean) {
  useEffect(() => {
    if (Platform.OS !== "web") return;

    document.documentElement.style.backgroundColor = background;
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    document.body.style.backgroundColor = background;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
  }, [background, isDark]);
}
