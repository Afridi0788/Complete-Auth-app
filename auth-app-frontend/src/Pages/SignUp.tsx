"use client"; // Required if you are using Next.js App Router

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Key, User, ArrowRight, ScanFace, CheckCircle2Icon } from 'lucide-react';
import { toast } from 'react-hot-toast';

import type RegistrationData from '../models/RegisterData';
import { registerUser } from '../Services/AuthService';
import { useNavigate } from 'react-router';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';
import OAuth2Buttons from '@/components/OAuth2Buttons';

export default function Signup() {
  const [data, setData] = useState<RegistrationData>({
    name: '',
    email: '',
    password: '',
  });


  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const navigate = useNavigate();

  // Handle input changes
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setData(value => ({
      ...value,
      [event.target.name]: event.target.value
    }));
  }

  // Handle form submission
  const handleFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log("Form submitted with data:", data);

    // Validation
    if (data.name.trim() === '') {
      toast.error("Name is required");
      return;
    }
    if (data.email.trim() === '') {
      toast.error("Email is required");
      return;
    }
    if (data.password.trim() === '') {
      toast.error("Password is required");
      return;
    }

    // Form submit for registration
    try {
      setLoading(true);
      const result = await registerUser(data);
      console.log("Registration successful:", result);
      toast.success("Registration successful! You can now log in.");

      setData({ name: '', email: '', password: '' });
      navigate('/login'); // Redirect to login page after successful registration

      // Optional: Clear the form after success
      // setData({ name: '', email: '', password: '' });
      
    } catch (err:any) {
      console.error(err);
       
      toast.error("Registration failed. Please try again.");
      if(err?.status === 400) {
        setError(err);
      } else {
        setError(error);
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden font-sans text-slate-900 dark:text-slate-50 transition-colors duration-300">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-400/20 dark:bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 dark:bg-emerald-900/20 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Signup Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Glow border effect */}
        <div className="absolute -inset-[1px] bg-gradient-to-b from-cyan-500/30 to-emerald-500/30 rounded-2xl blur-sm opacity-50" />
        
        <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-600 mb-4 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            >
              <ScanFace className="w-6 h-6 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
              Initialize Protocol
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Create your secure agent identity profile.
            </p>
          </div>

          <form onSubmit={handleFormSubmit}>
            {/* Name Field */}
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }} className="space-y-2 mb-4">
              <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Agent Designation
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                </div>
                <input
                  type="text"
                  id="name"
                  className="flex h-11 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm"
                  placeholder="Afridi"
                  required
                  name='name'
                  value={data.name}
                  onChange={handleInputChange}
                />
              </div>
            </motion.div>

             {/* Error Message */}
          {error && (
             <div className=" mt-4 mb-5 text-red-500 text-sm text-center">
            <Alert variant={"destructive"}> 
              <CheckCircle2Icon />
              <AlertTitle>{error?.response ? error?.response.data?.message : error?.message}</AlertTitle>
             </Alert>
          </div>
          )}

            {/* Email Field */}
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }} className="space-y-2 mb-4">
              <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Communication Link
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                </div>
                <input
                  type="email"
                  id="email"
                  className="flex h-11 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm"
                  placeholder="afridikhan4205@gmail.com"
                  required
                  name='email'
                  value={data.email}
                  onChange={handleInputChange}
                />
              </div>
            </motion.div>

            {/* Password Field */}
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }} className="space-y-2 mb-6">
              <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Master Cipher
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Key className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                </div>
                <input
                  type="password"
                  id="password"
                  className="flex h-11 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm"
                  placeholder="••••••••••••"
                  required
                  name='password'
                  value={data.password}
                  onChange={handleInputChange}
                />
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 pt-1">Must be at least 8 characters with high entropy.</p>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } }} className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center cursor-pointer justify-center w-full h-11 rounded-md bg-cyan-500 hover:bg-cyan-600 text-white dark:text-black font-semibold text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                 
                {loading ?  (<><Spinner/> Please wait</>)  : "Construct Profile"} 
                {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
              </button>
            </motion.div>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-300 dark:border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-slate-950 px-2 text-slate-500 font-medium">
                Or register via
              </span>
            </div>
          </div>

          {/* Social Logins */}
         <OAuth2Buttons/>
          
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            Already have an active profile? <a href="/login" className="font-semibold text-cyan-600 dark:text-cyan-400 hover:underline transition-colors">Authenticate here</a>
          </div>

        </div>
      </motion.div>
    </div>
  );
}