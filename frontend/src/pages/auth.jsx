import React from "react";
import { FcGoogle } from "react-icons/fc";
import { motion } from "framer-motion"; 
import { auth, provider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const handleGoogleAuth = async (navigate, dispatch) => {
  try {
    const response = await signInWithPopup(auth, provider);
    const user = response.user;

    const res = await axios.post("http://localhost:3000/api/auth/google", {
      name: user.displayName,
      email: user.email,
    }, { withCredentials: true });

    console.log(res.data);
  } catch (error) {
    console.error("Google Sign-In Error:", error.response?.data || error.message);
  }
};

const FeatureCard = ({ icon, title, desc, className = "" }) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    className={`
      bg-[#121212] p-8 rounded-[2.5rem] border border-white/10
      shadow-[0_20px_60px_rgba(0,0,0,0.4)]
      flex flex-col gap-3 transition-all cursor-default
      ${className}
    `}
  >
    <div className="text-3xl mb-1">{icon}</div>
    <h3 className="text-white font-bold text-xl">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">
      {desc}
    </p>
  </motion.div>
);

// --- Main Auth Component ---
function Auth() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const onGoogleAuth = () => {
    handleGoogleAuth(navigate, dispatch);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-black px-6 md:px-12 font-sans">
      
      {/* HEADER SECTION */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="
          max-w-7xl mx-auto mt-8
          rounded-3xl
          bg-black/90 backdrop-blur-xl
          border border-white/10
          px-10 py-7
          shadow-[0_25px_50px_rgba(0,0,0,0.5)]
        "
      >
        <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
          ExamNotes AI
        </h1>
        <p className="text-gray-400 text-xs mt-1 font-medium tracking-wide">
          AI-powered exam-oriented notes & revision
        </p>
      </motion.header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT: Hero Text & Call to Action */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl lg:text-8xl font-black leading-[1.05] tracking-tighter bg-gradient-to-b from-black to-gray-600 bg-clip-text text-transparent">
            Unlock Smart <br /> AI Notes
          </h1>

<motion.button onClick={onGoogleAuth}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="
              mt-12 px-10 py-5 rounded-2xl
              flex items-center gap-4
              bg-black text-white font-bold text-xl
              shadow-[0_30px_60px_rgba(0,0,0,0.3)]
              hover:bg-gray-900 transition-colors
            "
          >
            <FcGoogle size={28} />
            Continue with Google
          </motion.button>

          <div className="mt-10 space-y-4">
            <p className="max-w-md text-xl text-gray-500 leading-relaxed">
              You get <span className="font-bold text-black underline decoration-gray-300">50 FREE credits</span> to
              create exam notes, project notes, and diagrams instantly.
            </p>
            <p className="text-sm text-gray-400 font-medium">
              Start with 50 free credits • Upgrade anytime • Instant access
            </p>
          </div>
        </motion.div>

        {/* RIGHT CONTENT: The Staggered "Nav-style" Grid */}
        <motion.div 
          initial={{ opacity: 0, y: -80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 relative"
        >
          {/* Column 1 */}
          <div className="space-y-8">
            <FeatureCard 
              icon="🎁" 
              title="50 Free Credits" 
              desc="Start with 50 credits to generate notes without paying." 
            />
            <FeatureCard 
              icon="📂" 
              title="Project Notes" 
              desc="Well-structured documentation for assignments & projects." 
            />
             <FeatureCard 
              icon="📥" 
              title="Free PDF Download" 
              desc="Download clean, printable PDFs instantly." 
            />
          </div>

          {/* Column 2 (Offset Downward) */}
          <div className="space-y-8 md:mt-16">
            <FeatureCard 
              icon="📘" 
              title="Exam Notes" 
              desc="High-yield, revision-ready exam-oriented notes." 
            />
            <FeatureCard 
              icon="📊" 
              title="Charts & Graphs" 
              desc="Auto-generated diagrams, charts and flow graphs." 
            />
          </div>
        </motion.div>

      </main>
    </div>
  );
}

export default Auth;