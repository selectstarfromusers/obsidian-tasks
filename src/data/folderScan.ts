import { App, TAbstractFile, TFile, TFolder, Vault } from "obsidian";

export function getMarkdownFilesInFolder(app: App, folderPath: string): TFile[] {
  const root = app.vault.getAbstractFileByPath(folderPath);
  if (!(root instanceof TFolder)) return [];
  const files: TFile[] = [];
  Vault.recurseChildren(root, (child: TAbstractFile) => {
    if (child instanceof TFile && child.extension === "md") {
      files.push(child);
    }
  });
  return files;
}
