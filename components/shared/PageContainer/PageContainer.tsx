import { classNames } from "@/utils/classNames";

const MAX_WIDTH_CLASSES: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  full: ""
};

export interface PageContainerProps {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  children: React.ReactNode;
  className?: string;
}

const PageContainer = ({
  maxWidth = "full",
  children,
  className
}: Readonly<PageContainerProps>): React.ReactElement => {
  return (
    <div
      className={classNames(
        "loop-main-content",
        maxWidth !== "full" && "mx-auto",
        MAX_WIDTH_CLASSES[maxWidth],
        className
      )}
    >
      {children}
    </div>
  );
};

export default PageContainer;
