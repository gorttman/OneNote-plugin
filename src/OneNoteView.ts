import { ItemView, WorkspaceLeaf, App, TFolder, TFile, TAbstractFile, Menu, Notice, normalizePath, setIcon } from "obsidian";
import { VIEW_TYPE } from "./constants";
import { Ribbon } from "./Ribbon";
import { FilePanel } from "./FilePanel";

export class OneNoteView extends ItemView {
  static readonly viewType = VIEW_TYPE;
  icon = "layout";
  navigation = false;

  private ribbon!: Ribbon;
  private filePanel!: FilePanel;
  private folderTabBar!: HTMLElement;
  private folderTabs: Map<string, HTMLElement> = new Map();
  private activeFolder: TFolder | null = null;
  private lastFileByFolder: Map<string, TFile> = new Map();
  private vaultEventRefs: any[] = [];

  constructor(leaf: WorkspaceLeaf) {
    super(leaf);
  }

  getViewType(): string { return VIEW_TYPE; }
  getDisplayText(): string { return "OneNote Layout"; }
  getIcon(): string { return "layout"; }

  async onOpen(): Promise<void> {
    const { contentEl } = this;
    contentEl.addClass("onenote-layout-view");
    contentEl.empty();

    // Build ribbon
    this.ribbon = new Ribbon(this.app, contentEl);

    // Build folder tab bar
    this.folderTabBar = contentEl.createDiv({ cls: "on-folder-bar" });
    this.buildFolderTabBar();

    // Build main area
    const mainArea = contentEl.createDiv({ cls: "on-main-area" });

    // Left icon strip
    this.buildLeftStrip(mainArea);

    // Editor placeholder
    const editorArea = mainArea.createDiv({ cls: "on-editor-area" });
    editorArea.createEl("span", { text: "Open a note to start editing" });

    // File panel
    this.filePanel = new FilePanel(this.app, mainArea, (file) => this.openFile(file));

    // Vault event listeners
    const onCreate = this.app.vault.on("create", () => this.onVaultChange());
    const onDelete = this.app.vault.on("delete", () => this.onVaultChange());
    const onRename = this.app.vault.on("rename", () => this.onVaultChange());
    this.vaultEventRefs.push(onCreate, onDelete, onRename);

    // Activate first folder
    const topFolders = this.getTopFolders();
    if (topFolders.length > 0) {
      this.activateFolder(topFolders[0]);
    }

    // Track active file changes
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.syncActiveFile())
    );
  }

  async onClose(): Promise<void> {
    for (const ref of this.vaultEventRefs) {
      this.app.vault.offref(ref);
    }
    this.vaultEventRefs = [];
  }

  private getTopFolders(): TFolder[] {
    const root = this.app.vault.getRoot();
    return root.children
      .filter((c): c is TFolder => c instanceof TFolder)
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  private buildFolderTabBar(): void {
    this.folderTabBar.empty();
    this.folderTabs.clear();

    // Notebook icon
    this.folderTabBar.createDiv({ cls: "on-folder-bar-notebook", text: "📓" });

    // Folder tabs
    const topFolders = this.getTopFolders();
    for (const folder of topFolders) {
      this.addFolderTab(folder);
    }

    // + button
    const addBtn = this.folderTabBar.createDiv({ cls: "on-folder-bar-add", text: "+" });
    addBtn.title = "New top-level folder";
    addBtn.addEventListener("click", () => this.createTopLevelFolder());
  }

  private addFolderTab(folder: TFolder): HTMLElement {
    const tab = this.folderTabBar.createDiv({ cls: "on-folder-tab" });

    const iconEl = tab.createSpan({ cls: "on-folder-tab-icon", text: "📁" });
    const nameEl = tab.createSpan({ cls: "on-folder-tab-name" });
    this.updateTabLabel(tab, folder, nameEl);

    tab.dataset.folderPath = folder.path;

    if (folder.path === this.activeFolder?.path) {
      tab.addClass("is-active");
      iconEl.textContent = "📂";
    }

    tab.addEventListener("click", () => this.activateFolder(folder));
    tab.addEventListener("contextmenu", (e) => this.showFolderTabMenu(e, folder));

    this.folderTabs.set(folder.path, tab);
    return tab;
  }

  private updateTabLabel(tab: HTMLElement, folder: TFolder, nameEl?: HTMLElement): void {
    const el = nameEl ?? tab.querySelector(".on-folder-tab-name") as HTMLElement;
    if (!el) return;
    const lastFile = this.lastFileByFolder.get(folder.path);
    el.textContent = lastFile ? lastFile.basename : folder.name;
  }

  private activateFolder(folder: TFolder): void {
    // Deactivate previous
    if (this.activeFolder) {
      const prev = this.folderTabs.get(this.activeFolder.path);
      if (prev) {
        prev.removeClass("is-active");
        const icon = prev.querySelector(".on-folder-tab-icon") as HTMLElement;
        if (icon) icon.textContent = "📁";
      }
    }

    this.activeFolder = folder;

    // Activate new
    const tab = this.folderTabs.get(folder.path);
    if (tab) {
      tab.addClass("is-active");
      const icon = tab.querySelector(".on-folder-tab-icon") as HTMLElement;
      if (icon) icon.textContent = "📂";
    }

    // Update file panel
    this.filePanel.setActiveFolder(folder);

    // Open last remembered file
    const lastFile = this.lastFileByFolder.get(folder.path);
    if (lastFile && this.app.vault.getAbstractFileByPath(lastFile.path) instanceof TFile) {
      this.openFile(lastFile);
    }
  }

  private async openFile(file: TFile): Promise<void> {
    // Remember this file for the folder
    if (this.activeFolder) {
      this.lastFileByFolder.set(this.activeFolder.path, file);
      this.updateTabLabel(
        this.folderTabs.get(this.activeFolder.path) ?? document.createElement("div"),
        this.activeFolder
      );
    }

    this.filePanel.setActiveFile(file);

    // Find an existing markdown leaf that isn't our OneNote view
    let markdownLeaf: WorkspaceLeaf | null = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (markdownLeaf) return;
      if (leaf === this.leaf) return;
      if (leaf.view.getViewType() === "markdown") {
        markdownLeaf = leaf;
      }
    });

    // If none found, create a new split to the right of our panel
    if (!markdownLeaf) {
      // getMostRecentLeaf excluding ours
      markdownLeaf = this.app.workspace.getLeaf("split");
    }

    if (markdownLeaf) {
      await markdownLeaf.openFile(file, { active: true });
      this.app.workspace.setActiveLeaf(markdownLeaf, { focus: true });
    }
  }

  private syncActiveFile(): void {
    const leaf = this.app.workspace.getMostRecentLeaf();
    if (!leaf || leaf === this.leaf) return;
    const view = leaf.view as any;
    const file: TFile | null = view?.file ?? null;
    if (file instanceof TFile) {
      this.filePanel.setActiveFile(file);
      // Update folder memory if file is inside active folder
      if (this.activeFolder && file.path.startsWith(this.activeFolder.path + "/")) {
        this.lastFileByFolder.set(this.activeFolder.path, file);
        this.updateTabLabel(
          this.folderTabs.get(this.activeFolder.path) ?? document.createElement("div"),
          this.activeFolder
        );
      }
    }
  }

  private onVaultChange(): void {
    this.buildFolderTabBar();
    this.filePanel.refresh();
  }

  private buildLeftStrip(container: HTMLElement): void {
    const strip = container.createDiv({ cls: "on-left-strip" });

    const buttons: Array<{ icon: string; cmd: string; title: string }> = [
      { icon: "folder", cmd: "file-explorer:open", title: "Files" },
      { icon: "search", cmd: "global-search:open", title: "Search" },
      { icon: "git-fork", cmd: "graph:open", title: "Graph" },
      { icon: "bookmark", cmd: "bookmarks:open", title: "Bookmarks" },
      { icon: "tag", cmd: "tag-pane:open", title: "Tags" },
    ];

    for (const btn of buttons) {
      const el = strip.createEl("button", { cls: "on-strip-btn", title: btn.title });
      setIcon(el, btn.icon);
      el.addEventListener("click", () => this.app.commands.executeCommandById(btn.cmd));
    }

    strip.createDiv({ cls: "on-strip-spacer" });

    const settingsBtn = strip.createEl("button", { cls: "on-strip-btn", title: "Settings" });
    setIcon(settingsBtn, "settings");
    settingsBtn.addEventListener("click", () => this.app.commands.executeCommandById("app:open-settings"));
  }

  private async createTopLevelFolder(): Promise<void> {
    let idx = 1;
    let path: string;
    do {
      path = normalizePath(`New Folder${idx > 1 ? " " + idx : ""}`);
      idx++;
    } while (this.app.vault.getAbstractFileByPath(path));
    try {
      await this.app.vault.createFolder(path);
    } catch (e) {
      new Notice("Failed to create folder: " + e);
    }
  }

  private showFolderTabMenu(e: MouseEvent, folder: TFolder): void {
    e.preventDefault();
    const menu = new Menu();
    menu.addItem((item) =>
      item.setTitle("Rename").setIcon("pencil").onClick(() => {
        const newName = window.prompt("Rename folder:", folder.name);
        if (!newName || newName === folder.name) return;
        const parent = folder.parent;
        const newPath = normalizePath(parent && !parent.isRoot() ? parent.path + "/" + newName : newName);
        this.app.vault.rename(folder, newPath).catch((err) => new Notice("Rename failed: " + err));
      })
    );
    menu.addSeparator();
    menu.addItem((item) =>
      item.setTitle("Delete").setIcon("trash").onClick(async () => {
        try {
          await this.app.vault.delete(folder, true);
        } catch (err) {
          new Notice("Delete failed: " + err);
        }
      })
    );
    menu.showAtMouseEvent(e);
  }
}
