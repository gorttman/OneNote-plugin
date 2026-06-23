import { Plugin, WorkspaceLeaf } from "obsidian";
import { OneNoteView } from "./OneNoteView";
import { VIEW_TYPE } from "./constants";
import { injectStyles, removeStyles } from "./injectStyles";

export default class OneNoteLayoutPlugin extends Plugin {
  async onload(): Promise<void> {
    injectStyles();

    this.registerView(VIEW_TYPE, (leaf) => new OneNoteView(leaf));

    this.addCommand({
      id: "open-onenote-layout",
      name: "Open OneNote Layout",
      callback: () => this.activateView(),
    });

    this.addRibbonIcon("layout", "OneNote Layout", () => this.activateView());

    this.app.workspace.onLayoutReady(() => {
      this.activateView();
      this.app.workspace.leftSplit.collapse();
    });
  }

  onunload(): void {
    removeStyles();
    this.app.workspace.leftSplit.expand();
    this.app.workspace.detachLeavesOfType(VIEW_TYPE);
  }

  private async activateView(): Promise<void> {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE);
    if (existing.length > 0) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }

    // Open as a left panel leaf
    const leaf = this.app.workspace.getLeaf("split");
    await leaf.setViewState({ type: VIEW_TYPE, active: true });
    this.app.workspace.revealLeaf(leaf);
  }
}
