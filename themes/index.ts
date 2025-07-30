import { extendTheme } from "@chakra-ui/react";
import { colors } from "./colors";
import { textStyles } from "./typography";
import { components } from "./components";

export const theme = extendTheme({
  styles: {
    global: {
      "html, body": {
        background: "Light3",
      },
      body: {
        fontFamily: "var(--font-euclid-circular-b)",
      },
    },
  },

  initialColorMode: "light",
  useSystemColorMode: false,

  colors,
  textStyles,
  components,
});
