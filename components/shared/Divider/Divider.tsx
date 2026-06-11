import { classNames } from "@/utils/classNames";

export interface DividerProps {
  className?: string;
}

const Divider = ({ className }: Readonly<DividerProps>): React.ReactElement => {
  return (
    <div
      className={classNames(
        "h-[1px] w-full bg-slate-200",
        className ?? "mb-4 mt-4"
      )}
    />
  );
};

export default Divider;
