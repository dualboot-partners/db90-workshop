"use client";

import { cva, type VariantProps } from "class-variance-authority";
import Image from "next/image";

const thumbnailVariants = cva(
  "relative shrink-0 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-700",
  {
    variants: {
      size: {
        sm: "h-12 w-12",
        md: "h-16 w-16",
        lg: "h-20 w-20"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
);

interface ThumbnailProps extends VariantProps<typeof thumbnailVariants> {
  src: string;
  alt: string;
  className?: string;
}

const Thumbnail = ({
  src,
  alt,
  size,
  className = ""
}: Readonly<ThumbnailProps>): React.ReactElement => {
  const sizeMap = {
    sm: "48px",
    md: "64px",
    lg: "80px"
  };

  return (
    <div className={thumbnailVariants({ size, className })}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={sizeMap[size ?? "md"]}
      />
    </div>
  );
};

export default Thumbnail;
