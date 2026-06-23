import { App, TAbstractFile, TFile, TFolder, Menu, Notice, normalizePath } from "obsidian";
import { DAILY_NOTE_TEMPLATE, MEETING_NOTE_TEMPLATE } from "./constants";

export type OpenFileCallback = (file: TFile) => void;

export class FilePanel {
  private el: HTMLElement;
  private app: App;
  private activeFolder: TFolder | null = null;
  private activeFile: TFile | null = null;
  private onOpenFile: OpenFileCallback;
  private dropdownEl: HTMLElement | null = null;
  private openFolders: Set<string> = new Set();
  private listEl!: HTMLElement;

  constructor(app: App, container: HTMLElement, onOpenFile: OpenFileCallback) {
    this.app = app;
    this.onOpenFile = onOpenFile;
    this.el = container.createDiv({ cls: "on-file-panel" });
    this.buildNewSection();
    this.listEl = this.el.createDiv({ cls: "on-file-list" });
  }

  setActiveFolder(folder: TFolder): void {
    this.activeFolder = folder;
    this.refresh();
  }

  setActiveFile(file: TFile | null): void {
    this.activeFile = file;
    this.refreshHighlight();
  }

  refresh(): void {
    this.listEl.empty();
    if (!this.activeFolder) return;
    this.renderChildren(this.activeFolder.children, this.listEl, 0);
  }

  private refreshHighlight(): void {
    this.listEl.querySelectorAll(".on-file-item").forEach((el) => {
      const path = (el as HTMLElement).dataset.path;
      el.toggleClass("is-active", path === this.activeFile?.path);
    });
  }

  private renderChildren(
    children: TAbstractFile[],
    container: HTMLElement,
    depth: number
  ): void {
    const sorted = [...children].sort((a, b) => {
      if (a instanceof TFolder && !(b instanceof TFolder)) return 1;
      if (!(a instanceof TFolder) && b instanceof TFolder) return -1;
      return a.name.localeCompare(b.name);
    });

    for (const child of sorted) {
      if (child instanceof TFolder) {
        this.renderFolder(child, container);
      } else if (child instanceof TFile) {
        this.renderFile(child, container);
      }
    }
  }

  private renderFile(file: TFile, container: HTMLElement): void {
    const item = container.createDiv({ cls: "on-file-item" });
    item.dataset.path = file.path;
    if (file.path === this.activeFile?.path) item.addClass("is-active");

    item.createSpan({ cls: "on-file-item-icon", text: "📄" });
    item.createSpan({ cls: "on-file-item-name", text: file.basename });

    item.addEventListener("click", () => this.onOpenFile(file));
    item.addEventListener("contextmenu", (e) => this.showFileMenu(e, file));
  }

  private renderFolder(folder: TFolder, container: HTMLElement): void {
    const isOpen = this.openFolders.has(folder.path);

    const groupEl = container.createDiv({ cls: "on-folder-group" });

    const header = groupEl.createDiv({ cls: "on-folder-group-header" });
    const chevron = header.createSpan({
      cls: isOpen ? "on-folder-group-chevron is-open" : "on-folder-group-chevron",
      text: "▶",
    });
    const iconEl = header.createSpan({
      cls: "on-folder-group-icon",
      text: isOpen ? "📂" : "📁",
    });
    header.createSpan({ cls: "on-folder-group-name", text: folder.name });

    const childrenEl = groupEl.createDiv({
      cls: isOpen ? "on-folder-group-children is-open" : "on-folder-group-children",
    });

    if (isOpen) {
      this.renderChildren(folder.children, childrenEl, 1);
    }

    header.addEventListener("click", () => {
      const nowOpen = !this.openFolders.has(folder.path);
      if (nowOpen) {
        this.openFolders.add(folder.path);
        childrenEl.empty();
        this.renderChildren(folder.children, childrenEl, 1);
      } else {
        this.openFolders.delete(folder.path);
      }
      chevron.toggleClass("is-open", nowOpen);
      iconEl.textContent = nowOpen ? "📂" : "📁";
      childrenEl.toggleClass("is-open", nowOpen);
    });

    header.addEventListener("contextmenu", (e) => this.showFolderMenu(e, folder));
  }

  private buildNewSection(): void {
    const section = this.el.createDiv({ cls: "on-file-panel-new" });

    const newBtn = section.createDiv({ cls: "on-file-new-btn" });
    newBtn.createSpan({ text: "+ new" });

    const divider = section.createDiv({ cls: "on-file-panel-divider" });

    newBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggleNewDropdown(section, divider);
    });
  }

  private toggleNewDropdown(section: HTMLElement, divider: HTMLElement): void {
    if (this.dropdownEl) {
      this.dropdownEl.remove();
      this.dropdownEl = null;
      return;
    }

    const dropdown = section.createDiv({ cls: "on-file-new-dropdown" });
    this.dropdownEl = dropdown;

    const createSection = dropdown.createEl("div");
    createSection.createDiv({ cls: "on-file-new-dropdown-section-label", text: "create" });
    this.addDropdownItem(createSection, "📄", "New note", () => this.createNewNote());
    this.addDropdownItem(createSection, "📁", "New folder", () => this.createNewFolder());

    const templateSection = dropdown.createEl("div");
    templateSection.createDiv({ cls: "on-file-new-dropdown-section-label", text: "from template" });
    this.addDropdownItem(templateSection, "📅", "Daily note", () => this.createFromTemplate("daily"));
    this.addDropdownItem(templateSection, "🗒", "Meeting note", () => this.createFromTemplate("meeting"));

    const closeOnOutside = (e: MouseEvent) => {
      if (!dropdown.contains(e.target as Node)) {
        dropdown.remove();
        this.dropdownEl = null;
        document.removeEventListener("click", closeOnOutside, { capture: true });
      }
    };
    setTimeout(() => document.addEventListener("click", closeOnOutside, { capture: true }), 0);
  }

  private addDropdownItem(container: HTMLElement, icon: string, label: string, action: () => void): void {
    const item = container.createDiv({ cls: "on-file-new-dropdown-item" });
    item.createSpan({ text: icon });
    item.createSpan({ text: label });
    item.addEventListener("click", () => {
      this.dropdownEl?.remove();
      this.dropdownEl = null;
      action();
    });
  }

  private async createNewNote(): Promise<void> {
    if (!this.activeFolder) return;
    const basePath = this.activeFolder.isRoot() ? "" : this.activeFolder.path + "/";
    let idx = 1;
    let path: string;
    do {
      path = normalizePath(`${basePath}Untitled${idx > 1 ? " " + idx : ""}.md`);
      idx++;
    } while (this.app.vault.getAbstractFileByPath(path));
    try {
      const file = await this.app.vault.create(path, "");
      this.onOpenFile(file);
    } catch (e) {
      new Notice("Failed to create note: " + e);
    }
  }

  private async createNewFolder(): Promise<void> {
    if (!this.activeFolder) return;
    const basePath = this.activeFolder.isRoot() ? "" : this.activeFolder.path + "/";
    let idx = 1;
    let path: string;
    do {
      path = normalizePath(`${basePath}New Folder${idx > 1 ? " " + idx : ""}`);
      idx++;
    } while (this.app.vault.getAbstractFileByPath(path));
    try {
      await this.app.vault.createFolder(path);
      this.refresh();
    } catch (e) {
      new Notice("Failed to create folder: " + e);
    }
  }

  private async createFromTemplate(type: "daily" | "meeting"): Promise<void> {
    if (!this.activeFolder) return;
    const date = new Date().toISOString().split("T")[0];
    const template =
      type === "daily"
        ? DAILY_NOTE_TEMPLATE.replace(/\{\{date\}\}/g, date)
        : MEETING_NOTE_TEMPLATE.replace(/\{\{date\}\}/g, date);
    const prefix = type === "daily" ? date : `meeting-${date}`;
    const basePath = this.activeFolder.isRoot() ? "" : this.activeFolder.path + "/";
    let path = normalizePath(`${basePath}${prefix}.md`);
    let idx = 2;
    while (this.app.vault.getAbstractFileByPath(path)) {
      path = normalizePath(`${basePath}${prefix}-${idx}.md`);
      idx++;
    }
    try {
      const file = await this.app.vault.create(path, template);
      this.onOpenFile(file);
    } catch (e) {
      new Notice("Failed to create note: " + e);
    }
  }

  private showFileMenu(e: MouseEvent, file: TFile): void {
    e.preventDefault();
    const menu = new Menu();
    menu.addItem((item) =>
      item.setTitle("Open").setIcon("file-open").onClick(() => this.onOpenFile(file))
    );
    menu.addSeparator();
    menu.addItem((item) =>
      item.setTitle("Rename").setIcon("pencil").onClick(() => this.renameFileInline(file))
    );
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle("Delete")
        .setIcon("trash")
        .onClick(async () => {
          try {
            await this.app.vault.delete(file);
          } catch (err) {
            new Notice("Delete failed: " + err);
          }
        })
    );
    menu.showAtMouseEvent(e);
  }

  private showFolderMenu(e: MouseEvent, folder: TFolder): void {
    e.preventDefault();
    const menu = new Menu();
    menu.addItem((item) =>
      item
        .setTitle("New note here")
        .setIcon("file-plus")
        .onClick(async () => {
          const basePath = folder.isRoot() ? "" : folder.path + "/";
          let idx = 1;
          let path: string;
          do {
            path = normalizePath(`${basePath}Untitled${idx > 1 ? " " + idx : ""}.md`);
            idx++;
          } while (this.app.vault.getAbstractFileByPath(path));
          try {
            const file = await this.app.vault.create(path, "");
            this.onOpenFile(file);
          } catch (err) {
            new Notice("Failed: " + err);
          }
        })
    );
    menu.addItem((item) =>
      item
        .setTitle("New subfolder")
        .setIcon("folder-plus")
        .onClick(async () => {
          const basePath = folder.isRoot() ? "" : folder.path + "/";
          let idx = 1;
          let path: string;
          do {
            path = normalizePath(`${basePath}New Folder${idx > 1 ? " " + idx : ""}`);
            idx++;
          } while (this.app.vault.getAbstractFileByPath(path));
          try {
            await this.app.vault.createFolder(path);
            this.refresh();
          } catch (err) {
            new Notice("Failed: " + err);
          }
        })
    );
    menu.addSeparator();
    menu.addItem((item) =>
      item.setTitle("Rename").setIcon("pencil").onClick(() => this.renameFolderInline(folder))
    );
    menu.addSeparator();
    menu.addItem((item) =>
      item
        .setTitle("Delete")
        .setIcon("trash")
        .onClick(async () => {
          try {
            await this.app.vault.delete(folder, true);
          } catch (err) {
            new Notice("Delete failed: " + err);
          }
        })
    );
    menu.showAtMouseEvent(e);
  }

  private renameFileInline(file: TFile): void {
    const item = this.listEl.querySelector(`[data-path="${CSS.escape(file.path)}"]`) as HTMLElement | null;
    if (!item) return;
    const nameEl = item.querySelector(".on-file-item-name") as HTMLElement;
    if (!nameEl) return;
    const input = document.createElement("input");
    input.className = "on-inline-input";
    input.value = file.basename;
    nameEl.replaceWith(input);
    input.focus();
    input.select();
    const finish = async () => {
      const newName = input.value.trim();
      if (newName && newName !== file.basename) {
        const newPath = normalizePath(file.parent ? file.parent.path + "/" + newName + ".md" : newName + ".md");
        try {
          await this.app.vault.rename(file, newPath);
        } catch (err) {
          new Notice("Rename failed: " + err);
        }
      }
      this.refresh();
    };
    input.addEventListener("blur", finish);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); input.blur(); }
      if (e.key === "Escape") { this.refresh(); }
    });
  }

  private renameFolderInline(folder: TFolder): void {
    const header = this.listEl.querySelector(`.on-folder-group-header`) as HTMLElement | null;
    // find by folder name in data attrs is tricky; just use refresh + rename via vault
    const newName = window.prompt("Rename folder:", folder.name);
    if (!newName || newName === folder.name) return;
    const parent = folder.parent;
    const newPath = normalizePath(parent && !parent.isRoot() ? parent.path + "/" + newName : newName);
    this.app.vault.rename(folder, newPath).catch((err) => new Notice("Rename failed: " + err));
  }
}
