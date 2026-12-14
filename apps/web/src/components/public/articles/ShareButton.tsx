"use client";

import { useState } from "react";

/** 文章标题下的文字分享按钮：原生分享优先，否则复制链接。 */
export default function ShareButton({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 用户取消或剪贴板不可用 */
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="text-meta text-ink-3 transition-colors hover:text-ink"
    >
      <span aria-live="polite">{copied ? "已复制" : "分享"}</span>
    </button>
  );
}
