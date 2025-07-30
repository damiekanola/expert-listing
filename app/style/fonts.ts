import localFont from "next/font/local";

const neueHaas = localFont({
  src: [
    {
      path: "../../public/fonts/NeueHaasDisplayBlack.woff2",
      weight: "900",
      style: "normal",
    },

    {
      path: "../../public/fonts/NeueHaasDisplayBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/NeueHaasDisplayMediu.woff2",
      weight: "500",
      style: "normal",
    },

    {
      path: "../../public/fonts/NeueHaasDisplayRoman.woff2",
      weight: "400",
      style: "normal",
    },

    {
      path: "../../public/fonts/NeueHaasDisplayLight.woff2",
      weight: "300",
      style: "normal",
    },

    {
      path: "../../public/fonts/NeueHaasDisplayThin.woff2",
      weight: "100",
      style: "normal",
    },

    {
      path: "../../public/fonts/NeueHaasDisplayXThin.woff2",
      weight: "100",
      style: "normal",
    },

    {
      path: "../../public/fonts/NeueHaasDisplayXXThin.ttf",
      weight: "100",
      style: "normal",
    },
  ],
  variable: "--font-neue-haas",
});

const euclidCircularB = localFont({
  src: [
    {
      path: "../../public/fonts/Euclid Circular B Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid Circular B SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid Circular B Medium.woff2",
      weight: "500",
      style: "normal",
    },

    {
      path: "../../public/fonts/Euclid Circular B Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid Circular B Light.woff2",
      weight: "300",
      style: "normal",
    },
  ],
  variable: "--font-euclid-circular-b",
});

export { neueHaas, euclidCircularB };
