// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: false,

  //tauri: the desktop window loads this dev server (tauri.conf.json → build.devUrl)
  //TAURI_DEV_HOST is set by `tauri android|ios dev` so a device can reach it
  devServer: {
    host: process.env.TAURI_DEV_HOST || "localhost",
    port: 3000,
  },

  //tauri: keep Rust errors visible, fail if the port is taken, expose TAURI_* env vars
  vite: {
    clearScreen: false,
    envPrefix: ["VITE_", "TAURI_"],
    server: {
      strictPort: true,
      watch: { ignored: ["**/src-tauri/**"] },
    },
    //pre-bundle deps at dev start. If Vite finds them on first page load it reloads the page,
    //and the Tauri webview (WebKit) fails with "Importing a module script failed".
    //When the dev log shows "Vite discovered new dependencies at runtime", add them here.
    optimizeDeps: {
      include: [
        "pinia-plugin-persistedstate",
        "@tauri-apps/api/core",
        "zod",
        //dayjs-nuxt (CJS): keep in sync with dayjs.locales / dayjs.plugins below
        "dayjs",
        "dayjs/locale/en",
        "dayjs/locale/lo",
        "dayjs/plugin/updateLocale",
        "dayjs/plugin/relativeTime",
        "dayjs/plugin/utc",
        "dayjs/plugin/timezone",
      ],
    },
  },

  //don't scan the Rust project or its target/ folder
  ignore: ["**/src-tauri/**"],

  //config that pure html css js generate
  //not server side mode
  nitro: {
    preset: "static",
  },

  runtimeConfig: {
    public: {
      BUILD_DATE: process.env.BUILD_DATE,
      APP_ENV: import.meta.env.VITE_APP_ENV ?? "local",
    },
  },

  app: {
    head: {
      title: "mytauri-app",
    },
  },

  //components
  components: [
    {
      path: "@/components",
      pathPrefix: false,
    },
    {
      path: "@/components/global",
      pathPrefix: false,
      prefix: "global",
    },
  ],

  //css
  css: ["~/assets/css/main.css"],

  //modules
  modules: ["@nuxt/ui", "dayjs-nuxt", "@pinia/nuxt", "@vueuse/nuxt/module"],

  //light mode only: turns off Nuxt UI's color mode (no dark theme)
  ui: {
    colorMode: false,
  },

  //static SPA: bundle the icons used in source (@iconify-json/lucide), never call the Iconify API
  icon: {
    clientBundle: {
      scan: true,
    },
    fallbackToApi: false,
  },

  dayjs: {
    locales: ["en", "lo"], //lo = Lao: useDayjs()().locale("lo")
    plugins: ["relativeTime", "utc", "timezone"],
    defaultLocale: "en",
    defaultTimezone: "Asia/Vientiane",
  },

  pinia: {
    storesDirs: ["stores/**"],
  },

  //import directory need to include nuxt project
  imports: {
    dirs: ["stores"],
  },
});
