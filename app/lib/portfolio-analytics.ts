type Project = { id: string; name: string };
type Page = {
  page_location: string;
  page_title: string;
  page_referrer: string;
  content_group: string;
  project_id?: string;
  project_name?: string;
};
type EventName = 'page_view' | 'project_read' | 'resume_download' | 'resume_view';
type Send = (event: EventName, fields: Page & { reading_seconds?: number; file_name?: string }) => void;

export function createVisit(origin: string, referrer: string, send: Send, now: () => number) {
  let page: Page | undefined;
  let startedAt: number | undefined;

  // One interval ends at the first of blur, tab hiding, navigation or pagehide.
  // A second notification for the same interval must not add time again.
  function pause() {
    if (startedAt === undefined || !page) return;
    const elapsed = now() - startedAt;
    startedAt = undefined;
    if (elapsed >= 1) send('project_read', { ...page, reading_seconds: Math.round(elapsed) / 1000 });
  }

  function resume() {
    if (page?.project_id && startedAt === undefined) startedAt = now();
  }

  function show(project: Project | null, focused: boolean) {
    if (page && page.project_id === project?.id) return;
    pause();
    const previous = page?.page_location ?? referrer;
    page = {
      page_location: origin + (project ? '/projects/' + project.id : '/'),
      page_title: project ? project.name : 'Kissinger Hu | Portfolio',
      page_referrer: previous,
      content_group: project ? 'Projects' : 'Home',
      ...(project && { project_id: project.id, project_name: project.name }),
    };
    send('page_view', page);
    if (focused) resume();
  }

  function resumeClick(download: boolean, filename: string) {
    if (page) send(download ? 'resume_download' : 'resume_view', { ...page, file_name: filename });
  }
  return { show, pause, resume, resumeClick };
}
