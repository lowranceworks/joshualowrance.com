// Project status taxonomy, shared by the content schema and the UI.
//
// `onCard` decides whether a project card shows the status. Cards show it only
// when it changes how a reader should take the project: unfinished or retired
// work. "Active" and "Completed" are the expected states, so they appear only
// in a project's metadata, not as a badge on every card.
export const projectStatuses = {
  "in-development": { label: "In development", tone: "highlight", onCard: true },
  active: { label: "Active", tone: "success", onCard: false },
  completed: { label: "Completed", tone: "neutral", onCard: false },
  archived: { label: "Archived", tone: "neutral", onCard: true },
} as const;

export type ProjectStatus = keyof typeof projectStatuses;
export const projectStatusIds = Object.keys(projectStatuses) as [ProjectStatus, ...ProjectStatus[]];

export const projectsIntro =
  "Independent engineering projects exploring developer platforms, cloud-native infrastructure, automation, and emerging technologies.";

export const selectedProjectsIntro =
  "Independent engineering projects exploring developer platforms, infrastructure automation, and emerging technologies.";
