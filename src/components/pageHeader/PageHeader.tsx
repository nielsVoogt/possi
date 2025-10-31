import type { ReactNode } from "react";

interface PageHeaderProps {
  children?: ReactNode;
  title: string;
  subtitle?: string;
}

const PageHeader = ({ children, title, subtitle }: PageHeaderProps) => {
  return (
    <header className="flex items-center justify-between h-24 p-6 border-b border-white/20">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        {subtitle && <h2 className="text-base">{subtitle}</h2>}
      </div>

      {children && <div className="flex [&>div]:gap-2 ml-auto">{children}</div>}
    </header>
  );
};

export default PageHeader;
