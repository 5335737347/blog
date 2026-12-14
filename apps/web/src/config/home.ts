export const HOME_WALLPAPERS = [
  "/images/home/wallpaper-01.webp",
  "/images/home/wallpaper-02.webp",
  "/images/home/wallpaper-03.webp",
  "/images/home/wallpaper-04.webp",
  "/images/home/wallpaper-05.webp",
  "/images/home/wallpaper-06.webp",
  "/images/home/wallpaper-07.webp",
  "/images/home/wallpaper-08.webp",
] as const;

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * 每日壁纸：按日期在启用列表中确定性地取一张。
 * 只在服务端渲染时调用一次，页面缓存期间保持同一张图。
 */
export function pickWallpaperForDay(wallpapers: readonly string[], now = Date.now()): string {
  return wallpapers[Math.floor(now / DAY_MS) % wallpapers.length] ?? wallpapers[0] ?? HOME_WALLPAPERS[0];
}
