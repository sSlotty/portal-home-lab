import CardIcon from "@/components/ui/CardIconProps";
import { Users, DollarSign, Bell } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <CardIcon
        icon={<Users />}
        label="Users"
        value="1,245"
        iconColor="text-blue-400"
      />
      <CardIcon
        icon={<DollarSign />}
        label="Revenue"
        value="$34,980"
        iconColor="text-green-400"
      />
      <CardIcon
        icon={<Bell />}
        label="Alerts"
        value="12"
        iconColor="text-red-400"
      />
    </div>
  );
}
