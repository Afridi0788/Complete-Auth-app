import { Shield, Zap, Lock, Fingerprint, ChevronRight, Cpu, ScanFace } from 'lucide-react';
import { motion } from 'framer-motion';

function AuthHomePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-cyan-500/30 transition-colors duration-300 overflow-hidden">
      
      {/* Navigation
      <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xl tracking-tighter">
            <ScanFace className="w-6 h-6" />
            <span>NEXUS_AUTH</span>
          </div>
          <div className="flex gap-4">
            <button className="text-sm font-medium hover:text-cyan-400 transition-colors">Documentation</button>
            <button className="text-sm font-medium hover:text-cyan-400 transition-colors">Pricing</button>
          </div>
          <div className="flex gap-4">
            <button className="px-4 py-2 text-sm font-medium border border-white/20 rounded-md hover:bg-white/5 transition-all">
              Sign In
            </button>
            <button className="px-4 py-2 text-sm font-medium bg-cyan-500 text-black rounded-md hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all">
              Get API Keys
            </button>
          </div>
        </div>
      </nav> */}

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Futuristic Background Glow - Animated */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5] 
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-400/20 dark:bg-cyan-600/20 rounded-full blur-[120px] pointer-events-none" 
        />
        
        <div className="max-w-4xl mx-auto text-center relative z-10 mt-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse" />
            System v2.0 Online
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-slate-300 dark:to-slate-600 bg-clip-text text-transparent"
          >
            Identity verification for the <br /> next generation.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Secure, frictionless, and lightning-fast authentication infrastructure. Built to handle millions of requests with military-grade encryption and a sub-millisecond response time.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="w-full sm:w-auto px-8 py-3 bg-cyan-500 text-white dark:text-black font-semibold rounded-md hover:bg-cyan-600 dark:hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 transition-all">
              Start Integrating <ChevronRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/50 text-slate-700 dark:text-white font-semibold rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
              <Cpu className="w-4 h-4" /> View Documentation
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-slate-100/50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-white/5 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Engineered for Performance</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl">Everything you need to secure your application, from biometric logins to advanced MFA, packaged in a streamlined API.</p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950/50 hover:border-cyan-500/50 transition-colors group relative overflow-hidden shadow-sm dark:shadow-none"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Zap className="w-10 h-10 text-cyan-600 dark:text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">High-Speed Processing</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Optimized routing and distributed databases ensure authentication checks execute in single-digit milliseconds.</p>
            </motion.div>
            
            {/* Feature 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950/50 hover:border-purple-500/50 transition-colors group relative overflow-hidden shadow-sm dark:shadow-none"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Shield className="w-10 h-10 text-purple-600 dark:text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Adaptive Security</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Machine learning algorithms analyze login patterns to detect and block malicious actors before they breach your network.</p>
            </motion.div>
            
            {/* Feature 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-950/50 hover:border-emerald-500/50 transition-colors group relative overflow-hidden shadow-sm dark:shadow-none"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Fingerprint className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-slate-900 dark:text-white">Passwordless Ready</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">Native support for Passkeys, WebAuthn, and biometric hardware layers to drop reliance on traditional passwords.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Developer Experience Section */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Drop-in integration for modern stacks.</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              NEXUS_AUTH provides official SDKs for React, Next.js, Node, Java, and Spring Boot. Our pre-built components match your UI effortlessly.
            </p>
            <ul className="space-y-4 text-sm font-medium text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-3"><Lock className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> OAuth2.0 & OIDC Compliant</li>
              <li className="flex items-center gap-3"><Lock className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> Granular RBAC (Role-Based Access)</li>
              <li className="flex items-center gap-3"><Lock className="w-5 h-5 text-cyan-600 dark:text-cyan-400" /> Custom JWT generation</li>
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30, rotate: 2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full bg-slate-900 dark:bg-black rounded-xl border border-slate-800 p-4 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-slate-400 font-mono ml-2">app/login/page.tsx</span>
            </div>
            <pre className="text-sm font-mono text-cyan-200 overflow-x-auto">
              <code>
{`import { AuthProvider, LoginForm } from '@nexus/auth-react';

export default function Login() {
  return (
    <AuthProvider clientId="nx_abc123">
      <div className="grid place-items-center">
        <LoginForm 
          theme="system"
          mfaEnabled={true}
          onSuccess={(token) => route('/dashboard')}
        />
      </div>
    </AuthProvider>
  );
}`}
              </code>
            </pre>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-100 dark:to-cyan-950/20 transition-colors duration-300" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-4xl font-bold mb-6 text-slate-900 dark:text-white">Ready to upgrade your infrastructure?</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
            Join thousands of developers building secure applications. Get up and running in less than 5 minutes.
          </p>
          <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-black font-bold rounded-md hover:bg-slate-800 dark:hover:bg-slate-200 shadow-xl dark:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all">
            Create Free Account
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-950 py-12 px-6 text-sm text-slate-600 dark:text-slate-500 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-slate-800 dark:text-slate-300 font-bold">
            <ScanFace className="w-5 h-5" /> NEXUS_AUTH
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Github</a>
            <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Twitter</a>
            <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Privacy Policy</a>
          </div>
          <p>© 2026 Nexus Authentication Inc.</p>
        </div>
      </footer>
    </div>
  );
};

export default AuthHomePage;