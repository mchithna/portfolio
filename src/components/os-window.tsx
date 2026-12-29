import type { ReactNode } from "react";

export function OsWindow({
  title,
  children,
  className,
  labelledBy,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <div className={className ? `os-window ${className}` : "os-window"}>
      <div className="os-window-bar">
        <span className="os-window-controls" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p id={labelledBy}>{title}</p>
      </div>
      <div className="os-window-body">{children}</div>
    </div>
  );
}
