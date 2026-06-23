import { App, setIcon, Menu } from "obsidian";
import { MERMAID_TEMPLATES } from "./constants";

interface RibbonGroup {
  label: string;
  buttons: RibbonButton[];
}

interface RibbonButton {
  label: string;
  icon?: string;
  text?: string;
  pill?: boolean;
  action: (app: App) => void;
}

type TabName = "Home" | "Insert" | "Draw";

function getEditor(app: App) {
  const view = app.workspace.getActiveViewOfType(
    (window as any).MarkdownView ?? Object
  ) as any;
  return view?.editor ?? null;
}

function insertAtCursor(app: App, text: string, selectLength?: number): void {
  const editor = getEditor(app);
  if (!editor) return;
  const cursor = editor.getCursor();
  editor.replaceSelection(text);
  if (selectLength !== undefined) {
    const newCursor = editor.getCursor();
    // place cursor before the closing part if needed
    void newCursor;
  }
  editor.focus();
}

function wrapSelection(app: App, before: string, after: string): void {
  const editor = getEditor(app);
  if (!editor) return;
  const sel = editor.getSelection();
  editor.replaceSelection(before + (sel || "text") + after);
  editor.focus();
}

function insertLinePrefix(app: App, prefix: string): void {
  const editor = getEditor(app);
  if (!editor) return;
  const cursor = editor.getCursor();
  const line = editor.getLine(cursor.line);
  const trimmed = line.trimStart();
  const indent = line.slice(0, line.length - trimmed.length);
  if (trimmed.startsWith(prefix)) {
    editor.setLine(cursor.line, indent + trimmed.slice(prefix.length));
  } else {
    editor.setLine(cursor.line, indent + prefix + trimmed);
  }
  editor.focus();
}

const HOME_GROUPS: RibbonGroup[] = [
  {
    label: "styles",
    buttons: [
      { label: "H1", text: "H1", pill: true, action: (app) => insertLinePrefix(app, "# ") },
      { label: "H2", text: "H2", pill: true, action: (app) => insertLinePrefix(app, "## ") },
      { label: "H3", text: "H3", pill: true, action: (app) => insertLinePrefix(app, "### ") },
      { label: "Body", text: "Body", pill: true, action: (app) => {
        const editor = getEditor(app);
        if (!editor) return;
        const cursor = editor.getCursor();
        const line = editor.getLine(cursor.line);
        editor.setLine(cursor.line, line.replace(/^#+\s*/, ""));
        editor.focus();
      }},
      { label: "Quote", text: "❝", pill: true, action: (app) => insertLinePrefix(app, "> ") },
      { label: "Code block", text: "</> ", pill: true, action: (app) => insertAtCursor(app, "\n```\n\n```\n") },
      { label: "Callout", text: "📌", pill: true, action: (app) => insertAtCursor(app, "\n> [!NOTE]\n> ") },
      { label: "Footnote", text: "fn", pill: true, action: (app) => {
        const editor = getEditor(app);
        if (!editor) return;
        const idx = (editor.getValue().match(/\[\^\d+\]/g) || []).length + 1;
        editor.replaceSelection(`[^${idx}]`);
        insertAtCursor(app, `\n\n[^${idx}]: `);
        editor.focus();
      }},
    ],
  },
  {
    label: "text",
    buttons: [
      { label: "Bold", icon: "bold", action: (app) => wrapSelection(app, "**", "**") },
      { label: "Italic", icon: "italic", action: (app) => wrapSelection(app, "*", "*") },
      { label: "Underline", icon: "underline", action: (app) => wrapSelection(app, "<u>", "</u>") },
      { label: "Strikethrough", icon: "strikethrough", action: (app) => wrapSelection(app, "~~", "~~") },
      { label: "Highlight", icon: "highlighter", action: (app) => wrapSelection(app, "==", "==") },
      { label: "Inline code", icon: "code", action: (app) => wrapSelection(app, "`", "`") },
    ],
  },
  {
    label: "lists",
    buttons: [
      { label: "Bullet", icon: "list", action: (app) => insertLinePrefix(app, "- ") },
      { label: "Numbered", icon: "list-ordered", action: (app) => insertLinePrefix(app, "1. ") },
      { label: "Checklist", icon: "check-square", action: (app) => insertLinePrefix(app, "- [ ] ") },
      { label: "Indent", icon: "indent", action: (app) => {
        const editor = getEditor(app);
        if (!editor) return;
        const cursor = editor.getCursor();
        editor.setLine(cursor.line, "\t" + editor.getLine(cursor.line));
        editor.focus();
      }},
      { label: "Outdent", icon: "outdent", action: (app) => {
        const editor = getEditor(app);
        if (!editor) return;
        const cursor = editor.getCursor();
        const line = editor.getLine(cursor.line);
        editor.setLine(cursor.line, line.replace(/^(\t| {1,4})/, ""));
        editor.focus();
      }},
    ],
  },
  {
    label: "view",
    buttons: [
      { label: "Preview", icon: "eye", action: (app) => app.commands.executeCommandById("markdown:toggle-preview") },
      { label: "Split", icon: "columns", action: (app) => app.commands.executeCommandById("workspace:split-vertical") },
      { label: "Focus", icon: "focus", action: (app) => app.commands.executeCommandById("editor:toggle-fold-all") },
    ],
  },
];

const INSERT_GROUPS: RibbonGroup[] = [
  {
    label: "basic",
    buttons: [
      { label: "Link", icon: "link", action: (app) => wrapSelection(app, "[", "](url)") },
      { label: "Image", icon: "image", action: (app) => insertAtCursor(app, "![alt](url)") },
      { label: "Table", icon: "table", action: (app) => insertAtCursor(app, "\n| Column 1 | Column 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |\n") },
      { label: "Divider", icon: "minus", action: (app) => insertAtCursor(app, "\n---\n") },
    ],
  },
  {
    label: "code",
    buttons: [
      { label: "Code block", icon: "code-2", action: (app) => insertAtCursor(app, "\n```\n\n```\n") },
      { label: "Math/LaTeX", icon: "sigma", action: (app) => insertAtCursor(app, "$$\n\n$$") },
    ],
  },
  {
    label: "obsidian",
    buttons: [
      { label: "Wikilink", text: "[[]]", action: (app) => insertAtCursor(app, "[[]]") },
      { label: "Tag", icon: "hash", action: (app) => insertAtCursor(app, "#tag") },
      { label: "Date", icon: "calendar", action: (app) => insertAtCursor(app, new Date().toISOString().split("T")[0]) },
      { label: "Callout", icon: "alert-circle", action: (app) => insertAtCursor(app, "\n> [!NOTE]\n> ") },
    ],
  },
  {
    label: "embed",
    buttons: [
      { label: "Embed note", text: "![[]]", action: (app) => insertAtCursor(app, "![[]]") },
      { label: "Embed media", icon: "film", action: (app) => insertAtCursor(app, "![[media]]") },
    ],
  },
];

const DRAW_GROUPS: RibbonGroup[] = [
  {
    label: "diagrams",
    buttons: Object.entries(MERMAID_TEMPLATES).map(([key, template]) => ({
      label: key.charAt(0).toUpperCase() + key.slice(1),
      text: key.charAt(0).toUpperCase() + key.slice(1),
      action: (app: App) => insertAtCursor(app, "\n" + template + "\n"),
    })),
  },
];

const TABS: TabName[] = ["Home", "Insert", "Draw"];

const GROUPS_BY_TAB: Record<TabName, RibbonGroup[]> = {
  Home: HOME_GROUPS,
  Insert: INSERT_GROUPS,
  Draw: DRAW_GROUPS,
};

export class Ribbon {
  private el: HTMLElement;
  private app: App;
  private activeTab: TabName = "Home";
  private tabEls: Map<TabName, HTMLElement> = new Map();
  private bodyEl!: HTMLElement;

  constructor(app: App, container: HTMLElement) {
    this.app = app;
    this.el = container.createDiv({ cls: "on-ribbon" });
    this.buildTabs();
    this.buildBody();
  }

  private buildTabs(): void {
    const tabBar = this.el.createDiv({ cls: "on-ribbon-tabs" });
    for (const tab of TABS) {
      const el = tabBar.createEl("button", { cls: "on-ribbon-tab", text: tab });
      if (tab === this.activeTab) el.addClass("is-active");
      el.addEventListener("click", () => this.switchTab(tab));
      this.tabEls.set(tab, el);
    }
  }

  private buildBody(): void {
    this.bodyEl = this.el.createDiv({ cls: "on-ribbon-body" });
    this.renderGroups();
  }

  private switchTab(tab: TabName): void {
    if (tab === this.activeTab) return;
    this.tabEls.get(this.activeTab)?.removeClass("is-active");
    this.activeTab = tab;
    this.tabEls.get(tab)?.addClass("is-active");
    this.renderGroups();
  }

  private renderGroups(): void {
    this.bodyEl.empty();
    const groups = GROUPS_BY_TAB[this.activeTab];

    if (this.activeTab === "Draw") {
      const note = this.bodyEl.createEl("span", {
        cls: "on-ribbon-group-label",
        text: "requires mermaid plugin",
      });
      note.style.cssText = "align-self:center;margin-right:8px;";
    }

    for (const group of groups) {
      const groupEl = this.bodyEl.createDiv({ cls: "on-ribbon-group" });
      const buttonsEl = groupEl.createDiv({ cls: "on-ribbon-group-buttons" });
      for (const btn of group.buttons) {
        this.renderButton(buttonsEl, btn);
      }
      groupEl.createEl("span", { cls: "on-ribbon-group-label", text: group.label });
    }
  }

  private renderButton(container: HTMLElement, btn: RibbonButton): void {
    const el = container.createEl("button", {
      cls: btn.pill ? "on-ribbon-btn is-pill" : "on-ribbon-btn",
    });

    if (btn.icon) {
      const iconSpan = el.createSpan();
      setIcon(iconSpan, btn.icon);
    }
    if (btn.text) {
      el.createSpan({ text: btn.text });
    }

    el.title = btn.label;
    el.addEventListener("click", () => btn.action(this.app));
  }
}
