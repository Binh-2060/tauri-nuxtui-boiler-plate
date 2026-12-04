export const goBack = () => {
  const router = useRouter();
  router.back();
};

// shows the date as it is in Laos (dayjs.defaultTimezone in nuxt.config.ts),
// whatever timezone the user's computer is set to
export const FormateDate = (value: Date | string) => {
  if (!value) return "";
  const dayjs = useDayjs();
  // a Date or a string ending in "Z"/"+07:00" is an exact moment: convert it to Laos time.
  // a string without an offset ("2026-12-04", server local time) is already Laos time: read it as is,
  // so a date-only value never moves to the day before or after
  const hasOffset =
    typeof value !== "string" || /(Z|[+-]\d{2}:?\d{2})$/i.test(value);
  const date = hasOffset ? dayjs(value).tz() : dayjs.tz(value);
  return date.format("DD-MM-YYYY");
};

export const goPath = (path: string) => {
  if (!path) return;
  return navigateTo(path);
};

export const reloadPath = (path: string) => {
  if (!path) return;
  const base = useRuntimeConfig().app.baseURL;
  window.location.href = `${base}${path}`;
};

export const delayGoPath = (path: string, delay = 1200) => {
  if (!path) return;
  const base = useRuntimeConfig().app.baseURL;
  setTimeout(() => {
    window.location.href = `${base}${path}`;
  }, delay);
};
