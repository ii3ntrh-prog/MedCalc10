import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxCardProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
  disabled?: boolean;
}

export function CheckboxCard({ 
  id, 
  label, 
  checked, 
  onChange, 
  description,
  disabled 
}: CheckboxCardProps) {
  return (
    <div
      onClick={() => !disabled && onChange(!checked)}
      className={cn(
        "group relative flex items-start space-x-4 rounded-xl border p-4 transition-all duration-200 cursor-pointer select-none",
        checked 
          ? "bg-primary/5 border-primary shadow-md shadow-primary/5" 
          : "bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300",
        disabled && "opacity-50 cursor-not-allowed grayscale"
      )}
    >
      <div className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors",
        checked 
          ? "bg-primary border-primary text-white" 
          : "border-slate-300 bg-white group-hover:border-primary/50"
      )}>
        {checked && <Check className="h-4 w-4" strokeWidth={3} />}
      </div>
      
      <div className="space-y-1">
        <label
          htmlFor={id}
          className={cn(
            "font-medium leading-none cursor-pointer text-base",
            checked ? "text-primary-900" : "text-slate-700"
          )}
        >
          {label}
        </label>
        {description && (
          <p className="text-sm text-slate-500 font-normal">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
