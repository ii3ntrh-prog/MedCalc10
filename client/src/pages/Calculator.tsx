import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, RotateCcw, Save, Activity, Skull, Brain, Calendar } from "lucide-react";
import { Header } from "@/components/Header";
import { CheckboxCard } from "@/components/CheckboxCard";
import { RiskCard } from "@/components/RiskCard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCreateAssessment } from "@/hooks/use-assessments";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// --- Data Types ---
type RiskLevel = "High" | "Medium" | "Low";

interface Criterion {
  id: string;
  label: string;
  risk: "High" | "Medium";
  group: string;
}

const CRITERIA: Criterion[] = [
  // High Risk Factors
  { id: "gcs", label: "GCS score < 15 at 2 hours after injury", risk: "High", group: "High Risk Factors" },
  { id: "fracture", label: "Suspected open or depressed skull fracture", risk: "High", group: "High Risk Factors" },
  { id: "basal", label: "Any sign of basal skull fracture", risk: "High", group: "High Risk Factors" },
  { id: "vomiting", label: "Vomiting ≥ 2 episodes", risk: "High", group: "High Risk Factors" },
  { id: "age", label: "Age ≥ 65 years", risk: "High", group: "High Risk Factors" },

  // Medium Risk Factors
  { id: "amnesia", label: "Amnesia before impact > 30 minutes", risk: "Medium", group: "Medium Risk Factors" },
  { id: "mechanism", label: "Dangerous mechanism of injury", risk: "Medium", group: "Medium Risk Factors" },
];

export default function Calculator() {
  const { toast } = useToast();
  const createAssessment = useCreateAssessment();

  // --- State ---
  const [inclusions, setInclusions] = useState({
    minorHeadInjury: false,
    gcs13to15: false,
  });

  const [exclusions, setExclusions] = useState({
    under16: false,
    bloodThinners: false,
    seizure: false,
  });

  const [selectedCriteria, setSelectedCriteria] = useState<Set<string>>(new Set());
  const [isCalculated, setIsCalculated] = useState(false);
  const [result, setResult] = useState<{ level: RiskLevel; criteria: string[] } | null>(null);

  // --- Derived State ---
  const isInclusionMet = inclusions.minorHeadInjury && inclusions.gcs13to15;
  const isExcluded = exclusions.under16 || exclusions.bloodThinners || exclusions.seizure;
  const canCalculate = isInclusionMet && !isExcluded;

  // --- Handlers ---
  const toggleCriterion = (id: string) => {
    const next = new Set(selectedCriteria);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedCriteria(next);
    setIsCalculated(false); // Reset calculation if inputs change
  };

  const calculateRisk = () => {
    let level: RiskLevel = "Low";
    const metCriteriaLabels: string[] = [];

    // Check High Risk
    const highRiskMet = CRITERIA.filter(c => c.risk === "High" && selectedCriteria.has(c.id));
    if (highRiskMet.length > 0) {
      level = "High";
      highRiskMet.forEach(c => metCriteriaLabels.push(c.label));
    } 
    // Check Medium Risk
    else {
      const mediumRiskMet = CRITERIA.filter(c => c.risk === "Medium" && selectedCriteria.has(c.id));
      if (mediumRiskMet.length > 0) {
        level = "Medium";
        mediumRiskMet.forEach(c => metCriteriaLabels.push(c.label));
      }
    }

    setResult({ level, criteria: metCriteriaLabels });
    setIsCalculated(true);

    // Scroll to result
    setTimeout(() => {
      document.getElementById("result-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSave = () => {
    if (!result) return;
    
    createAssessment.mutate({
      riskLevel: result.level,
      criteriaMet: result.criteria,
      gcsScore: selectedCriteria.has("gcs") ? 14 : 15, // Simplified assumption for demo
      patientId: `PT-${Math.floor(Math.random() * 10000)}`
    }, {
      onSuccess: () => {
        toast({
          title: "Assessment Saved",
          description: "Patient record has been updated successfully.",
        });
      },
      onError: () => {
        toast({
          variant: "destructive",
          title: "Save Failed",
          description: "Could not save the assessment.",
        });
      }
    });
  };

  const handleReset = () => {
    setSelectedCriteria(new Set());
    setIsCalculated(false);
    setResult(null);
    setInclusions({ minorHeadInjury: false, gcs13to15: false });
    setExclusions({ under16: false, bloodThinners: false, seizure: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        
        {/* Intro Section */}
        <div className="text-center space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">
              Canadian CT Head Rule
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              A highly sensitive clinical decision rule for the use of CT of the head in patients with minor head injury.
            </p>
          </motion.div>
        </div>

        {/* Phase 1: Eligibility */}
        <Card className="border-0 shadow-lg ring-1 ring-slate-900/5">
          <CardHeader className="border-b bg-white/50 backdrop-blur-sm rounded-t-xl">
            <CardTitle className="flex items-center gap-2 text-xl text-primary">
              <Activity className="w-5 h-5" />
              Eligibility Check
            </CardTitle>
            <CardDescription>
              Confirm the patient meets the criteria for this rule.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-8">
            
            {/* Inclusion */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                Inclusion Criteria
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <CheckboxCard
                  id="inc-1"
                  label="Minor Head Injury"
                  description="Witnessed loss of consciousness, amnesia, or disorientation."
                  checked={inclusions.minorHeadInjury}
                  onChange={(c) => setInclusions(prev => ({ ...prev, minorHeadInjury: c }))}
                />
                <CheckboxCard
                  id="inc-2"
                  label="GCS Score 13-15"
                  description="Initial Glasgow Coma Scale assessment."
                  checked={inclusions.gcs13to15}
                  onChange={(c) => setInclusions(prev => ({ ...prev, gcs13to15: c }))}
                />
              </div>
            </div>

            {/* Exclusion */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                Exclusion Criteria
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <CheckboxCard
                  id="exc-1"
                  label="Age < 16 Years"
                  checked={exclusions.under16}
                  onChange={(c) => setExclusions(prev => ({ ...prev, under16: c }))}
                />
                <CheckboxCard
                  id="exc-2"
                  label="Blood Thinners"
                  description="Or bleeding disorder"
                  checked={exclusions.bloodThinners}
                  onChange={(c) => setExclusions(prev => ({ ...prev, bloodThinners: c }))}
                />
                <CheckboxCard
                  id="exc-3"
                  label="Seizure"
                  description="After injury"
                  checked={exclusions.seizure}
                  onChange={(c) => setExclusions(prev => ({ ...prev, seizure: c }))}
                />
              </div>
            </div>

            {/* Warning Alert */}
            <AnimatePresence>
              {isExcluded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="rounded-lg bg-red-50 border border-red-200 p-4 flex gap-3 text-red-900">
                    <AlertTriangle className="w-5 h-5 shrink-0 text-red-600" />
                    <p className="text-sm font-medium">
                      This rule is NOT applicable if any exclusion criteria are met. Clinical judgment is required.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </CardContent>
        </Card>

        {/* Phase 2: Assessment Criteria */}
        <AnimatePresence>
          {canCalculate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <Card className="border-0 shadow-lg ring-1 ring-slate-900/5 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-1" />
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Brain className="w-6 h-6 text-primary" />
                    Clinical Assessment
                  </CardTitle>
                  <CardDescription>
                    Select all criteria that apply to the patient.
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="p-6 space-y-8">
                  
                  {/* High Risk Group */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 p-2 bg-red-50 text-red-700 rounded-lg">
                      <Skull className="w-4 h-4" />
                      High Risk Factors (Neurosurgical Intervention)
                    </h3>
                    <div className="grid gap-3">
                      {CRITERIA.filter(c => c.risk === "High").map(criterion => (
                        <CheckboxCard
                          key={criterion.id}
                          id={criterion.id}
                          label={criterion.label}
                          checked={selectedCriteria.has(criterion.id)}
                          onChange={() => toggleCriterion(criterion.id)}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Medium Risk Group */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 p-2 bg-orange-50 text-orange-700 rounded-lg">
                      <Activity className="w-4 h-4" />
                      Medium Risk Factors (Brain Injury on CT)
                    </h3>
                    <div className="grid gap-3">
                      {CRITERIA.filter(c => c.risk === "Medium").map(criterion => (
                        <CheckboxCard
                          key={criterion.id}
                          id={criterion.id}
                          label={criterion.label}
                          checked={selectedCriteria.has(criterion.id)}
                          onChange={() => toggleCriterion(criterion.id)}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 flex justify-end">
                    <Button 
                      size="lg" 
                      onClick={calculateRisk}
                      className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 text-lg shadow-lg shadow-blue-500/25 rounded-xl transition-all hover:scale-105 active:scale-95"
                    >
                      Calculate Risk
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 3: Results */}
        <AnimatePresence>
          {isCalculated && result && (
            <motion.div
              id="result-section"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 pb-20"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-px bg-slate-200 flex-1" />
                <span className="text-sm font-medium text-slate-400 uppercase tracking-widest">Assessment Result</span>
                <div className="h-px bg-slate-200 flex-1" />
              </div>

              <RiskCard level={result.level} criteria={result.criteria} />

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={handleReset}
                  className="rounded-xl border-2 hover:bg-slate-50 text-slate-600 gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Start Over
                </Button>
                
                <Button 
                  size="lg"
                  onClick={handleSave}
                  disabled={createAssessment.isPending}
                  className="rounded-xl bg-slate-900 text-white hover:bg-slate-800 gap-2"
                >
                  <Save className="w-4 h-4" />
                  {createAssessment.isPending ? "Saving..." : "Save to History"}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
