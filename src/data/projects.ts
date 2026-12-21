export type Project = { title: string; category: string; description: string; technologies: string[]; url?: string };
// Only add project data after the owner approves its publication. Links require separate approval.
export const projects: Project[] = [];
