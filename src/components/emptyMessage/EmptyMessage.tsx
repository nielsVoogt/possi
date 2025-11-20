import { SearchX, UtensilsCrossed } from "lucide-react";

import clsx from "clsx";

interface EmptyMessageProps {
  heading: string;
  subtitle: string | React.ReactNode;
  isEmptySearchResult?: boolean;
  className?: string;
}

const EmptyMessage = ({
  heading,
  subtitle,
  isEmptySearchResult,
  className,
}: EmptyMessageProps) => {
  return (
    <div
      className={clsx(
        "flex items-center justify-center flex-1 p-4 border border-dashed rounded-md bg-white/5 border-white/20",
        className
      )}
    >
      <div className="flex flex-col items-center justify-center p-5">
        {isEmptySearchResult ? (
          <SearchX size={30} className="mb-5" strokeWidth={1.5} />
        ) : (
          <UtensilsCrossed size={30} className="mb-5" strokeWidth={1.5} />
        )}
        <h2 className="text-lg font-medium">{heading}</h2>
        <p className="mt-1 text-sm text-center text-white/70">{subtitle}</p>
      </div>
    </div>
  );
};

export default EmptyMessage;
