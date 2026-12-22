import { useEffect, useRef } from "react";
import { X, ArrowUpRight, ArrowRight, Code2 } from "lucide-react";
import ProjectPreview from "./ProjectPreview";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function ProjectCaseStudyModal({
  project,
  onClose,
  onNextProject,
}) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-auto rounded-3xl bg-white text-[#101010] p-6 sm:p-10 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="sticky float-right top-0 w-9 h-9 rounded-full border border-neutral-200 bg-white flex items-center justify-center text-neutral-500 hover:text-[#101010] hover:border-neutral-400 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-[11px] uppercase tracking-[0.2em] text-[#4055F5] font-semibold">
          Case Study {project.indexLabel} • {project.category}
        </span>

        <h2
          id="case-study-title"
          className="mt-2 font-display text-2xl sm:text-4xl font-medium tracking-tight"
        >
          {project.title}
        </h2>

        <div className="mt-3 flex flex-wrap gap-4 text-xs text-neutral-500">
          <span>Role: {project.role}</span>
          <span>•</span>
          <span>Year: {project.year}</span>
        </div>

        {/* Preview */}
        <div className="mt-6 aspect-[16/9] w-full rounded-2xl overflow-hidden border border-neutral-200">
          <ProjectPreview variant={project.variant} title={project.title} />
        </div>

        {/* Overview, Process, Challenges & Solutions */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Overview
            </h3>
            <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
              {project.caseStudy?.overview || project.description}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Design &amp; Dev Process
            </h3>
            <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
              {project.caseStudy?.process}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Challenge
            </h3>
            <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
              {project.caseStudy?.challenge}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Solution
            </h3>
            <p className="mt-2 text-sm text-neutral-700 leading-relaxed">
              {project.caseStudy?.solution}
            </p>
          </div>
        </div>

        {/* Interactive Before/After Comparison */}
        <div className="mt-8 pt-6 border-t border-neutral-200">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-neutral-400 mb-3">
            Structure to Final Polish
          </h3>
          <BeforeAfterSlider />
        </div>

        {/* Actions & Next Project Navigation */}
        <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#101010] hover:bg-[#4055F5] text-white text-xs font-medium transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-200 hover:border-[#101010] text-xs font-medium transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onNextProject}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2F2F2] hover:bg-[#4055F5] hover:text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <span>Next Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
