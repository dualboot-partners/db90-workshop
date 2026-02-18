import { classNames } from "@/utils/classNames";

export interface ErrorCardProps {
  title: string;
  message: string;
  children?: React.ReactNode;
  className?: string;
}

const ErrorCard = ({
  title,
  message,
  children,
  className
}: Readonly<ErrorCardProps>): React.ReactElement => {
  return (
    <div
      className={classNames(
        "mx-auto max-w-md rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-800 dark:bg-red-900/20",
        className
      )}
      role="alert"
    >
      <h2 className="mb-2 text-lg font-semibold text-red-800 dark:text-red-400">
        {title}
      </h2>
      <p className="mb-4 text-sm text-red-700 dark:text-red-300">{message}</p>
      {children}
    </div>
  );
};

export default ErrorCard;
