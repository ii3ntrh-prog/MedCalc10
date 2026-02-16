import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface RiskCardProps {
  level: "High" | "Medium" | "Low";
  criteria: string[];
}

export function RiskCard({ level, criteria }: RiskCardProps) {
  const getStyles = () => {
    switch (level) {
      case "High":
        return {
          bg: "bg-red-50 border-red-200",
          text: "text-red-900",
          icon: <ShieldAlert className="w-12 h-12 text-red-600" />,
          title: "High Risk",
          desc: "CT Scan Recommended",
          accent: "bg-red-600"
        };
      case "Medium":
        return {
          bg: "bg-orange-50 border-orange-200",
          text: "text-orange-900",
          icon: <AlertCircle className="w-12 h-12 text-orange-600" />,
          title: "Medium Risk",
          desc: "CT Scan Recommended",
          accent: "bg-orange-500"
        };
      case "Low":
        return {
          bg: "bg-green-50 border-green-200",
          text: "text-green-900",
          icon: <CheckCircle className="w-12 h-12 text-green-600" />,
          title: "Low Risk",
          desc: "CT Scan Not Required",
          accent: "bg-green-600"
        };
    }
  };

  const styles = getStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-2xl border-2 p-6 shadow-lg medical-shadow relative overflow-hidden",
        styles.bg
      )}
    >
      <div className={cn("absolute top-0 left-0 w-2 h-full", styles.accent)} />
      
      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10 pl-4">
        <div className="p-4 bg-white rounded-full shadow-sm shrink-0">
          {styles.icon}
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h3 className={cn("text-2xl font-bold font-display mb-1", styles.text)}>
            {styles.title}
          </h3>
          <p className={cn("text-lg font-medium opacity-90", styles.text)}>
            {styles.desc}
          </p>
        </div>
      </div>

      {criteria.length > 0 && (
        <div className="mt-6 pl-4 border-t border-black/5 pt-4">
          <p className={cn("text-sm font-semibold mb-2 uppercase tracking-wider opacity-70", styles.text)}>
            Criteria Met:
          </p>
          <ul className="space-y-1">
            {criteria.map((c, i) => (
              <li key={i} className={cn("flex items-start gap-2 text-sm", styles.text)}>
                <Info className="w-4 h-4 mt-0.5 shrink-0 opacity-70" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
