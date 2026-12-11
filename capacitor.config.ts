import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.modelmepro.app",
  appName: "Model Me Pro",
  webDir: "dist",
  android: {
    path: "android",
  },
  server: {
    androidScheme: "https",
  },
};

export default config;
