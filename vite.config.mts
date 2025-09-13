import { defineConfig } from "vite";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(async () => {
  // Dynamically import ESM-only plugins
  const [
    { default: react }, 
    { default: runtimeErrorOverlay }
  ] = await Promise.all([
    import('@vitejs/plugin-react'),
    import('@replit/vite-plugin-runtime-error-modal'),
  ]);

  const plugins = [react(), runtimeErrorOverlay()];

  // Add cartographer plugin in development with Replit
  if (process.env.NODE_ENV !== "production" && process.env.REPL_ID !== undefined) {
    const { cartographer } = await import('@replit/vite-plugin-cartographer');
    plugins.push(cartographer());
  }

  return {
    plugins,
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "client", "src"),
        "@shared": path.resolve(__dirname, "shared"),
        "@assets": path.resolve(__dirname, "attached_assets"),
      },
    },
    root: path.resolve(__dirname, "client"),
    build: {
      outDir: path.resolve(__dirname, "dist/public"),
      emptyOutDir: true,
    },
    server: {
      port: 5000,
      host: "0.0.0.0",
      fs: {
        strict: true,
        deny: ["**/.*"],
      },
    },
  };
});