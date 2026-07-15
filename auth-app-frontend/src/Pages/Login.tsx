import useAuth from '@/auth/store';
import OAuth2Buttons from '@/components/OAuth2Buttons';
import { Alert, AlertTitle } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';
import type LoginData from '@/models/LoginData';
import { LoginUser } from '@/Services/AuthService';
import { motion } from 'framer-motion';
import { Mail, Key, ArrowRight, ScanFace, CheckCircle2Icon } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';


export default function Login() {

   const [loginData, setLoginData] = useState<LoginData>({
    email: '',
    password: ''
   });
  
  const [Loading, setLoading] = useState<boolean>(false);

  const [error, setError] = useState<any>(null);

  const navigate = useNavigate();
  const login =useAuth((state) => state.login);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    

    
      
    
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);


     // validation logic can be added here if needed

    if (loginData.email.trim() === "") {
      toast.error("Email is required");
      return;
    }
    if (loginData.password.trim() === "") {
      toast.error("Password is required");
      return;
    }

    //server call for login
    //  console.log(loginData);
    try {
      setLoading(true);
      // const userInfo = await LoginUser(loginData);

      //Login function : useAuth
     await login(loginData);
      toast.success("Login successful!");
      // console.log("User info:", userInfo);

      navigate('/dashboard'); // Redirect to user home page after successful login


      // save the current user  logged in informations
      // localStorage



      
    } catch (error) {
      console.log("Login error:", error);
      setError(error);
    }finally {
      setLoading(false);
    }



  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 relative overflow-hidden font-sans text-slate-900 dark:text-slate-50 transition-colors duration-300">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-400/20 dark:bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-900/20 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Login Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Glow border effect */}
        <div className="absolute -inset-[1px] bg-gradient-to-b from-cyan-500/30 to-purple-500/30 rounded-2xl blur-sm opacity-50" />
        
        <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border border-slate-200/50 dark:border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-4 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              <ScanFace className="w-6 h-6 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold tracking-tight mb-2 bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
              Access Nexus
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Authenticate to securely enter the mainframe.
            </p>
          </div>

          {/* Error Message */}
          {error && (
             <div className=" mt-4 mb-5 text-red-500 text-sm text-center">
            <Alert variant={"destructive"}> 
              <CheckCircle2Icon />
              <AlertTitle>{error?.response?.data?.message}</AlertTitle>
             </Alert>
          </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Email 
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                </div>
                <input
                  type="email"
                  id="email"
                  className="flex h-11 w-full rounded-md border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-10 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm"
                  placeholder="agent@nexus.io"
                  required
                  name='email'
                  value={loginData.email}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Password  
                </label>
                <a href="#" className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline">
                  Forgot Password?
                </a>
              </div>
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
                  value={loginData.password}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex items-center cursor-pointer justify-center w-full h-11 rounded-md bg-cyan-500 hover:bg-cyan-600 text-white dark:text-black font-semibold text-sm transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] mt-2"
            >
              {Loading ? (<><Spinner/> Please wait</>) : "Login"}
               <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-300 dark:border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-slate-950 px-2 text-slate-500 font-medium">
                Or  Continue Via
              </span>
            </div>
          </div>

          {/* OAuth2  Logins */}
          <OAuth2Buttons/>
          
          <div className="mt-6 text-center text-xs text-slate-500">
            By continuing, you agree to our <a href="#" className="underline hover:text-cyan-500 transition-colors">Terms of Service</a> and <a href="#" className="underline hover:text-cyan-500 transition-colors">Privacy Policy</a>.
          </div>

        </div>
      </motion.div>
    </div>
  );
}