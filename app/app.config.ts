export default defineAppConfig({
  appName: "mytauri-app",
  appVersion: "0.1.0",

  // theme colors, any Tailwind palette name. Use them as color="primary", text-primary, bg-error...
  ui: {
    colors: {
      primary: "blue",
      secondary: "amber",
      info: "teal",
      success: "green",
      warning: "amber",
      error: "red",
      neutral: "slate",
    },
  },
});
