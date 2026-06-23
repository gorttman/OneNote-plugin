// ── Obsidian global DOM augmentations ───────────────────────────
interface DomElementInfo {
  cls?: string | string[];
  text?: string | DocumentFragment;
  attr?: Record<string, string | number | boolean | null>;
  title?: string;
  parent?: Node;
  value?: string;
  type?: string;
  prepend?: boolean;
  placeholder?: string;
  href?: string;
}

interface HTMLElement {
  createEl<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    attrs?: DomElementInfo | string,
    callback?: (el: HTMLElementTagNameMap[K]) => void
  ): HTMLElementTagNameMap[K];
  createDiv(attrs?: DomElementInfo | string, callback?: (el: HTMLDivElement) => void): HTMLDivElement;
  createSpan(attrs?: DomElementInfo | string, callback?: (el: HTMLSpanElement) => void): HTMLSpanElement;
  addClass(...classes: string[]): void;
  removeClass(...classes: string[]): void;
  toggleClass(cls: string, value: boolean): void;
  hasClass(cls: string): boolean;
  empty(): void;
  setText(text: string): void;
}

interface Element {
  addClass(...classes: string[]): void;
  removeClass(...classes: string[]): void;
  toggleClass(cls: string, value: boolean): void;
  hasClass(cls: string): boolean;
  empty(): void;
}

declare module "obsidian" {

  interface DomElementInfo {
    cls?: string | string[];
    text?: string | DocumentFragment;
    attr?: Record<string, string | number | boolean | null>;
    title?: string;
    parent?: Node;
    value?: string;
    type?: string;
    prepend?: boolean;
    placeholder?: string;
    href?: string;
  }

  // ── Event system ─────────────────────────────────────────────────
  interface EventRef {
    e: Events;
    fn: (...args: any[]) => any;
    ctx: any;
  }

  interface Events {
    on(name: string, callback: (...args: any[]) => any, ctx?: any): EventRef;
    off(name: string, callback: (...args: any[]) => any): void;
    offref(ref: EventRef): void;
    trigger(name: string, ...args: any[]): void;
    tryTrigger(evt: EventRef, args: any[]): void;
  }

  // ── Core types ───────────────────────────────────────────────────
  interface App {
    vault: Vault;
    workspace: Workspace;
    metadataCache: MetadataCache;
    keymap: Keymap;
    scope: Scope;
    commands: {
      executeCommandById(id: string): boolean;
    };
  }

  interface Vault extends Events {
    getRoot(): TFolder;
    getFiles(): TFile[];
    getAbstractFileByPath(path: string): TAbstractFile | null;
    create(path: string, data: string): Promise<TFile>;
    createFolder(path: string): Promise<TFolder>;
    delete(file: TAbstractFile, force?: boolean): Promise<void>;
    rename(file: TAbstractFile, newPath: string): Promise<void>;
    read(file: TFile): Promise<string>;
    modify(file: TFile, data: string): Promise<void>;
    on(name: "create", callback: (file: TAbstractFile) => any, ctx?: any): EventRef;
    on(name: "delete", callback: (file: TAbstractFile) => any, ctx?: any): EventRef;
    on(name: "rename", callback: (file: TAbstractFile, oldPath: string) => any, ctx?: any): EventRef;
    on(name: "modify", callback: (file: TAbstractFile) => any, ctx?: any): EventRef;
    offref(ref: EventRef): void;
  }

  interface Workspace extends Events {
    rootSplit: WorkspaceSplit;
    leftSplit: WorkspaceSidedock;
    rightSplit: WorkspaceSidedock;
    activeLeaf: WorkspaceLeaf | null;
    containerEl: HTMLElement;
    on(name: string, callback: (...args: any[]) => any, ctx?: any): EventRef;
    off(name: string, callback: (...args: any[]) => any): void;
    offref(ref: EventRef): void;
    getLeaf(newLeaf?: boolean | "tab" | "split" | "window"): WorkspaceLeaf;
    getRightLeaf(split: boolean): WorkspaceLeaf | null;
    getActiveViewOfType<T extends View>(type: new (...args: any[]) => T): T | null;
    getLeavesOfType(viewType: string): WorkspaceLeaf[];
    getMostRecentLeaf(root?: WorkspaceSplit): WorkspaceLeaf | null;
    iterateAllLeaves(callback: (leaf: WorkspaceLeaf) => any): void;
    setActiveLeaf(leaf: WorkspaceLeaf, params?: { focus?: boolean }): void;
    openLinkText(linkText: string, sourcePath: string, newLeaf?: boolean): Promise<void>;
    revealLeaf(leaf: WorkspaceLeaf): void;
    onLayoutReady(callback: () => any): void;
    getLayout(): any;
    changeLayout(workspace: any): Promise<void>;
    trigger(name: string, ...args: any[]): void;
    detachLeavesOfType(viewType: string): void;
  }

  interface WorkspaceSplit {
    children: WorkspaceItem[];
    type: string;
  }

  interface WorkspaceSidedock extends WorkspaceSplit {
    collapse(): void;
    expand(): void;
    collapsed: boolean;
  }

  interface WorkspaceItem {
    type: string;
  }

  interface WorkspaceLeaf {
    view: View;
    openFile(file: TFile, state?: { active?: boolean }): Promise<void>;
    open(view: View): Promise<View>;
    setViewState(viewState: ViewState, eState?: any): Promise<void>;
    getViewState(): ViewState;
    detach(): void;
    togglePinned(): void;
    setPinned(pinned: boolean): void;
    getDisplayText(): string;
    isDeferred: boolean;
  }

  interface ViewState {
    type: string;
    state?: any;
    active?: boolean;
  }

  abstract class View {
    app: App;
    leaf: WorkspaceLeaf;
    containerEl: HTMLElement;
    constructor(leaf: WorkspaceLeaf);
    getViewType(): string;
    getDisplayText(): string;
    onOpen(): Promise<void>;
    onClose(): Promise<void>;
    registerEvent(eventRef: EventRef): void;
  }

  abstract class ItemView extends View {
    contentEl: HTMLElement;
    navigation: boolean;
    icon: string;
    getIcon(): string;
    registerEvent(eventRef: EventRef): void;
  }

  abstract class FileView extends ItemView {
    file: TFile | null;
    allowNoFile: boolean;
    getFile(): TFile | null;
    onLoadFile(file: TFile): Promise<void>;
    onUnloadFile(file: TFile): Promise<void>;
  }

  interface MarkdownView extends FileView {
    editor: Editor;
    getMode(): string;
    showSearch(replace?: boolean): void;
  }

  interface Editor {
    getValue(): string;
    setValue(content: string): void;
    getSelection(): string;
    replaceSelection(replacement: string): void;
    getCursor(string?: "from" | "to" | "head" | "anchor"): EditorPosition;
    setCursor(pos: EditorPosition | number, ch?: number): void;
    getLine(n: number): string;
    setLine(n: number, text: string): void;
    lineCount(): number;
    somethingSelected(): boolean;
    getRange(from: EditorPosition, to: EditorPosition): string;
    replaceRange(replacement: string, from: EditorPosition, to?: EditorPosition, origin?: string): void;
    focus(): void;
    blur(): void;
    transaction(tx: EditorTransaction): void;
    exec(command: EditorCommandName): void;
  }

  interface EditorPosition {
    line: number;
    ch: number;
  }

  interface EditorRange {
    from: EditorPosition;
    to: EditorPosition;
  }

  interface EditorTransaction {
    replaceSelection?: string;
    changes?: EditorChange[];
    selection?: EditorRangeOrCaret;
    scrollIntoView?: boolean;
  }

  interface EditorChange extends EditorRange {
    text: string;
  }

  interface EditorRangeOrCaret {
    from: EditorPosition;
    to?: EditorPosition;
  }

  type EditorCommandName = "goUp" | "goDown" | "goLeft" | "goRight";

  abstract class TAbstractFile {
    path: string;
    name: string;
    parent: TFolder | null;
    vault: Vault;
  }

  class TFile extends TAbstractFile {
    basename: string;
    extension: string;
    stat: FileStats;
  }

  class TFolder extends TAbstractFile {
    children: TAbstractFile[];
    isRoot(): boolean;
  }

  interface FileStats {
    ctime: number;
    mtime: number;
    size: number;
  }

  interface MetadataCache extends Events {
    getCache(path: string): CachedMetadata | null;
    getFileCache(file: TFile): CachedMetadata | null;
  }

  interface CachedMetadata {
    frontmatter?: Record<string, any>;
    tags?: TagCache[];
    links?: LinkCache[];
    headings?: HeadingCache[];
  }

  interface TagCache { tag: string; position: Pos; }
  interface LinkCache { link: string; original: string; displayText?: string; position: Pos; }
  interface HeadingCache { heading: string; level: number; position: Pos; }
  interface Pos {
    start: { offset: number; line: number; col: number };
    end: { offset: number; line: number; col: number };
  }

  class Plugin {
    app: App;
    manifest: PluginManifest;
    constructor(app: App, manifest: PluginManifest);
    onload(): void | Promise<void>;
    onunload(): void;
    addCommand(command: Command): Command;
    addRibbonIcon(icon: string, title: string, callback: (evt: MouseEvent) => any): HTMLElement;
    addStatusBarItem(): HTMLElement;
    addSettingTab(settingTab: PluginSettingTab): void;
    registerView(type: string, viewCreator: ViewCreator): void;
    registerEvent(eventRef: EventRef): void;
    registerDomEvent<K extends keyof WindowEventMap>(
      el: Window | Document | HTMLElement,
      type: K,
      callback: (this: HTMLElement, ev: WindowEventMap[K]) => any,
      options?: boolean | AddEventListenerOptions
    ): void;
    loadData(): Promise<any>;
    saveData(data: any): Promise<void>;
  }

  interface PluginManifest {
    id: string;
    name: string;
    version: string;
    minAppVersion: string;
    description: string;
    author: string;
    authorUrl?: string;
    isDesktopOnly?: boolean;
  }

  interface Command {
    id: string;
    name: string;
    callback?: () => any;
    checkCallback?: (checking: boolean) => boolean | void;
    editorCallback?: (editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => any;
    editorCheckCallback?: (checking: boolean, editor: Editor, ctx: MarkdownView | MarkdownFileInfo) => boolean | void;
    hotkeys?: Hotkey[];
    icon?: string;
  }

  interface Hotkey {
    modifiers: Modifier[];
    key: string;
  }

  type Modifier = "Mod" | "Ctrl" | "Meta" | "Shift" | "Alt";

  interface MarkdownFileInfo {
    app: App;
    file: TFile | null;
  }

  type ViewCreator = (leaf: WorkspaceLeaf) => View;

  class PluginSettingTab {
    app: App;
    plugin: Plugin;
    containerEl: HTMLElement;
    constructor(app: App, plugin: Plugin);
    display(): void;
    hide(): void;
  }

  interface Keymap {
    pushScope(scope: Scope): void;
    popScope(scope: Scope): void;
  }

  class Scope {
    register(modifiers: Modifier[], key: string, func: KeymapEventHandler): KeymapEventInfo;
    unregister(handler: KeymapEventInfo): void;
  }

  type KeymapEventHandler = (evt: KeyboardEvent, ctx: KeymapContext) => false | any;

  interface KeymapEventInfo {
    scope: Scope;
    fn: KeymapEventHandler;
  }

  interface KeymapContext {
    vaultPath: string;
    key: string;
    modifiers: string;
  }

  class Menu {
    setNoIcon(): this;
    addItem(cb: (item: MenuItem) => any): this;
    addSeparator(): this;
    showAtMouseEvent(evt: MouseEvent): this;
    showAtPosition(position: { x: number; y: number }): this;
    hide(): this;
    close(): void;
  }

  class MenuItem {
    setTitle(title: string | DocumentFragment): this;
    setIcon(icon: string): this;
    setChecked(checked: boolean): this;
    setDisabled(disabled: boolean): this;
    setIsLabel(isLabel: boolean): this;
    onClick(callback: (evt: MouseEvent | KeyboardEvent) => any): this;
    setSection(section: string): this;
  }

  class Modal {
    app: App;
    containerEl: HTMLElement;
    contentEl: HTMLElement;
    modalEl: HTMLElement;
    titleEl: HTMLElement;
    constructor(app: App);
    open(): void;
    close(): void;
    onOpen(): void;
    onClose(): void;
  }

  class Notice {
    constructor(message: string | DocumentFragment, timeout?: number);
    hide(): void;
    setMessage(message: string | DocumentFragment): this;
  }

  class Setting {
    settingEl: HTMLElement;
    infoEl: HTMLElement;
    nameEl: HTMLElement;
    descEl: HTMLElement;
    controlEl: HTMLElement;
    constructor(containerEl: HTMLElement);
    setName(name: string | DocumentFragment): this;
    setDesc(desc: string | DocumentFragment): this;
    setClass(cls: string): this;
    setTooltip(tooltip: string): this;
    setHeading(): this;
    addText(cb: (component: TextComponent) => any): this;
    addToggle(cb: (component: ToggleComponent) => any): this;
    addButton(cb: (component: ButtonComponent) => any): this;
    addDropdown(cb: (component: DropdownComponent) => any): this;
  }

  interface TextComponent {
    inputEl: HTMLInputElement;
    getValue(): string;
    setValue(value: string): this;
    setPlaceholder(placeholder: string): this;
    onChange(callback: (value: string) => any): this;
  }

  interface ToggleComponent {
    getValue(): boolean;
    setValue(on: boolean): this;
    onChange(callback: (value: boolean) => any): this;
  }

  interface ButtonComponent {
    buttonEl: HTMLButtonElement;
    setButtonText(name: string): this;
    setIcon(icon: string): this;
    setCta(): this;
    setTooltip(tooltip: string): this;
    onClick(callback: (evt: MouseEvent) => any): this;
  }

  interface DropdownComponent {
    selectEl: HTMLSelectElement;
    getValue(): string;
    setValue(value: string): this;
    addOption(value: string, display: string): this;
    addOptions(options: Record<string, string>): this;
    onChange(callback: (value: string) => any): this;
  }

  function setIcon(el: HTMLElement, iconId: string): void;
  function setTooltip(el: HTMLElement, tooltip: string, options?: { placement?: string }): void;
  function normalizePath(path: string): string;
  function moment(): any;
  function debounce<T extends unknown[], V>(
    cb: (...args: T) => V,
    timeout?: number,
    resetTimer?: boolean
  ): Debouncer<T, V>;

  interface Debouncer<T extends unknown[], V> {
    (...args: T): V;
    cancel(): void;
  }
}
