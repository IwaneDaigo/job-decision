import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false
};

export const theme = extendTheme({
  config,
  fonts: {
    heading:
      '"Inter", "Noto Sans JP", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    body: '"Inter", "Noto Sans JP", system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
  },
  styles: {
    global: {
      body: {
        bg: "gray.50",
        color: "gray.900"
      }
    }
  },
  components: {
    Card: {
      baseStyle: {
        container: {
          borderRadius: "8px"
        }
      }
    },
    Button: {
      baseStyle: {
        borderRadius: "8px"
      }
    },
    Badge: {
      baseStyle: {
        borderRadius: "6px"
      }
    }
  }
});
