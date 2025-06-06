"use client";

import { useState } from "react";
import { Pencil, Check, X } from "lucide-react";
import ClayInputBox from "@/components/ui/ClayInputBox";
import Button from "@/components/ui/Button";
import InfoSection from "@/components/ui/InfoSection";

export default function TransactionDetail() {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "Alice Wonderland",
    email: "alice@example.com",
    phone: "123-456-7890",
    amount: "$1,250.00",
    status: "Completed",
    createdAt: "2024-01-01",
  });
  const [originalData, setOriginalData] = useState(formData);

  const handleEdit = () => {
    setOriginalData(formData);
    setEditMode(true);
  };

  const handleCancel = () => {
    setFormData(originalData);
    setEditMode(false);
  };

  const handleSubmit = () => {
    console.log("Submitting:", formData);
    setEditMode(false);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-10 shadow-[inset_3px_3px_6px_rgba(255,255,255,0.05),4px_4px_12px_rgba(0,0,0,0.15)] w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Transaction Detail</h2>
          {!editMode ? (
            <Button
              onClick={handleEdit}
              variant="secondary"
              className="flex items-center gap-2"
            >
              <Pencil size={18} />
              <span>Edit</span>
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                onClick={handleSubmit}
                className="flex items-center gap-2"
                customColor="bg-green-400/20 text-green-300 border border-green-300/30 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.1),2px_2px_6px_rgba(0,128,0,0.2)] hover:bg-green-400/30"
              >
                <Check size={18} />
                <span>Submit</span>
              </Button>
              <Button
                onClick={handleCancel}
                className="flex items-center gap-2"
                customColor="bg-red-400/20 text-red-300 border border-red-300/30 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.1),2px_2px_6px_rgba(255,0,0,0.2)] hover:bg-red-400/30"
              >
                <X size={18} />
                <span>Cancel</span>
              </Button>
            </div>
          )}
        </div>

        <InfoSection title="Customer Info" inputClassName="mt-0">
          <ClayInputBox
            label="Customer Name"
            value={formData.name}
            editable={true}
            enableEditMode={editMode}
            onChange={(val) => setFormData({ ...formData, name: val })}
            className="mt-0"
          />
          <ClayInputBox
            label="Email"
            value={formData.email}
            editable={true}
            enableEditMode={editMode}
            className="mt-0"
          />
          <ClayInputBox
            label="Phone"
            value={formData.phone}
            editable={true}
            enableEditMode={editMode}
            onChange={(val) => setFormData({ ...formData, phone: val })}
            className="mt-0"
          />
        </InfoSection>

        <InfoSection title="Transaction Info" inputClassName="mt-0">
          <ClayInputBox
            label="Amount"
            value={formData.amount}
            editable={false}
            enableEditMode={editMode}
            className="mt-0"
          />
          <ClayInputBox
            label="Status"
            value={formData.status}
            editable={true}
            enableEditMode={editMode}
            onChange={(val) => setFormData({ ...formData, status: val })}
            className="mt-0"
          />
          <ClayInputBox
            label="Created At"
            value={formData.createdAt}
            editable={false}
            enableEditMode={editMode}
            className="mt-0"
          />
          <ClayInputBox
            label="Created At"
            value={formData.createdAt}
            editable={false}
            enableEditMode={editMode}
            className="mt-0"
          />
          <ClayInputBox
            label="Created At"
            value={formData.createdAt}
            editable={false}
            enableEditMode={editMode}
            className="mt-0"
          />
          <ClayInputBox
            label="Created At"
            value={formData.createdAt}
            editable={false}
            enableEditMode={editMode}
            className="mt-0"
          />
        </InfoSection>
      </div>
    </div>
  );
}
