import { ArrowUpRight, Code2 } from "lucide-react";
import ProjectPreview from "./ProjectPreview";

export default function ProjectCard({
  project,
  showDetails = false,
  compactDescription = false,
}) {
  return (
    <article className="group flex flex-col">
      {/* Preview Frame: grayscale-to-full-color hover reveal + pixel dissolve */}
      <div
        data-cursor="VIEW"
        className="project-mask-frame relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#101010]/12 bg-[#D9D9D3] shadow-xs transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-1.5"
      >
        <div className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-[1.06]">
          <ProjectPreview variant={project.variant} title={project.title} />
        </div>

        {/* Subtle pixel-dissolve micro-grid overlay on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            backgroundImage:
              "radial-gradient(rgba(199,255,61,0.22) 1px, transparent 1px)",
            backgroundSize: "8px 8px",
            maskImage:
              "linear-gradient(120deg, transparent 20%, black 55%, transparent 90%)",
            WebkitMaskImage:
              "linear-gradient(120deg, transparent 20%, black 55%, transparent 90%)",
          }}
        />

        {/* Specular editorial sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        {/* Acid Lime project label with high-contrast Void Black text */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#C7FF3D] text-[10px] font-bold tracking-wide text-[#101010] shadow-sm opacity-95 group-hover:opacity-100 transition-all duration-300">
          {project.category}
        </span>
      </div>

      {/* Title Row */}
      <div className="mt-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-6 h-6 shrink-0 rounded-full border border-[#101010]/25 text-[10px] font-semibold text-[#101010] flex items-center justify-center group-hover:bg-[#4055F5] group-hover:border-[#4055F5] group-hover:text-white transition-colors">
            {project.indexLabel}
          </span>
          <h3 className="font-display text-sm sm:text-base font-medium text-[#101010] truncate group-hover:text-[#4055F5] transition-colors">
            {project.title}
          </h3>
        </div>

        {!showDetails && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
            className="text-neutral-500 hover:text-[#4055F5] transition-colors p-1"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>

      {/* Animated compact description for horizontal showcase */}
      {compactDescription && !showDetails && (
        <p className="mt-1.5 pl-8.5 text-xs text-neutral-600 leading-relaxed line-clamp-2 transition-colors duration-300 group-hover:text-[#101010]">
          {project.description}
        </p>
      )}

      {/* Extended Details for Projects Page */}
      {showDetails && (
        <div className="mt-2.5 pl-8.5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#C7FF3D] text-[#101010] text-[10px] font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-[#FFFFFF] text-[#292929] border border-[#D9D9D3]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#292929] leading-relaxed">
            {project.description}
          </p>

          <div className="flex items-center gap-3 pt-1">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#101010] hover:bg-[#4055F5] text-white text-xs font-medium transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#101010]/20 hover:border-[#101010] text-[#101010] text-xs font-medium transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
          </div>
        </div>
      )}
    </article>
  );
}
