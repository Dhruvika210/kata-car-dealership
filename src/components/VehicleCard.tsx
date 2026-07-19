"use client";

import { Vehicle } from "@/lib/types";
import { useAuth } from "./AuthProvider";
import {
  ShoppingCart,
  Pencil,
  Trash2,
  Package,
  Tag,
  Calendar,
  Layers,
} from "lucide-react";

/** Returns a CSS gradient string based on vehicle category */
function getCategoryGradient(category: string): string {
  const gradients: Record<string, string> = {
    sedan: "from-blue-500 to-blue-700",
    suv: "from-emerald-500 to-emerald-700",
    truck: "from-orange-500 to-orange-700",
    coupe: "from-purple-500 to-purple-700",
    convertible: "from-pink-500 to-pink-700",
    hatchback: "from-teal-500 to-teal-700",
    van: "from-slate-500 to-slate-700",
    wagon: "from-amber-600 to-amber-800",
    electric: "from-cyan-500 to-cyan-700",
    hybrid: "from-lime-500 to-lime-700",
    luxury: "from-yellow-500 to-yellow-700",
    sports: "from-red-500 to-red-700",
  };
  return gradients[category] || "from-gray-500 to-gray-700";
}

/** Returns an emoji for the vehicle category */
function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    sedan: "🚗",
    suv: "🚙",
    truck: "🛻",
    coupe: "🏎️",
    convertible: "🏖️",
    hatchback: "🚘",
    van: "🚐",
    wagon: "🚃",
    electric: "⚡",
    hybrid: "🌿",
    luxury: "💎",
    sports: "🏁",
  };
  return emojis[category] || "🚗";
}

interface VehicleCardProps {
  vehicle: Vehicle;
  onPurchase: (id: string) => void;
  onEdit?: (vehicle: Vehicle) => void;
  onDelete?: (id: string) => void;
  onRestock?: (id: string) => void;
}

export default function VehicleCard({
  vehicle,
  onPurchase,
  onEdit,
  onDelete,
  onRestock,
}: VehicleCardProps) {
  const { user, isAdmin } = useAuth();
  const outOfStock = vehicle.quantity === 0;
  const price = Number(vehicle.price);

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col">
      {/* Gradient Header */}
      <div
        className={`bg-gradient-to-br ${getCategoryGradient(vehicle.category)} p-6 relative overflow-hidden`}
      >
        <div className="absolute top-3 right-3 text-4xl opacity-30 group-hover:opacity-50 transition-opacity">
          {getCategoryEmoji(vehicle.category)}
        </div>
        <div className="relative z-10">
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/20 text-white px-2.5 py-1 rounded-full backdrop-blur-sm">
            {vehicle.category}
          </span>
          <h3 className="text-white text-2xl font-bold mt-2">
            {vehicle.make}
          </h3>
          <p className="text-white/80 text-lg">{vehicle.model}</p>
        </div>
        {/* Stock badge */}
        <div
          className={`absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
            outOfStock
              ? "bg-red-500/90 text-white"
              : vehicle.quantity <= 3
                ? "bg-amber-400/90 text-slate-900"
                : "bg-emerald-400/90 text-slate-900"
          }`}
        >
          {outOfStock ? "Out of Stock" : `${vehicle.quantity} in stock`}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Details Row */}
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {vehicle.year}
          </span>
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            {vehicle.category}
          </span>
        </div>

        {/* Description */}
        {vehicle.description && (
          <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
            {vehicle.description}
          </p>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-4">
          <Tag className="w-4 h-4 text-amber-500" />
          <span className="text-3xl font-bold text-slate-900">
            ${price.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </span>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {user && (
            <button
              onClick={() => onPurchase(vehicle.id)}
              disabled={outOfStock}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                outOfStock
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40"
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              {outOfStock ? "Unavailable" : "Purchase"}
            </button>
          )}

          {isAdmin && (
            <>
              {onEdit && (
                <button
                  onClick={() => onEdit(vehicle)}
                  className="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              )}
              {onRestock && (
                <button
                  onClick={() => onRestock(vehicle.id)}
                  className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                  title="Restock"
                >
                  <Package className="w-4 h-4" />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(vehicle.id)}
                  className="p-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
