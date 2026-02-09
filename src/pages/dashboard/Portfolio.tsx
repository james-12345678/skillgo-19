import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

const Portfolio = () => {
  const { user } = useAuth();
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(1);

  const projects = [
    {
      id: 1,
      title: "AI Integration Study",
      description: "Neural pattern matching implementation.",
      thoughtProcess: "Research into neural architectures.",
      goal: "95% accuracy in prediction.",
      duration: "6 weeks",
      attainedResults: "Achieved 92% accuracy in testing."
    },
    {
      id: 2,
      title: "Data Privacy Audit",
      description: "Encryption review for twin storage.",
      thoughtProcess: "Stress testing encryption layers.",
      goal: "GDPR compliance.",
      duration: "4 weeks",
      attainedResults: "Zero high-risk vulnerabilities found."
    }
  ];

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-2xl font-bold">My Portfolio</h1>
        <p className="text-slate-500">{user?.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h2 className="font-semibold text-slate-400 uppercase text-xs tracking-wider">My Projects</h2>
          <div className="space-y-2">
            {projects.map((project) => (
              <button
                key={project.id}
                onClick={() => setSelectedProjectId(project.id)}
                className={`w-full text-left p-3 rounded-lg text-sm font-medium transition-colors ${
                  selectedProjectId === project.id
                    ? "bg-slate-100 text-logo-teal"
                    : "hover:bg-slate-50 text-slate-600"
                }`}
              >
                {project.title}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          {selectedProject ? (
            <div className="space-y-10">
              <div>
                <h2 className="text-xl font-bold">{selectedProject.title}</h2>
                <p className="text-slate-500">{selectedProject.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400">Goal</label>
                  <p className="text-sm text-slate-600">
                    {selectedProject.goal}
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400">Duration</label>
                  <p className="text-sm text-slate-600">
                    {selectedProject.duration}
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400">Results</label>
                  <p className="text-sm text-slate-600">
                    {(selectedProject as any).attainedResults}
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400">Thought Process</label>
                  <p className="text-sm text-slate-600">
                    {selectedProject.thoughtProcess}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-slate-400 text-sm">Select a project to view details.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
