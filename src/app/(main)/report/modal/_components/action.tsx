"use client";

import { Trash2 } from "lucide-react";

interface ActionModalProps {
  isOpen: boolean;
  reportName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ActionModal({
  isOpen,
  reportName,
  onConfirm,
  onCancel,
}: ActionModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center gap-4 w-90"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-red-100 text-red-500 rounded-full p-3">
          <Trash2 size={28} />
        </div>
        <div className="text-center ">
          <p className="font-semibold text-3xl">Are you sure?</p>
          <p className="text-gray-500 text-md mt-2">
            You want to delete{" "}
            <span className="font-medium text-gray-800">{reportName}</span>?
          </p>
        </div>
        <div className="flex gap-3 w-full mt-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
          >
            No, Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-200 text-red-600 px-4 py-2 rounded-lg hover:bg-red-300 transition-colors cursor-pointer"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
