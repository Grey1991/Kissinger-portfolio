/** Only the supplementary module list is collapsed in the five-phase reading view. */
export function isExplanatoryChapter(projectId: string, sectionId: string) {
  return projectId === 'slshub' && sectionId === 'module-coverage';
}
