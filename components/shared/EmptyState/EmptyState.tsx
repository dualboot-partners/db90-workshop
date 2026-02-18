import { Link } from "@/components/shared";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel: string;
  actionHref: string;
  onAction?: () => void;
}

const EmptyState = ({
  title,
  description,
  actionLabel,
  actionHref,
  onAction
}: Readonly<EmptyStateProps>): React.ReactElement => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 px-8 py-16 text-center dark:border-gray-700 dark:bg-gray-800/50">
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>
      {description && (
        <p className="mb-6 max-w-sm text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
      )}
      <Link
        href={actionHref}
        onClick={onAction}
        className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
      >
        {actionLabel}
      </Link>
    </div>
  );
};

export default EmptyState;
