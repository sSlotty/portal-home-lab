import clsx from "clsx";

type InfoSectionProps = {
  title: string;
  children: React.ReactNode;
  inputClassName?: string; // ← เพิ่มตรงนี้
};

export default function InfoSection({
  title,
  children,
  inputClassName,
}: InfoSectionProps) {
  const wrappedChildren = Array.isArray(children)
    ? children.map((child, idx) => (
        <div key={idx} className={clsx(inputClassName)}>
          {child}
        </div>
      ))
    : children;

  return (
    <div className="mb-10">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
        {wrappedChildren}
      </div>
    </div>
  );
}
