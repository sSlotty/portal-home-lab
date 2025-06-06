"use client";

import Table from "@/components/ui/Table";

export default function TransactionTable() {
  const rows = [
    ["Alice", "alice@example.com", "Admin", "2024-01-01"],
    ["Bob", "bob@example.com", "User", "2024-01-02"],
    ["Charlie", "charlie@example.com", "Manager", "2024-01-03"],
  ];

  return (
    <Table
      columns={[
        { label: "Name" },
        { label: "Email" },
        { label: "Role", hiddenOn: ["sm"] },
        { label: "Created At", hiddenOn: ["xl", "lg", "md", "sm"] },
      ]}
      rows={rows}
      getRowLink={(row) => `/transactions/${encodeURIComponent(row[0])}`}
      isRowDisabled={(row) => row[2] === "Admin"}
    />
  );
}
