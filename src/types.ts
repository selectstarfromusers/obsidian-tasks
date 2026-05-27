import { TFile } from "obsidian";

/** A single task as read from a _Tasks/ stub file */
export interface TaskItem {
  file: TFile;
  action: string;
  account: string;
  bucket: string;
  source: string;        // "meeting" | "email" | "manual" | "inline"
  sourceNote: string;    // wikilink to origin note
  date: string;          // YYYY-MM-DD
  deadline: string;      // YYYY-MM-DD or "ASAP" or ""
  done: boolean;
  sortOrder: number;
}

/** A bucket definition from settings */
export interface BucketConfig {
  id: string;            // stable ID for persistence
  name: string;          // display name (can include emoji)
  sortOrder: number;
}

/** Tasks grouped by bucket, then optionally by secondary property */
export interface BucketGroup {
  bucket: BucketConfig;
  subGroups: SubGroup[];
  totalCount: number;
}

/** Secondary grouping (e.g. by account) within a bucket */
export interface SubGroup {
  key: string;           // e.g. "Acme Corp", or "" for ungrouped
  tasks: TaskItem[];
}

/** Display configuration */
export interface DisplayConfig {
  showDueDate: boolean;
  showAge: boolean;
  showSourceIcon: boolean;
  compactMode: boolean;
  completedBehavior: "fade" | "hide" | "strikethrough";
}

/** Full plugin settings */
export interface TasksPluginSettings {
  taskFolder: string;
  inlineTaskTag: string;
  defaultView: "focus" | "board";
  bucketProperty: string;
  buckets: BucketConfig[];
  defaultBucketId: string;
  showUnclassified: boolean;
  secondaryGrouping: boolean;
  secondaryGroupProperty: string;
  secondaryCollapsible: boolean;
  display: DisplayConfig;
}

export const DEFAULT_SETTINGS: TasksPluginSettings = {
  taskFolder: "_Tasks",
  inlineTaskTag: "#task",
  defaultView: "board",
  bucketProperty: "quadrant",
  buckets: [
    { id: "ui", name: "🔴 Urgent + Important", sortOrder: 0 },
    { id: "i", name: "🟠 Important", sortOrder: 1 },
    { id: "u", name: "🟡 Urgent", sortOrder: 2 },
    { id: "o", name: "⚪ Other", sortOrder: 3 },
  ],
  defaultBucketId: "o",
  showUnclassified: true,
  secondaryGrouping: true,
  secondaryGroupProperty: "account",
  secondaryCollapsible: true,
  display: {
    showDueDate: true,
    showAge: false,
    showSourceIcon: true,
    compactMode: false,
    completedBehavior: "fade",
  },
};

/** View type identifier */
export const TASKS_VIEW_TYPE = "minimal-task-board-view";

/** CSS class prefix */
export const CLS = "ot";

/**
 * Frontmatter shape for a stub file managed by this plugin.
 *
 * Obsidian's MetadataCache.frontmatter is typed as Record<string, any>, which
 * triggers no-unsafe-* lint warnings on every property access. We narrow it to
 * this interface so reads are type-checked.
 *
 * All fields are optional because user-edited frontmatter is best-effort.
 * Dynamic bucket/group properties (whose key comes from settings) are captured
 * by the index signature.
 */
export interface TaskFrontmatter {
  action?: string;
  source?: string;
  source_file?: string;
  source_line?: number;
  source_note?: string;
  date?: string;
  deadline?: string;
  done?: boolean;
  sort_order?: number;
  type?: string;
  /** Catch-all for the configurable bucketProperty / secondaryGroupProperty. */
  [key: string]: unknown;
}
