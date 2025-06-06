"use client";

import clsx from "clsx";
import { useRouter } from "next/navigation";

type ColumnConfig = {
  label: string;
  hiddenOn?: ("sm" | "md" | "lg" | "xl")[];
};

type TableProps = {
  columns: ColumnConfig[];
  rows: (string | number)[][];
  getRowLink?: (row: (string | number)[], rowIndex: number) => string | null;
  isRowDisabled?: (row: (string | number)[], rowIndex: number) => boolean;
};

export default function Table({
  columns,
  rows,
  getRowLink,
  isRowDisabled,
}: TableProps) {
  const router = useRouter();

  const getResponsiveClass = (hiddenOn?: string[]) => {
    if (!hiddenOn) return "";
    return hiddenOn.map((bp) => `${bp}:hidden`).join(" ");
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl shadow-md border border-white/20 bg-white/10 backdrop-blur-md text-white">
      <table className="min-w-full text-sm text-left">
        <thead className="border-b border-white/20 text-white/70 uppercase">
          <tr>
            {columns.map((col, i) => (
              <th
                key={i}
                className={clsx(
                  "px-6 py-4 whitespace-nowrap",
                  getResponsiveClass(col.hiddenOn)
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-4 text-center text-white/50"
              >
                No data available
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => {
              const isDisabled = isRowDisabled?.(row, rowIndex);
              const link = getRowLink?.(row, rowIndex);

              return (
                <tr
                  key={rowIndex}
                  onClick={() => {
                    if (!isDisabled && link) {
                      router.push(link);
                    }
                  }}
                  className={clsx(
                    "border-b border-white/10 transition cursor-pointer",
                    isDisabled
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-white/5"
                  )}
                >
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={clsx(
                        "px-6 py-4 whitespace-nowrap",
                        getResponsiveClass(columns[i].hiddenOn)
                      )}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
