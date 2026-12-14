import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function KunFishIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <path d="M19 9 C19 5.5 17 3 15 2 M24 9 C24 6 26 4 28 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M38 21 C41 15 44 12 47 13 C44 18 42 21 40 25 Z" fill="currentColor" />
      <path d="M40 24 C40 33 34 40 24 40 C13 40 5 34 5 25 C5 15 12 9 21 9 C30 9 38 14 40 24 Z" fill="currentColor" />
      <circle cx="16" cy="20" r="2.8" fill="#1e293b" />
      <circle cx="17.1" cy="18.9" r="1" fill="white" />
      {/* 腮红是插画固有色，取值对齐 --primary。 */}
      <circle cx="11.5" cy="27" r="2.6" fill="#ef5f7a" opacity="0.9" />
      <path d="M14 26 C15.5 28 18 29 20 28" stroke="#1e293b" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Icon({ d, children, ...props }: IconProps & { d?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {d && <path d={d} />}
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return <Icon {...props}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Icon>;
}

export function SunIcon(props: IconProps) {
  return <Icon {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></Icon>;
}

export function MoonIcon(props: IconProps) {
  return <Icon {...props} d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />;
}

export function MonitorIcon(props: IconProps) {
  return <Icon {...props}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></Icon>;
}

export function ArrowUpIcon(props: IconProps) {
  return <Icon {...props} d="M12 19V5m-7 7 7-7 7 7" />;
}

export function UserIcon(props: IconProps) {
  return <Icon {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></Icon>;
}

export function SettingsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return <Icon {...props} d="M6 6l12 12M18 6 6 18" />;
}

export function MenuIcon(props: IconProps) {
  return <Icon {...props} d="M4 7h16M4 12h16M4 17h16" />;
}

export function ExpandIcon(props: IconProps) {
  return <Icon {...props}><path d="M9 3H5a2 2 0 0 0-2 2v4M15 3h4a2 2 0 0 1 2 2v4M9 21H5a2 2 0 0 1-2-2v-4M15 21h4a2 2 0 0 0 2-2v-4" /></Icon>;
}
