import Link from "next/link";

interface TagBadgeProps {
  name: string;
  slug: string;
}

/**
 * 标签：纯文字链接。卡片、文章末尾和筛选共用这一种呈现，不再做胶囊背景。
 */
export default function TagBadge({ name, slug }: TagBadgeProps) {
  return (
    <Link
      href={`/tags/${slug}`}
      className="text-ink-3 transition-colors hover:text-ink"
    >
      #{name}
    </Link>
  );
}
