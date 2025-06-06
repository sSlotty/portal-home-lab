import clsx from "clsx";

type ClayInputBoxProps = {
  label: string;
  value: string;
  editable: boolean;
  enableEditMode: boolean;
  onChange?: (val: string) => void;
  className?: string; // ← เพิ่มตรงนี้
};

export default function ClayInputBox({
  label,
  value,
  editable,
  enableEditMode,
  onChange,
  className,
}: ClayInputBoxProps) {
  return (
    <div className={clsx("text-white", className)}>
      <label className="block text-sm text-white/70 mb-1">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={!enableEditMode || !editable}
        className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/60 shadow-[inset_3px_3px_6px_rgba(255,255,255,0.05),3px_3px_8px_rgba(0,0,0,0.15)] backdrop-blur-md transition focus:outline-none"
      />
    </div>
  );
}
