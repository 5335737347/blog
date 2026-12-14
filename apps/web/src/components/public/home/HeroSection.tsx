import Image from "next/image";
import { HOME_WALLPAPERS, pickWallpaperForDay } from "@/config/home";

interface HeroSectionProps {
  blogTitle: string;
  blogDescription: string;
  /** 后台配置的壁纸；为空（API 不可达/未配置）时回退到仓库默认壁纸。 */
  wallpapers?: string[];
}

/**
 * 首页唯一的视觉主角：一张壁纸、站名、一句话。
 *
 * 每天按日期确定性地选择一张启用的壁纸，在服务端完成渲染；没有客户端定时器、
 * 模糊副本、入场动画和第二个搜索框。装饰留在图片里，不再扩散到导航和内容区。
 */
export default function HeroSection({
  blogTitle,
  blogDescription,
  wallpapers,
}: HeroSectionProps) {
  const rotationWallpapers =
    wallpapers && wallpapers.length > 0 ? wallpapers : HOME_WALLPAPERS;
  const wallpaper = pickWallpaperForDay(rotationWallpapers);

  return (
    <section
      data-home-hero
      className="relative isolate flex min-h-[68svh] items-center overflow-hidden bg-bg sm:min-h-[70svh]"
    >
      <Image
        src={wallpaper}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "var(--hero-scrim)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-content px-5 py-20 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="text-[2rem] font-bold leading-[1.15] text-white sm:text-[2.75rem] lg:text-6xl">
            {blogTitle}
          </h1>
          <p className="mt-4 max-w-xl text-ui leading-relaxed text-white sm:text-base">
            {blogDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
