import { App, TFile } from "obsidian";

/**
 * Safe frontmatter updates using Obsidian's processFrontMatter API.
 *
 * Obsidian's callback is typed as (frontmatter: any), so we narrow it to
 * Record<string, unknown> inside each method to satisfy no-unsafe-* lints.
 */
export class FrontmatterWriter {
  private app: App;

  constructor(app: App) {
    this.app = app;
  }

  /** Update a single frontmatter property */
  async setProperty(file: TFile, key: string, value: unknown): Promise<void> {
    await this.app.fileManager.processFrontMatter(file, (rawFm: Record<string, unknown>) => {
      rawFm[key] = value;
    });
  }

  /** Toggle a boolean frontmatter property */
  async toggleBoolean(file: TFile, key: string): Promise<void> {
    await this.app.fileManager.processFrontMatter(file, (rawFm: Record<string, unknown>) => {
      rawFm[key] = !rawFm[key];
    });
  }

  /** Update multiple frontmatter properties at once */
  async setProperties(
    file: TFile,
    updates: Record<string, unknown>
  ): Promise<void> {
    await this.app.fileManager.processFrontMatter(file, (rawFm: Record<string, unknown>) => {
      for (const [key, value] of Object.entries(updates)) {
        rawFm[key] = value;
      }
    });
  }
}
