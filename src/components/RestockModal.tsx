"use client";

import { useState } from "react";
import Modal from "./Modal";
import { api } from "@/lib/api-client";
import { AlertCircle, Loader2, Package } from "lucide-react";

interface RestockModalProps {
  isOpen: boolean;
  onClose: () => void;
  vehicleId: string | null;
  onRestocked: () => void;
}

export default function RestockModal({
  isOpen,
  onClose,
  vehicleId,
  onRestocked,
}: RestockModalProps) {
  const [quantity, setQuantity] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleId) return;
    setError("");
    setLoading(true);

    const res = await api.restockVehicle(vehicleId, quantity);
    setLoading(false);

    if (res.success) {
      onRestocked();
      onClose();
      setQuantity(5);
    } else {
      setError(res.error || "Failed to restock");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Restock Vehicle">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 text-red-700 text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Quantity to Add
          </label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min="1"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-sm"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Package className="w-4 h-4" />
          )}
          Restock
        </button>
      </form>
    </Modal>
  );
}
