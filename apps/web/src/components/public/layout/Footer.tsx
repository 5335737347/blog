interface FooterProps {
  blogTitle: string;
}

/** 页脚只保留一行版权；站点导航由头部承担，RSS 靠 `<head>` 自动发现。 */
export default function Footer({ blogTitle }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-content px-5 py-5 sm:px-6">
        <p className="text-micro text-ink-3">
          © {year} {blogTitle}
        </p>
      </div>
    </footer>
  );
}
