"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Briefcase,
  FileText,
  ShieldCheck,
  Building2,
  UserCheck,
  Trash2,
  Search,
  Sparkles,
  MapPin,
  Loader2,
  CheckCircle2,
  X,
} from "lucide-react";
import { apiRequest } from "../../lib/api";
import ConfirmModal from "../../components/ConfirmModal";
import { AdminRowSkeleton } from "../../components/Skeletons";

const roleBadgeStyles = {
  admin: "bg-indigo-50 text-indigo-700 border-indigo-200",
  recruiter: "bg-blue-50 text-blue-700 border-blue-200",
  candidate: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const avatarGradients = {
  admin: "from-indigo-600 to-violet-600",
  recruiter: "from-blue-600 to-cyan-600",
  candidate: "from-emerald-500 to-teal-600",
};

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("users");
  const [roleFilter, setRoleFilter] = useState("all");
  const [search, setSearch] = useState("");

  // State for the custom ConfirmModal
  const [modalState, setModalState] = useState({
    open: false,
    type: null, // "user" | "job"
    id: null,
    title: "",
    description: "",
  });

  useEffect(() => {
    Promise.all([
      apiRequest("/api/admin/stats").then((r) => r.data && setStats(r.data)),
      apiRequest("/api/admin/users").then((r) => r.data && setUsers(r.data)),
      apiRequest("/api/admin/jobs").then((r) => r.data && setJobs(r.data)),
    ])
      .catch(() => {})
      .finally(() => setTimeout(() => setLoading(false), 1500));
  }, []);

  // Auto-hide toast after 3.5 seconds
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(t);
  }, [message]);

  function openDeleteUserModal(u) {
    setModalState({
      open: true,
      type: "user",
      id: u._id,
      title: `Delete ${u.name}?`,
      description:
        "This permanently deletes the user along with all their posted jobs and applications. This action cannot be undone.",
    });
  }

  function openDeleteJobModal(j) {
    setModalState({
      open: true,
      type: "job",
      id: j._id,
      title: `Delete "${j.title}"?`,
      description:
        "This job listing will be permanently removed from the platform. This action cannot be undone.",
    });
  }

  function closeModal() {
    setModalState((prev) => ({ ...prev, open: false }));
  }

  function handleConfirmDelete() {
    const { type, id } = modalState;
    closeModal();

    if (type === "user") {
      apiRequest("/api/admin/users/" + id, "DELETE").then((result) => {
        if (result.message === "User deleted successfully") {
          setUsers((prev) => prev.filter((u) => u._id !== id));
          setMessage("User deleted successfully.");
        } else {
          setMessage(result.message || "Could not delete user.");
        }
      });
    } else if (type === "job") {
      apiRequest("/api/admin/jobs/" + id, "DELETE").then((result) => {
        if (result.message === "Job deleted successfully") {
          setJobs((prev) => prev.filter((j) => j._id !== id));
          setMessage("Job deleted successfully.");
        } else {
          setMessage(result.message || "Could not delete job.");
        }
      });
    }
  }

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesRole = roleFilter === "all" || u.role === roleFilter;
      const matchesSearch =
        !q ||
        `${u.name || ""} ${u.email || ""} ${u.role || ""}`
          .toLowerCase()
          .includes(q);
      return matchesRole && matchesSearch;
    });
  }, [users, roleFilter, search]);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter((j) =>
      `${j.title || ""} ${j.company || ""} ${j.location || ""} ${
        j.postedBy?.name || ""
      }`
        .toLowerCase()
        .includes(q)
    );
  }, [jobs, search]);

  const kpiCards = [
    {
      label: "Candidates",
      value: stats?.candidates ?? "—",
      icon: UserCheck,
      iconBg: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Recruiters",
      value: stats?.recruiters ?? "—",
      icon: Building2,
      iconBg: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Jobs",
      value: stats?.jobs ?? "—",
      icon: Briefcase,
      iconBg: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Applications",
      value: stats?.applications ?? "—",
      icon: FileText,
      iconBg: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      {/* ---------- Deep Navy Editorial Header ---------- */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-12 lg:py-16">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-600/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-blue-500/25 blur-3xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-indigo-300">
              <Sparkles size={13} />
              Platform Oversight
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Admin{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                Dashboard
              </span>
            </h1>
            <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
              Monitor platform activity, manage user accounts, and moderate job
              listings across JobPortal.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-sm font-semibold text-white shrink-0">
            <ShieldCheck size={18} className="text-emerald-400" />
            <span>Administrator Access</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10 space-y-6">
        {/* ---------- 4-Column KPI Strip ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {card.label}
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-900">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.iconBg}`}
                >
                  <Icon size={20} />
                </div>
              </div>
            );
          })}
        </div>

        {/* ---------- Tabs + Search Controls ---------- */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Sliding pill tabs */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100">
              <button
                onClick={() => {
                  setActiveTab("users");
                  setSearch("");
                }}
                className={`relative inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "users"
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {activeTab === "users" && (
                  <motion.span
                    layoutId="adminTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-slate-900 shadow-sm"
                  />
                )}
                <Users size={14} className="relative z-10" />
                <span className="relative z-10">Users ({users.length})</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("jobs");
                  setSearch("");
                }}
                className={`relative inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  activeTab === "jobs"
                    ? "text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {activeTab === "jobs" && (
                  <motion.span
                    layoutId="adminTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-slate-900 shadow-sm"
                  />
                )}
                <Briefcase size={14} className="relative z-10" />
                <span className="relative z-10">
                  Latest 50 Jobs ({jobs.length})
                </span>
              </button>
            </div>

            {activeTab === "users" && (
              <div className="flex items-center gap-1.5 pl-2 border-l border-slate-200">
                {["all", "candidate", "recruiter", "admin"].map((role) => (
                  <button
                    key={role}
                    onClick={() => setRoleFilter(role)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-semibold capitalize transition cursor-pointer ${
                      roleFilter === role
                        ? "bg-blue-600 text-white"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                activeTab === "users"
                  ? "Search users or email..."
                  : "Search jobs or company..."
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* ---------- Content Area ---------- */}
        {loading ? (
          <AdminRowSkeleton count={5} />
        ) : activeTab === "users" ? (
          <div className="grid gap-3">
            {filteredUsers.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 py-16 text-center text-slate-500 text-sm">
                No users match your filter.
              </div>
            ) : (
              filteredUsers.map((u) => {
                const gradient =
                  avatarGradients[u.role] || "from-slate-500 to-slate-700";
                const badgeClass =
                  roleBadgeStyles[u.role] ||
                  "bg-slate-100 text-slate-700 border-slate-200";
                const canDelete =
                  u.role !== "admin" && u.email !== "rec@test.com";

                return (
                  <div
                    key={u._id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm hover:border-indigo-200 hover:shadow-md transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} text-white text-lg font-extrabold flex items-center justify-center shadow-sm shrink-0`}
                      >
                        {(u.name || "U").charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 truncate">
                            {u.name}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold capitalize ${badgeClass}`}
                          >
                            {u.role}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 truncate mt-0.5">
                          {u.email}
                        </p>
                      </div>
                    </div>

                    {canDelete && (
                      <button
                        onClick={() => openDeleteUserModal(u)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-600 hover:text-white transition cursor-pointer shrink-0"
                      >
                        <Trash2 size={14} />
                        Delete user
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ) : (
          <div className="grid gap-3">
            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-200 py-16 text-center text-slate-500 text-sm">
                No jobs match your search.
              </div>
            ) : (
              filteredJobs.map((j) => (
                <div
                  key={j._id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm hover:border-indigo-200 hover:shadow-md transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-slate-900 truncate">
                      {j.title}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">
                        {j.company}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} className="text-slate-400" />
                        {j.location}
                      </span>
                      <span>
                        Posted by{" "}
                        <strong className="text-slate-700">
                          {j.postedBy ? j.postedBy.name : "deleted user"}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => openDeleteJobModal(j)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-600 hover:text-white transition cursor-pointer shrink-0"
                  >
                    <Trash2 size={14} />
                    Delete job
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* ---------- Floating Animated Toast ---------- */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white border border-slate-700 rounded-2xl px-4 py-3 text-sm font-medium flex items-center gap-3 shadow-2xl"
          >
            <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            <span>{message}</span>
            <button
              onClick={() => setMessage("")}
              className="text-slate-400 hover:text-white cursor-pointer ml-1"
              aria-label="Dismiss"
            >
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Custom Delete Confirmation Modal ---------- */}
      <ConfirmModal
        open={modalState.open}
        title={modalState.title}
        description={modalState.description}
        confirmLabel={modalState.type === "user" ? "Delete user" : "Delete job"}
        onConfirm={handleConfirmDelete}
        onCancel={closeModal}
      />
    </div>
  );
}
