import { Stethoscope } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white/90 backdrop-blur-md border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <Stethoscope className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
              MedCalcPro
            </h1>
            <p className="text-xs text-muted-foreground font-medium hidden sm:block">
              Clinical Decision Support System
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs sm:text-sm font-semibold text-slate-700">
            Group 3 Project MED221
          </p>
          <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
            Canadian CT Head Rule
          </p>
        </div>
      </div>
    </header>
  );
}
