import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: [-10, 0, -10] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          <GraduationCap className="w-32 h-32 text-yellow-400 mx-auto mb-6" />
        </motion.div>
        <h1 className="text-5xl font-bold text-white mb-2">USTP Exchange</h1>
        <p className="text-xl text-blue-100">Architecture Student Marketplace</p>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, delay: 0.5 }}
          className="h-1 bg-yellow-400 mt-8 max-w-xs mx-auto rounded-full"
        />
      </motion.div>
    </div>
  );
}
