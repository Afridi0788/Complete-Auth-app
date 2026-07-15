 
import useAuth from "@/auth/store";
import { getCurrentUser } from "@/Services/AuthService";
import { motion } from "framer-motion";
import {
  Activity,
  Code2,
  Trophy,
  Server,
  Video,
  Terminal,
  ArrowUpRight,
  Cpu,
} from "lucide-react";
import { useState } from "react";
import type { User } from "./UserProfile";
import toast from "react-hot-toast";


function UserHome() {
  const user = useAuth(state => state.user);
  const [user1,setuser1] = useState<User|null>(null);
  const GetUserData = async () => {
    
      try {
        const user1 = await getCurrentUser(user?.email);
        setuser1(user1);
        toast.success("you are able to access secured apis ");
      } catch (error) {
        console.log(error);
        toast.error("error in getting data");
      }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 p-6 md:p-8 font-sans transition-colors duration-300 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-7xl mx-auto space-y-8"
      >
        {/* Header Section */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { type: "spring", stiffness: 300, damping: 24 },
            },
          }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
              Welcome back, Afridi
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              afridikhan4205@gmail.com • System Status: Optimal
            </p>
          </div>
          <button onClick={GetUserData} className="inline-flex items-center justify-center h-10 px-4 rounded-md bg-cyan-500 hover:bg-cyan-600 text-white dark:text-black font-semibold text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)]">
             Get current User
          </button>
          <p>
            {user1?.name}
          </p>
        </motion.div>

        {/* Top Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Stat 1: Algorithm Solving */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              },
            }}
            className="p-6 rounded-xl bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-transparent opacity-50" />
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-cyan-100 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-emerald-500 flex items-center bg-emerald-500/10 px-2 py-1 rounded-full">
                +12% <ArrowUpRight className="w-3 h-3 ml-1" />
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Problems Solved
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              1,000+
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
              Codeforces & LeetCode synced
            </p>
          </motion.div>

          {/* Stat 2: Competitive Rank */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              },
            }}
            className="p-6 rounded-xl bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-transparent opacity-50" />
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <Trophy className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Global Ranking
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Rank 10
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
              Top tier in POCCE
            </p>
          </motion.div>

          {/* Stat 3: Backend Traffic */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              },
            }}
            className="p-6 rounded-xl bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-transparent opacity-50" />
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Server className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-emerald-500 flex items-center bg-emerald-500/10 px-2 py-1 rounded-full">
                99.9% Uptime
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              AI Backend Requests
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              24.5k
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
              Java/Spring Boot instances
            </p>
          </motion.div>

          {/* Stat 4: Media Processing */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              },
            }}
            className="p-6 rounded-xl bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-transparent opacity-50" />
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400">
                <Video className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Flashcuts Renders
            </p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              142
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
              Football edits processed
            </p>
          </motion.div>
        </div>

        {/* Main Dashboard Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart Placeholder */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              show: {
                opacity: 1,
                scale: 1,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              },
            }}
            className="lg:col-span-2 p-6 rounded-xl bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-sm flex flex-col min-h-[400px]"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Authentication Traffic Over Time
              </h2>
              <select className="bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm rounded-md px-3 py-1 focus:outline-none focus:ring-1 focus:ring-cyan-500">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            {/* Dummy Chart Area */}
            <div className="flex-1 w-full flex items-end justify-between gap-2 border-b border-l border-slate-200 dark:border-slate-800 pb-2 pl-2 relative">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                <div className="w-full h-px bg-slate-400 dark:bg-slate-500" />
                <div className="w-full h-px bg-slate-400 dark:bg-slate-500" />
                <div className="w-full h-px bg-slate-400 dark:bg-slate-500" />
                <div className="w-full h-px bg-slate-400 dark:bg-slate-500" />
              </div>
              {/* Bars */}
              <div className="w-full bg-cyan-500/20 hover:bg-cyan-500/40 transition-colors rounded-t-sm h-[40%]" />
              <div className="w-full bg-cyan-500/20 hover:bg-cyan-500/40 transition-colors rounded-t-sm h-[60%]" />
              <div className="w-full bg-cyan-500/40 hover:bg-cyan-500/60 transition-colors rounded-t-sm h-[45%]" />
              <div className="w-full bg-cyan-500/20 hover:bg-cyan-500/40 transition-colors rounded-t-sm h-[80%]" />
              <div className="w-full bg-cyan-500/60 hover:bg-cyan-500/80 transition-colors rounded-t-sm h-[55%] relative">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 hover:opacity-100 cursor-default">
                  Peak
                </div>
              </div>
              <div className="w-full bg-cyan-500/20 hover:bg-cyan-500/40 transition-colors rounded-t-sm h-[30%]" />
              <div className="w-full bg-cyan-500 border border-cyan-400 rounded-t-sm h-[90%] shadow-[0_0_15px_rgba(6,182,212,0.5)]" />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-2 px-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 20 },
              show: {
                opacity: 1,
                x: 0,
                transition: { type: "spring", stiffness: 300, damping: 24 },
              },
            }}
            className="p-6 rounded-xl bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">
              Recent System Activity
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4 relative">
                <div className="w-px h-full bg-slate-200 dark:bg-slate-800 absolute left-[15px] top-8" />
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center border border-blue-200 dark:border-blue-800 shrink-0 z-10">
                  <Terminal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Problem Setter Updated
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    New test cases added for CODERED 2026 algorithmic challenge.
                  </p>
                  <span className="text-[10px] text-slate-400 mt-2 block">
                    2 hours ago
                  </span>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="w-px h-full bg-slate-200 dark:bg-slate-800 absolute left-[15px] top-8" />
                <div className="w-8 h-8 rounded-full bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center border border-cyan-200 dark:border-cyan-800 shrink-0 z-10">
                  <Activity className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Competition Results
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Secured Rank 23 out of 283 in CODEFT 6.0.
                  </p>
                  <span className="text-[10px] text-slate-400 mt-2 block">
                    Yesterday, 14:30
                  </span>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="w-px h-full bg-slate-200 dark:bg-slate-800 absolute left-[15px] top-8" />
                <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center border border-orange-200 dark:border-orange-800 shrink-0 z-10">
                  <Video className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Flashcuts Upload
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Lionel Messi 4K edit rendering completed and published.
                  </p>
                  <span className="text-[10px] text-slate-400 mt-2 block">
                    Yesterday, 09:15
                  </span>
                </div>
              </div>

              <div className="flex gap-4 relative">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-200 dark:border-emerald-800 shrink-0 z-10">
                  <Cpu className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    Backend Deployment
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Spring AI node scaled up successfully.
                  </p>
                  <span className="text-[10px] text-slate-400 mt-2 block">
                    July 12, 2026
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default UserHome;
