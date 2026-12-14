import type { Metadata } from "next";
import Image from "next/image";
import PageShell, { PageHeader } from "@/components/public/layout/PageShell";
import { getProfile } from "@/lib/api/public-api";
import { shouldSkipImageOptimization } from "@/lib/images";
import { pageAlternates } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  return {
    title: "关于",
    description: "关于本站与作者",
    alternates: pageAlternates("/about"),
  };
}

interface MetaRow {
  label: string;
  value: string;
  href?: string;
}

export default async function AboutPage() {
  const profile = await getProfile();

  const meta: MetaRow[] = [
    profile.location ? { label: "所在地", value: profile.location } : null,
    profile.email
      ? { label: "邮箱", value: profile.email, href: `mailto:${profile.email}` }
      : null,
  ].filter((row): row is MetaRow => row !== null);

  // 只有昵称、简介、社交链接等资料全为空时才视为「尚未填写」。
  const isBlank =
    !profile.name &&
    !profile.headline &&
    !profile.bio &&
    !profile.avatar &&
    meta.length === 0 &&
    profile.socialLinks.length === 0;

  const nowParagraphs = profile.now
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <PageShell narrow>
      <PageHeader title="关于" />

      {isBlank ? (
        <div className="empty-state">关于内容尚未添加。</div>
      ) : (
        <article>
          {profile.headline && (
            <p className="text-lg leading-relaxed text-ink-2">{profile.headline}</p>
          )}
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
            {profile.avatar && (
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-bg-subtle">
                <Image
                  src={profile.avatar}
                  alt={profile.name || "头像"}
                  fill
                  sizes="80px"
                  className="object-cover"
                  unoptimized={shouldSkipImageOptimization(profile.avatar)}
                />
              </div>
            )}
            {(profile.name || meta.length > 0) && (
              <div className="min-w-0">
                {profile.name && (
                  <p className="text-xl font-semibold text-ink">{profile.name}</p>
                )}
                {meta.length > 0 && (
                  <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-meta text-ink-3">
                    {meta.map((row) => (
                      <div key={row.label}>
                        <dt className="sr-only">{row.label}</dt>
                        <dd>
                          {row.href ? (
                            <a
                              href={row.href}
                              className="transition-colors hover:text-ink"
                            >
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}
          </div>

          {profile.bio && (
            <div className="reading mt-8 whitespace-pre-line">
              {profile.bio
                .split("\n")
                .filter((line) => line.trim())
                .map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
            </div>
          )}

          {profile.socialLinks.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-meta">
              {profile.socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-ink-2 underline underline-offset-2 transition-colors hover:text-ink"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </article>
      )}

      <section id="now" className="mt-14 scroll-mt-24 border-t border-line pt-8">
        <h2 className="text-xl font-semibold text-ink">最近在做</h2>
        {nowParagraphs.length > 0 ? (
          <div className="reading mt-4">
            {nowParagraphs.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-meta text-ink-3">还没有填写近况。</p>
        )}
      </section>
    </PageShell>
  );
}
