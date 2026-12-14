import type { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  /** 内页统一 1200px 容器与上下留白 */
  className?: string;
  /** 窄栏内容页（about/messages 的正文）用 720px */
  narrow?: boolean;
}

/**
 * 内页统一外壳：不再有侧栏，也不再有玻璃面板。
 * 所有公开内页都通过它获得一致的容器宽度与上下留白。
 */
export default function PageShell({ children, className = "", narrow = false }: PageShellProps) {
  return (
    <div
      className={`mx-auto px-5 py-12 sm:px-6 sm:py-14 ${narrow ? "max-w-read" : "max-w-content"} ${className}`}
    >
      {children}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  description?: string;
  meta?: ReactNode;
}

/** 内页页头：只保留 H1 与至多一行必要说明。 */
export function PageHeader({ title, description, meta }: PageHeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h1>
      {description && (
        <p className="mt-2.5 max-w-read text-ui leading-relaxed text-ink-2">{description}</p>
      )}
      {meta && <div className="mt-3 text-meta text-ink-3">{meta}</div>}
    </header>
  );
}
