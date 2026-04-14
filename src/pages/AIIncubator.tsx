import { useEffect, useState } from "react";
import AIIncubatorLayout from "@/components/AIIncubatorLayout";

const AIIncubator = () => {
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const curriculumPhases = [
    {
      id: 1,
      title: "Ideation (Problem Definition)",
      focus: "The mentee defines the problem they want to solve.",
      menteeActions: [
        "Identifies a real-world problem",
        "Defines desired outcome and success criteria",
        "Sets scope and intent",
      ],
      consultantGuidance: [
        "Refining and challenging problem clarity",
        "Correcting vague or unrealistic ideas",
        "Ensuring focus and feasibility",
      ],
      outcome: "A well-defined and validated problem statement.",
    },
    {
      id: 2,
      title: "Tools / Stack Selection",
      focus: "Choosing the right technical foundation.",
      menteeActions: [
        "Selects AI approach and tools",
        "Chooses development stack",
        "Prepares environment setup direction",
      ],
      consultantGuidance: [
        "Correcting unsuitable tool choices",
        "Ensuring alignment between stack and problem",
        "Validating feasibility and scalability",
      ],
      outcome: "A clear, approved technical stack and setup plan.",
    },
    {
      id: 3,
      title: "AI Navigation (Skills & Tool Mastery)",
      focus: "Consultant actively teaches how to work with AI tools effectively.",
      menteeActions: [
        "Learns how to use AI tools effectively",
        "Practices prompt engineering and AI workflows",
        "Applies guided exercises in real time",
        "Develops confidence in AI tool usage",
      ],
      consultantGuidance: [
        "Teaching prompt engineering techniques",
        "Demonstrating AI workflows and best practices",
        "Correcting misuse of tools and approaches",
        "Building the mentee's practical AI fluency",
      ],
      outcome: "A mentee who is capable of effectively navigating AI tools and workflows.",
    },
    {
      id: 4,
      title: "Skillgo Engine Submission (Implementation Proof)",
      focus: "The mentee independently produces and submits a working solution.",
      menteeActions: [
        "Builds and finalizes the AI solution",
        "Submits project to Skillgo Engine",
        "Generates a recruiter-ready shareable link",
        "Demonstrates applied skill through output",
      ],
      consultantGuidance: [],
      outcome: "A verified AI project on the Skillgo Engine showing real implementation capability, applied AI tool mastery, and shareable portfolio evidence for recruiters.",
      showConsultantRole: true,
    },
  ];

  return (
    <AIIncubatorLayout>
      {/* Tab Navigation */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex gap-4 border-b-2 border-slate-200">
          <button
            onClick={() => setActiveTab("home")}
            className={`pb-4 px-2 font-semibold transition-colors ${
              activeTab === "home"
                ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab("curriculum")}
            className={`pb-4 px-2 font-semibold transition-colors ${
              activeTab === "curriculum"
                ? "text-logo-gold border-b-2 border-logo-gold -mb-0.5"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            SkillGo Curriculum
          </button>
        </div>
      </div>

      {/* Home Tab Content */}
      {activeTab === "home" && (
        <section className="py-8 sm:py-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              <span className="inline-block bg-gradient-to-br from-logo-blue to-logo-gold bg-clip-text text-transparent">
                Welcome to the AI Incubator
              </span>
            </h1>
            <p className="mx-auto max-w-3xl text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
              Guide, mentor, and support students and graduates as they grow into skilled AI professionals
            </p>
          </div>
        </section>
      )}

      {/* Curriculum Tab Content */}
      {activeTab === "curriculum" && (
        <section className="py-8 sm:py-12">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">SkillGo Curriculum</h2>

            {curriculumPhases.map((phase) => (
              <div
                key={phase.id}
                className="rounded-lg border-2 border-logo-gold/20 bg-gradient-to-br from-white to-logo-gold/5 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-logo-blue/10 to-logo-gold/10 px-6 py-4 border-b border-logo-gold/10">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-logo-blue to-logo-gold flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {phase.id}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900">{phase.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">Focus: {phase.focus}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 py-6 space-y-6">
                  {/* Mentee Actions */}
                  <div>
                    <h4 className="text-sm font-bold text-logo-blue uppercase tracking-wide mb-3">Mentee does:</h4>
                    <ul className="space-y-2">
                      {phase.menteeActions.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-2 h-2 rounded-full bg-logo-blue mt-2 flex-shrink-0" />
                          <span className="text-sm text-slate-700">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Consultant Guidance */}
                  {phase.consultantGuidance.length > 0 && (
                    <div>
                      <h4 className="text-sm font-bold text-logo-gold uppercase tracking-wide mb-3">
                        Consultant guides by:
                      </h4>
                      <ul className="space-y-2">
                        {phase.consultantGuidance.map((guidance, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="w-2 h-2 rounded-full bg-logo-gold mt-2 flex-shrink-0" />
                            <span className="text-sm text-slate-700">{guidance}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Consultant Role for Phase 4 */}
                  {phase.showConsultantRole && (
                    <div>
                      <h4 className="text-sm font-bold text-slate-600 uppercase tracking-wide mb-3">
                        Consultant role:
                      </h4>
                      <p className="text-sm text-slate-600">None</p>
                    </div>
                  )}

                  {/* Outcome */}
                  <div className="pt-4 border-t border-logo-gold/10">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2">Outcome:</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">{phase.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </AIIncubatorLayout>
  );
};

export default AIIncubator;
