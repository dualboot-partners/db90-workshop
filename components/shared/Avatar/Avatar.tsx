import { cva, type VariantProps } from "class-variance-authority";

const avatarVariants = cva(
  "flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700",
  {
    variants: {
      size: {
        sm: "h-6 w-6",
        md: "h-8 w-8",
        lg: "h-10 w-10"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
);

const avatarTextVariants = cva("font-medium text-gray-600 dark:text-gray-300", {
  variants: {
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base"
    }
  },
  defaultVariants: {
    size: "md"
  }
});

export interface AvatarProps extends VariantProps<typeof avatarVariants> {
  initials: string;
  className?: string;
}

const Avatar = ({
  initials,
  size = "md",
  className
}: Readonly<AvatarProps>): React.ReactElement => {
  return (
    <div className={avatarVariants({ size, className })}>
      <span className={avatarTextVariants({ size })}>{initials}</span>
    </div>
  );
};

export default Avatar;
