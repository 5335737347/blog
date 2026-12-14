import type { ReactNode } from "react";

interface AuthShellProps {
  title: string;
  description?: string;
  children: ReactNode;
}

/** 登录、注册、找回密码与账号设置共用的窄栏外壳。 */
export default function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-8rem)] max-w-md items-center px-5 py-12">
      <div className="w-full">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        {description && <p className="mt-2 text-meta text-ink-3">{description}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}
