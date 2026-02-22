import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import jsconfigPaths from "vite-jsconfig-paths";

import path from "path";
const resolvePath = (str) => path.resolve(__dirname, str);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const API_URL = `${env.VITE_APP_BASE_NAME}`;
  const PORT = 3000;

  return {
    server: {
      open: true,
      port: PORT,
      host: true,
    },
    preview: {
      open: true,
      host: true,
    },
    define: {
      global: "window",
    },
    css: {
      preprocessorOptions: {
        scss: {
          charset: false,
          quietDeps: true,
          silenceDeprecations: ['import'],
        },
      },
      charset: false,
      postcss: {
        plugins: [
          {
            postcssPlugin: "internal:charset-removal",
            AtRule: {
              charset: (atRule) => {
                if (atRule.name === "charset") {
                  atRule.remove();
                }
              },
            },
          },
        ],
      },
    },
    build: {
      chunkSizeWarningLimit: 1600,
      sourcemap: true,
      cssCodeSplit: true,
      rollupOptions: {
        input: {
          main: resolvePath("index.html"),
        },
      },
    },
    base: API_URL,
    plugins: [react(), jsconfigPaths()],
  };
});
