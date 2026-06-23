import { STYLE_TAG_ID } from "./constants";

export const CSS = `
/* ── OneNote Layout Plugin ──────────────────────────────────────── */
.onenote-layout-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: var(--background-primary);
  font-family: var(--font-interface);
}

/* ── Ribbon ─────────────────────────────────────────────────────── */
.on-ribbon {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  background: var(--background-secondary);
  border-bottom: 1px solid var(--background-modifier-border);
  user-select: none;
}

.on-ribbon-tabs {
  display: flex;
  align-items: flex-end;
  padding: 0 8px;
  gap: 2px;
  border-bottom: 1px solid var(--background-modifier-border);
}

.on-ribbon-tab {
  padding: 6px 14px 5px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 4px 4px 0 0;
  background: transparent;
  transition: color 0.1s;
  white-space: nowrap;
}

.on-ribbon-tab:hover {
  color: var(--text-normal);
  background: var(--background-modifier-hover);
}

.on-ribbon-tab.is-active {
  color: var(--text-normal);
  background: var(--background-primary);
  border-color: var(--background-modifier-border);
  margin-bottom: -1px;
  padding-bottom: 6px;
}

.on-ribbon-body {
  display: flex;
  align-items: stretch;
  padding: 4px 8px;
  gap: 0;
  min-height: 56px;
  overflow: hidden;
  position: relative;
}

.on-ribbon-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2px 8px;
  border-right: 0.5px solid var(--background-modifier-border);
  gap: 2px;
  flex-shrink: 0;
}

.on-ribbon-group:last-child {
  border-right: none;
}

.on-ribbon-group-buttons {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-wrap: wrap;
  justify-content: center;
}

.on-ribbon-group-label {
  font-size: 10px;
  color: var(--text-faint);
  margin-top: 2px;
  white-space: nowrap;
}

.on-ribbon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--text-normal);
  cursor: pointer;
  font-size: 12px;
  font-family: var(--font-interface);
  white-space: nowrap;
  transition: background 0.1s;
  min-height: 28px;
  gap: 4px;
}

.on-ribbon-btn:hover {
  background: var(--background-modifier-hover);
}

.on-ribbon-btn.is-pill {
  font-weight: 600;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 99px;
  border: 1px solid var(--background-modifier-border);
}

.on-ribbon-btn .lucide,
.on-ribbon-btn svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.on-ribbon-overflow-btn {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  padding: 4px 6px;
  background: var(--background-secondary);
  border: 1px solid var(--background-modifier-border);
  border-radius: 4px;
  cursor: pointer;
  color: var(--text-muted);
  font-size: 12px;
}

/* ── Folder tab bar ──────────────────────────────────────────────── */
.on-folder-bar {
  display: flex;
  align-items: flex-end;
  padding: 0 0 0 8px;
  background: var(--background-secondary-alt);
  border-bottom: 1px solid var(--background-modifier-border);
  flex-shrink: 0;
  overflow-x: hidden;
  gap: 2px;
  user-select: none;
}

.on-folder-bar-notebook {
  display: flex;
  align-items: center;
  padding: 6px 8px 6px 4px;
  color: var(--text-muted);
  font-size: 18px;
  flex-shrink: 0;
  border-right: 1px solid var(--background-modifier-border);
  margin-right: 4px;
}

.on-folder-tab {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px 5px;
  font-size: 12px;
  color: var(--text-muted);
  cursor: pointer;
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  background: transparent;
  white-space: nowrap;
  transition: background 0.1s, color 0.1s;
  max-width: 160px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.on-folder-tab:hover {
  color: var(--text-normal);
  background: var(--background-modifier-hover);
}

.on-folder-tab.is-active {
  color: var(--text-normal);
  background: var(--background-primary);
  border-color: var(--background-modifier-border);
  border-bottom-color: var(--background-primary);
  margin-bottom: -1px;
  padding-bottom: 6px;
  font-weight: 500;
}

.on-folder-tab-icon {
  flex-shrink: 0;
  font-size: 13px;
}

.on-folder-tab-name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.on-folder-bar-add {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px 10px;
  color: var(--text-muted);
  cursor: pointer;
  font-size: 16px;
  border-radius: 4px;
  transition: background 0.1s;
  flex-shrink: 0;
  margin-left: 4px;
  align-self: center;
}

.on-folder-bar-add:hover {
  color: var(--text-normal);
  background: var(--background-modifier-hover);
}

/* ── Main area ───────────────────────────────────────────────────── */
.on-main-area {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

/* ── Left icon strip ─────────────────────────────────────────────── */
.on-left-strip {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 42px;
  flex-shrink: 0;
  background: var(--background-secondary);
  border-right: 1px solid var(--background-modifier-border);
  padding: 4px 0;
  gap: 2px;
}

.on-strip-spacer {
  flex: 1;
}

.on-strip-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: background 0.1s, color 0.1s;
}

.on-strip-btn:hover {
  background: var(--background-modifier-hover);
  color: var(--text-normal);
}

.on-strip-btn svg {
  width: 16px;
  height: 16px;
}

/* ── Editor placeholder ──────────────────────────────────────────── */
.on-editor-area {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--background-primary);
  color: var(--text-faint);
  font-size: 13px;
}

/* ── File panel ──────────────────────────────────────────────────── */
.on-file-panel {
  width: 210px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: var(--background-secondary);
  border-left: 1px solid var(--background-modifier-border);
  overflow-y: auto;
  overflow-x: hidden;
}

.on-file-panel-new {
  padding: 8px 12px 6px;
  flex-shrink: 0;
}

.on-file-new-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
  cursor: pointer;
  padding: 3px 0;
  border-radius: 4px;
  transition: color 0.1s;
}

.on-file-new-btn:hover {
  color: var(--interactive-accent);
}

.on-file-panel-divider {
  height: 1px;
  background: var(--background-modifier-border);
  margin: 6px 0 4px;
}

.on-file-new-dropdown {
  margin-top: 4px;
  background: var(--background-secondary-alt);
  border: 1px solid var(--background-modifier-border);
  border-radius: 6px;
  overflow: hidden;
  font-size: 12px;
}

.on-file-new-dropdown-section-label {
  padding: 4px 10px 2px;
  font-size: 10px;
  color: var(--text-faint);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-top: 4px;
}

.on-file-new-dropdown-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  cursor: pointer;
  color: var(--text-normal);
  transition: background 0.1s;
}

.on-file-new-dropdown-item:hover {
  background: var(--background-modifier-hover);
}

.on-file-list {
  flex: 1;
  padding: 0 0 8px;
}

.on-file-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  font-size: 12px;
  color: var(--text-normal);
  cursor: pointer;
  border-radius: 4px;
  margin: 1px 4px;
  transition: background 0.1s;
  overflow: hidden;
}

.on-file-item:hover {
  background: var(--background-modifier-hover);
}

.on-file-item.is-active {
  background: var(--interactive-accent);
  color: white;
}

.on-file-item-icon {
  flex-shrink: 0;
  font-size: 12px;
  opacity: 0.7;
}

.on-file-item-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.on-folder-group {
  margin: 2px 0;
}

.on-folder-group-header {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  font-size: 12px;
  color: var(--text-muted);
  cursor: pointer;
  border-radius: 4px;
  margin: 0 4px;
  transition: background 0.1s;
  user-select: none;
}

.on-folder-group-header:hover {
  background: var(--background-modifier-hover);
  color: var(--text-normal);
}

.on-folder-group-chevron {
  font-size: 9px;
  transition: transform 0.15s;
  flex-shrink: 0;
  color: var(--text-faint);
}

.on-folder-group-chevron.is-open {
  transform: rotate(90deg);
}

.on-folder-group-icon {
  flex-shrink: 0;
  font-size: 13px;
}

.on-folder-group-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  font-weight: 500;
}

.on-folder-group-children {
  padding-left: 12px;
  display: none;
}

.on-folder-group-children.is-open {
  display: block;
}

/* ── Inline rename input ─────────────────────────────────────────── */
.on-inline-input {
  font-size: 12px;
  padding: 2px 6px;
  border: 1px solid var(--interactive-accent);
  border-radius: 4px;
  background: var(--background-primary);
  color: var(--text-normal);
  width: 100%;
  box-sizing: border-box;
  outline: none;
  font-family: var(--font-interface);
}
`;

export function injectStyles(): void {
  if (document.getElementById(STYLE_TAG_ID)) return;
  const el = document.createElement("style");
  el.id = STYLE_TAG_ID;
  el.textContent = CSS;
  document.head.appendChild(el);
}

export function removeStyles(): void {
  document.getElementById(STYLE_TAG_ID)?.remove();
}
