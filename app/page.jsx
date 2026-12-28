"use client";

import { useState } from "react";
import { usePortfolioAnalytics } from "./hooks/usePortfolioAnalytics";
import { AnalyticsNotice } from "./components/AnalyticsNotice";
import { RESUME_DATA } from "./data/resume-data";
import { ProjectModal } from "./components/ProjectModal";
import { StudioHeader } from "./components/sections/studio/StudioHeader";
import { StudioIntro } from "./components/sections/studio/StudioIntro";
import { StudioWork } from "./components/sections/studio/StudioWork";
import { SkillsSection } from "./components/sections/SkillsSection";
import { StudioAbout } from "./components/sections/studio/StudioAbout";
import { StudioNavigation } from "./components/sections/studio/StudioNavigation";
import "./styles/animations.css";
import "./styles/case-studies.css";
import "./styles/case-study-gallery.css";
import "./styles/studio-home.css";
import "./styles/studio-motion.css";
import "./styles/studio-practice.css";
import "./styles/studio-reading.css";
import "./styles/sls-reading.css";
import "./styles/sls-story.css";
import "./styles/sls-profile-process.css";
import "./styles/sls-profile-update.css";
import "./styles/sls-workflows.css";
import "./styles/sls-scroll-motion.css";
import "./styles/surfguard.css";
import "./styles/member-join.css";
import "./styles/product-themes.css";

export default function Portfolio() {
  const [project, setProject] = useState(null);
  // Keep only the selection so an open case follows edits to the project data.
  const openProject = (id) => setProject({ id });
  const activeProject = project && RESUME_DATA.projects.find(item => item.id === project.id);
  const analytics = usePortfolioAnalytics(activeProject?.id);
  return (
    <>
      <div className="studio-portfolio">
        <StudioHeader />
        {!activeProject && analytics.needsChoice && <AnalyticsNotice choose={analytics.choose} />}
        <main>
          <StudioIntro />
          <StudioWork onSelect={openProject} paused={Boolean(activeProject)} />
          <SkillsSection />
          <StudioAbout />
        </main>
        <StudioNavigation />
      </div>
      {activeProject && <div className="portfolio-home">
        <ProjectModal key={activeProject.id} project={activeProject} onSelect={openProject} onClose={() => setProject(null)} />
      </div>}
    </>
  );
}
