import React, { type ReactElement } from "react";
import { motion } from "framer-motion";
import {
  User as UserIcon,
  Mail,
  Key,
  Image as ImageIcon,
  Calendar,
  Shield,
  Activity,
  Save,
  X,
  Edit3,
  Fingerprint,
  Database,
} from "lucide-react";

export interface User {
  id: string;
  name?: string;
  email: string;
  password: string;
  image?: string;
  createdAt?: string;
  updatedAt?: string;
  enabled: boolean;
  provider: string;
}

export default function UserProfile({
  user = {
    id: "nx_8f92a1b",
    name: "Afridi",
    email: "afridikhan4205@gmail.com",
    password: "••••••••••••",
    image: "",
    createdAt: "2026-01-15T08:30:00Z",
    updatedAt: "2026-07-14T21:44:36Z",
    enabled: true,
    provider: "github",
  },
}: {
  user?: User;
}): ReactElement {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 p-6 md:p-8 font-sans transition-colors duration-300 relative overflow-hidden flex justify-center items-start pt-20">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* 
        Hidden Checkbox for State-Free Toggling 
        Checking this box switches the UI from View Mode to Edit Mode using Tailwind 'peer' classes
      */}
      <input type="checkbox" id="edit-toggle" className="peer hidden" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          type: "spring",
          stiffness: 300,
          damping: 24,
        }}
        className="w-full max-w-3xl relative"
      >
        {/* Glow border effect */}
        <div className="absolute -inset-[1px] bg-gradient-to-b from-cyan-500/30 to-purple-500/30 rounded-2xl blur-sm opacity-50" />

        <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl shadow-2xl relative overflow-hidden">
          {/* Cover Banner */}
          <div className="h-32 w-full bg-gradient-to-r from-slate-800 to-slate-900 dark:from-black dark:to-slate-900 relative border-b border-slate-200/50 dark:border-white/10">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
          </div>

          <div className="p-8 pt-0 relative">
            {/* Avatar & Top Actions */}
            <div className="flex justify-between items-end -mt-12 mb-8">
              <div className="relative group">
                <div className="w-24 h-24 rounded-xl bg-slate-100 dark:bg-slate-900 border-4 border-white dark:border-slate-950 flex items-center justify-center shadow-lg overflow-hidden">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-10 h-10 text-slate-400" />
                  )}
                </div>
                {/* Status Indicator */}
                <div
                  className={`absolute -bottom-2 -right-2 w-6 h-6 rounded-full border-4 border-white dark:border-slate-950 flex items-center justify-center ${user.enabled ? "bg-emerald-500" : "bg-red-500"}`}
                >
                  <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                </div>
              </div>

              {/* View Mode Actions (Hidden when editing) */}
              <div className="block peer-checked:hidden">
                <label
                  htmlFor="edit-toggle"
                  className="cursor-pointer inline-flex items-center justify-center h-10 px-4 rounded-md bg-cyan-500 hover:bg-cyan-600 text-white dark:text-black font-semibold text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]"
                >
                  <Edit3 className="w-4 h-4 mr-2" /> Modify Profile
                </label>
              </div>
            </div>

            {/* ========================================= */}
            {/* VIEW MODE UI (Hidden when checkbox is checked) */}
            {/* ========================================= */}
            <div className="block peer-checked:hidden space-y-8">
              {/* Core Identity */}
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {user.name || "Unknown Agent"}
                </h1>
                <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mt-1 flex items-center gap-2">
                  <Fingerprint className="w-4 h-4" /> ID: {user.id}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Details Card 1 */}
                <div className="p-5 rounded-xl border border-slate-100 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-900/30 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Authentication Data
                  </h3>

                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Email Address</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Password</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        ••••••••••••
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Provider</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white capitalize">
                        {user.provider}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Details Card 2 */}
                <div className="p-5 rounded-xl border border-slate-100 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-900/30 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    System Metadata
                  </h3>

                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Account Status</p>
                      <p
                        className={`text-sm font-medium ${user.enabled ? "text-emerald-500" : "text-red-500"}`}
                      >
                        {user.enabled ? "Active & Enabled" : "Suspended"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Created At</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Database className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500">Last Updated</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {user.updatedAt
                          ? new Date(user.updatedAt).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================= */}
            {/* EDIT MODE UI (Visible when checkbox is checked) */}
            {/* ========================================= */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                console.log("Profile updated");
              }}
              className="hidden peer-checked:block space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-cyan-500" /> Edit Configuration
                </h2>
                <div className="text-xs font-mono text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded">
                  ID: {user.id} (Read-Only)
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Editable Fields */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="edit-name"
                      className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                    >
                      Display Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <UserIcon className="h-4 w-4 text-slate-400" />
                      </div>
                      <input
                        type="text"
                        id="edit-name"
                        defaultValue={user.name}
                        className="flex h-10 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="edit-email"
                      className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                    >
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-4 w-4 text-slate-400" />
                      </div>
                      <input
                        type="email"
                        id="edit-email"
                        defaultValue={user.email}
                        className="flex h-10 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="edit-password"
                      className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                    >
                      New Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Key className="h-4 w-4 text-slate-400" />
                      </div>
                      <input
                        type="password"
                        id="edit-password"
                        placeholder="Leave blank to keep current"
                        className="flex h-10 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="edit-image"
                      className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                    >
                      Avatar URL
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <ImageIcon className="h-4 w-4 text-slate-400" />
                      </div>
                      <input
                        type="text"
                        id="edit-image"
                        defaultValue={user.image}
                        placeholder="https://..."
                        className="flex h-10 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="edit-provider"
                      className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                    >
                      Provider
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Shield className="h-4 w-4 text-slate-400" />
                      </div>
                      <select
                        id="edit-provider"
                        defaultValue={user.provider}
                        className="flex h-10 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 appearance-none"
                      >
                        <option value="credentials">Credentials</option>
                        <option value="google">Google</option>
                        <option value="github">GitHub</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                      Account Status
                    </label>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={user.enabled}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                      <span className="ml-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                        Enable Account
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Form Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/50">
                <label
                  htmlFor="edit-toggle"
                  className="cursor-pointer inline-flex items-center justify-center h-10 px-6 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-700 dark:text-white font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex-1 md:flex-none"
                >
                  <X className="w-4 h-4 mr-2" /> Cancel
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center h-10 px-8 rounded-md bg-cyan-500 hover:bg-cyan-600 text-white dark:text-black font-semibold text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] flex-1 md:flex-none"
                >
                  <Save className="w-4 h-4 mr-2" /> Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
