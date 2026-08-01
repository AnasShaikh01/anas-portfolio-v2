"use client";
import type { Project } from "./projects";
import AgentVisual from "./visuals/AgentVisual";
import ResumeVisual from "./visuals/ResumeVisual";
import DashboardVisual from "./visuals/DashboardVisual";

export default function ProjectVisual({ project }: { project: Project }) {
  switch (project.variant) {
    case "agent":
      return <AgentVisual project={project} />;
    case "resume-ai":
      return <ResumeVisual project={project} />;
    case "dashboard":
      return <DashboardVisual project={project} />;
    default:
      return <div className="h-full w-full bg-[#0A0A0C]" />;
  }
}