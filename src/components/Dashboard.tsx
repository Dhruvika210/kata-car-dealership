"use client";

import { useState, useEffect, useCallback } from "react";
import { Vehicle } from "@/lib/types";
import { api } from "@/lib/api-client";
import { useAuth } from "./AuthProvider";
import Navbar from "./Navbar";
import VehicleCard from "./VehicleCard";
import SearchFilters from "./SearchFilters";
import AuthForm from "./AuthForms";
import VehicleForm from "./VehicleForm";
import RestockModal from "./RestockModal";
import ConfirmDialog from "./ConfirmDialog";
import { ToastContainer, ToastData } from "./Toast";
import {
  Plus,
  Loader2,
  Car,
  BarChart3,
  DollarSign,
  Package,
  Users,
} from "lucide-react";

export default function Dashboard() {
  const { user, isAdmin, loading: authLoading } = useAuth();

  // Vehicles
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeded, setSeeded] = useState(false);

  // Search/Filter
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Modals
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [showAuth, setShowAuth] = useState(false);
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [editVehicle, setEditVehicle] = useState<Vehicle | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [restockId, setRestockId] = useState<string | null>(null);
  const [purchaseConfirm, setPurchaseConfirm] = useState<string | null>(null);
  const [purchaseLoading, setPurchaseLoading] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback(
    (message: string, type: "success" | "error" | "info" = "success") => {
      const id = Date.now().toString() + Math.random().toString(36).slice(2);
      setToasts((prev) => [...prev, { id, message, type }]);
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Seed and load data
  useEffect(() => {
    const seedAndLoad = async () => {
      if (!seeded) {
        await api.seed();
        setSeeded(true);
      }
    };
    seedAndLoad();
  }, [seeded]);

  // Load vehicles
  const loadVehicles = useCallback(async () => {
    setLoading(true);
    const hasFilters = search || category || minPrice || maxPrice;

    let res;
    if (hasFilters) {
      const params: Record<string, string> = {};
      if (search) params.q = search;
      if (category) params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      res = await api.searchVehicles(params);
    } else {
      res = await api.getVehicles();
    }

    if (res.success && res.data) {
      setVehicles(res.data as Vehicle[]);
    }
    setLoading(false);
  }, [search, category, minPrice, maxPrice]);

  useEffect(() => {
    if (seeded) {
      loadVehicles();
    }
  }, [seeded, loadVehicles]);

  // Debounced search
  useEffect(() => {
    if (!seeded) return;
    const timer = setTimeout(() => {
      loadVehicles();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, category, minPrice, maxPrice, seeded, loadVehicles]);

  // Handlers
  const handlePurchase = async () => {
    if (!purchaseConfirm) return;
    setPurchaseLoading(true);
    const res = await api.purchaseVehicle(purchaseConfirm);
    setPurchaseLoading(false);
    setPurchaseConfirm(null);

    if (res.success) {
      addToast("Vehicle purchased successfully! 🎉", "success");
      loadVehicles();
    } else {
      addToast(res.error || "Failed to purchase", "error");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    const res = await api.deleteVehicle(deleteId);
    setDeleteLoading(false);
    setDeleteId(null);

    if (res.success) {
      addToast("Vehicle deleted successfully", "success");
      loadVehicles();
    } else {
      addToast(res.error || "Failed to delete", "error");
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
  };

  // Stats
  const totalVehicles = vehicles.length;
  const totalStock = vehicles.reduce((sum, v) => sum + v.quantity, 0);
  const totalValue = vehicles.reduce(
    (sum, v) => sum + Number(v.price) * v.quantity,
    0
  );
  const uniqueCategories = new Set(vehicles.map((v) => v.category)).size;

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar
        onLoginClick={() => {
          setAuthMode("login");
          setShowAuth(true);
        }}
        onRegisterClick={() => {
          setAuthMode("register");
          setShowAuth(true);
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url(/images/hero-bg.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-amber-500" />
              <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase">
                Premium Inventory
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Find Your
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                {" "}
                Dream Car
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Browse our premium collection of vehicles. From sleek sedans to
              powerful trucks, we have the perfect ride waiting for you.
            </p>
            {!user && (
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    setAuthMode("register");
                    setShowAuth(true);
                  }}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-semibold transition-all shadow-lg shadow-amber-500/20 text-sm"
                >
                  Get Started
                </button>
                <button
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuth(true);
                  }}
                  className="px-8 py-3 rounded-xl border border-slate-600 text-slate-300 hover:bg-white/5 transition-all font-medium text-sm"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-md p-4 flex items-center gap-3 border border-slate-100">
            <div className="bg-blue-50 p-2.5 rounded-lg">
              <Car className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">
                {totalVehicles}
              </p>
              <p className="text-xs text-slate-500">Models</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 flex items-center gap-3 border border-slate-100">
            <div className="bg-emerald-50 p-2.5 rounded-lg">
              <Package className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{totalStock}</p>
              <p className="text-xs text-slate-500">In Stock</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 flex items-center gap-3 border border-slate-100">
            <div className="bg-amber-50 p-2.5 rounded-lg">
              <DollarSign className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">
                ${(totalValue / 1000000).toFixed(1)}M
              </p>
              <p className="text-xs text-slate-500">Inventory Value</p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 flex items-center gap-3 border border-slate-100">
            <div className="bg-purple-50 p-2.5 rounded-lg">
              {uniqueCategories > 0 ? (
                <BarChart3 className="w-5 h-5 text-purple-600" />
              ) : (
                <Users className="w-5 h-5 text-purple-600" />
              )}
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">
                {uniqueCategories}
              </p>
              <p className="text-xs text-slate-500">Categories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Admin Controls */}
        {isAdmin && (
          <div className="mb-6 flex items-center justify-between bg-gradient-to-r from-amber-50 to-amber-100 rounded-2xl p-4 border border-amber-200">
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 text-white p-2 rounded-lg">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  Admin Panel
                </p>
                <p className="text-xs text-amber-700">
                  Manage inventory, add vehicles, and more
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setEditVehicle(null);
                setShowVehicleForm(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-semibold transition-all shadow-lg shadow-amber-500/20 text-sm"
            >
              <Plus className="w-4 h-4" />
              Add Vehicle
            </button>
          </div>
        )}

        {/* Search & Filters */}
        <div className="mb-8">
          <SearchFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            minPrice={minPrice}
            onMinPriceChange={setMinPrice}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            onClear={clearFilters}
            showFilters={showFilters}
            onToggleFilters={() => setShowFilters(!showFilters)}
          />
        </div>

        {/* Vehicle Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader2 className="w-10 h-10 animate-spin text-amber-500 mx-auto mb-3" />
              <p className="text-slate-500 text-sm">
                Loading vehicles...
              </p>
            </div>
          </div>
        ) : vehicles.length === 0 ? (
          <div className="text-center py-20">
            <Car className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">
              No vehicles found
            </h3>
            <p className="text-slate-500 text-sm">
              {search || category || minPrice || maxPrice
                ? "Try adjusting your search or filters"
                : "No vehicles in inventory yet"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onPurchase={(id) => setPurchaseConfirm(id)}
                onEdit={
                  isAdmin
                    ? (v) => {
                        setEditVehicle(v);
                        setShowVehicleForm(true);
                      }
                    : undefined
                }
                onDelete={isAdmin ? (id) => setDeleteId(id) : undefined}
                onRestock={
                  isAdmin ? (id) => setRestockId(id) : undefined
                }
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-1.5 rounded-lg">
              <Car className="w-4 h-4 text-slate-900" />
            </div>
            <span className="font-bold text-white">KATA</span>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} KATA Premium Dealership. All rights
            reserved.
          </p>
          <p className="text-xs mt-2 text-slate-500">
            Built with Next.js, PostgreSQL, Drizzle ORM & Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Modals */}
      <AuthForm
        isOpen={showAuth}
        onClose={() => setShowAuth(false)}
        mode={authMode}
        onToggleMode={() =>
          setAuthMode((m) => (m === "login" ? "register" : "login"))
        }
      />

      <VehicleForm
        isOpen={showVehicleForm}
        onClose={() => {
          setShowVehicleForm(false);
          setEditVehicle(null);
        }}
        vehicle={editVehicle}
        onSaved={() => {
          addToast(
            editVehicle
              ? "Vehicle updated successfully"
              : "Vehicle added successfully",
            "success"
          );
          loadVehicles();
        }}
      />

      <RestockModal
        isOpen={!!restockId}
        onClose={() => setRestockId(null)}
        vehicleId={restockId}
        onRestocked={() => {
          addToast("Vehicle restocked successfully", "success");
          loadVehicles();
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Vehicle"
        message="Are you sure you want to delete this vehicle? This action cannot be undone."
        confirmLabel="Delete"
        loading={deleteLoading}
        variant="danger"
      />

      <ConfirmDialog
        isOpen={!!purchaseConfirm}
        onClose={() => setPurchaseConfirm(null)}
        onConfirm={handlePurchase}
        title="Confirm Purchase"
        message="Are you sure you want to purchase this vehicle?"
        confirmLabel="Purchase"
        loading={purchaseLoading}
        variant="warning"
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
