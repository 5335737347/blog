import type { Metadata } from "next";
import PageShell, { PageHeader } from "@/components/public/layout/PageShell";
import CommentSection from "@/components/public/comments/CommentSection";
import { pageAlternates } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return {
    title: "留言",
    description: "博客留言板",
    alternates: pageAlternates("/messages"),
  };
}

export default function MessagesPage() {
  return (
    <PageShell narrow>
      <PageHeader
        title="留言"
        description="留言需要审核后才会公开显示。"
      />
      {/* 不传 postId 即为留言板模式。 */}
      <CommentSection />
    </PageShell>
  );
}
