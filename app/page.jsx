"use client";

import { useState } from "react";
import { RESUME_DATA } from "./data/resume-data";
import { ProjectModal } from "./components/ProjectModal";
import { StudioHeader } from "./components/sections/studio/StudioHeader";
import { StudioIntro } from "./components/sections/studio/StudioIntro";
import { StudioWork } from "./components/sections/studio/StudioWork";
import { StudioAbout } from "./components/sections/studio/StudioAbout";
import { StudioNavigation } from "./components/sections/studio/StudioNavigation";
import "./styles/animations.css";
import "./styles/case-studies.css";
import "./styles/case-study-gallery.css";
import "./styles/studio-home.css";

export default function Portfolio() {
  const [project, setProject] = useState(null);
  const openProject = (id) => setProject(RESUME_DATA.projects.find(item => item.id === id));
  return (
    <>
      <div className="studio-portfolio">
        <StudioHeader />
        <main>
          <StudioIntro />
          <StudioWork onSelect={openProject} paused={Boolean(project)} />
          <StudioAbout />
        </main>
        <StudioNavigation />
      </div>
      {project && <div className="portfolio-home"><ProjectModal project={project} onClose={() => setProject(null)} /></div>}
    </>
  );
}
