var y=Object.defineProperty;var M=Object.getOwnPropertyDescriptor;var A=Object.getOwnPropertyNames;var I=Object.prototype.hasOwnProperty;var B=(i,o)=>{for(var t in o)y(i,t,{get:o[t],enumerable:!0})},P=(i,o,t,e)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of A(o))!I.call(i,n)&&n!==t&&y(i,n,{get:()=>o[n],enumerable:!(e=M(o,n))||e.enumerable});return i};var R=i=>P(y({},"__esModule",{value:!0}),i);var V={};B(V,{default:()=>T});module.exports=R(V);var D=require("obsidian");var d=require("obsidian");var b="onenote-layout-view",g="onenote-layout-styles",F={flowchart:"```mermaid\nflowchart TD\n    A[Start] --> B{Decision}\n    B -->|Yes| C[Result 1]\n    B -->|No| D[Result 2]\n```",sequence:"```mermaid\nsequenceDiagram\n    participant A as Alice\n    participant B as Bob\n    A->>B: Hello Bob!\n    B-->>A: Hi Alice!\n```",class:`\`\`\`mermaid
classDiagram
    class Animal{
        +String name
        +makeSound()
    }
    class Dog{
        +fetch()
    }
    Animal <|-- Dog
\`\`\``,er:`\`\`\`mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE-ITEM : contains
    CUSTOMER {
        string name
        string email
    }
\`\`\``,gantt:`\`\`\`mermaid
gantt
    title Project Plan
    dateFormat  YYYY-MM-DD
    section Phase 1
    Task A :a1, 2024-01-01, 30d
    Task B :after a1, 20d
\`\`\``,mindmap:`\`\`\`mermaid
mindmap
  root((Central Topic))
    Topic A
      Sub-topic 1
      Sub-topic 2
    Topic B
      Sub-topic 3
\`\`\``,pie:'```mermaid\npie title Distribution\n    "Category A" : 40\n    "Category B" : 35\n    "Category C" : 25\n```',timeline:"```mermaid\ntimeline\n    title History\n    2020 : Event A\n    2021 : Event B\n    2022 : Event C\n```"},E=`---
date: {{date}}
tags: [daily]
---

# {{date}}

## Tasks
- [ ]

## Notes

`,k=`---
date: {{date}}
tags: [meeting]
attendees: []
---

# Meeting \u2014 {{date}}

## Agenda

## Notes

## Action Items
- [ ]

`;var L=require("obsidian");function v(i){var t,e;let o=i.workspace.getActiveViewOfType((t=window.MarkdownView)!=null?t:Object);return(e=o==null?void 0:o.editor)!=null?e:null}function p(i,o,t){let e=v(i);if(!e)return;let n=e.getCursor();if(e.replaceSelection(o),t!==void 0){let a=e.getCursor()}e.focus()}function m(i,o,t){let e=v(i);if(!e)return;let n=e.getSelection();e.replaceSelection(o+(n||"text")+t),e.focus()}function u(i,o){let t=v(i);if(!t)return;let e=t.getCursor(),n=t.getLine(e.line),a=n.trimStart(),r=n.slice(0,n.length-a.length);a.startsWith(o)?t.setLine(e.line,r+a.slice(o.length)):t.setLine(e.line,r+o+a),t.focus()}var N=[{label:"styles",buttons:[{label:"H1",text:"H1",pill:!0,action:i=>u(i,"# ")},{label:"H2",text:"H2",pill:!0,action:i=>u(i,"## ")},{label:"H3",text:"H3",pill:!0,action:i=>u(i,"### ")},{label:"Body",text:"Body",pill:!0,action:i=>{let o=v(i);if(!o)return;let t=o.getCursor(),e=o.getLine(t.line);o.setLine(t.line,e.replace(/^#+\s*/,"")),o.focus()}},{label:"Quote",text:"\u275D",pill:!0,action:i=>u(i,"> ")},{label:"Code block",text:"</> ",pill:!0,action:i=>p(i,"\n```\n\n```\n")},{label:"Callout",text:"\u{1F4CC}",pill:!0,action:i=>p(i,`
> [!NOTE]
> `)},{label:"Footnote",text:"fn",pill:!0,action:i=>{let o=v(i);if(!o)return;let t=(o.getValue().match(/\[\^\d+\]/g)||[]).length+1;o.replaceSelection(`[^${t}]`),p(i,`

[^${t}]: `),o.focus()}}]},{label:"text",buttons:[{label:"Bold",icon:"bold",action:i=>m(i,"**","**")},{label:"Italic",icon:"italic",action:i=>m(i,"*","*")},{label:"Underline",icon:"underline",action:i=>m(i,"<u>","</u>")},{label:"Strikethrough",icon:"strikethrough",action:i=>m(i,"~~","~~")},{label:"Highlight",icon:"highlighter",action:i=>m(i,"==","==")},{label:"Inline code",icon:"code",action:i=>m(i,"`","`")}]},{label:"lists",buttons:[{label:"Bullet",icon:"list",action:i=>u(i,"- ")},{label:"Numbered",icon:"list-ordered",action:i=>u(i,"1. ")},{label:"Checklist",icon:"check-square",action:i=>u(i,"- [ ] ")},{label:"Indent",icon:"indent",action:i=>{let o=v(i);if(!o)return;let t=o.getCursor();o.setLine(t.line,"	"+o.getLine(t.line)),o.focus()}},{label:"Outdent",icon:"outdent",action:i=>{let o=v(i);if(!o)return;let t=o.getCursor(),e=o.getLine(t.line);o.setLine(t.line,e.replace(/^(\t| {1,4})/,"")),o.focus()}}]},{label:"view",buttons:[{label:"Preview",icon:"eye",action:i=>i.commands.executeCommandById("markdown:toggle-preview")},{label:"Split",icon:"columns",action:i=>i.commands.executeCommandById("workspace:split-vertical")},{label:"Focus",icon:"focus",action:i=>i.commands.executeCommandById("editor:toggle-fold-all")}]}],H=[{label:"basic",buttons:[{label:"Link",icon:"link",action:i=>m(i,"[","](url)")},{label:"Image",icon:"image",action:i=>p(i,"![alt](url)")},{label:"Table",icon:"table",action:i=>p(i,`
| Column 1 | Column 2 |
|----------|----------|
| Cell 1   | Cell 2   |
`)},{label:"Divider",icon:"minus",action:i=>p(i,`
---
`)}]},{label:"code",buttons:[{label:"Code block",icon:"code-2",action:i=>p(i,"\n```\n\n```\n")},{label:"Math/LaTeX",icon:"sigma",action:i=>p(i,`$$

$$`)}]},{label:"obsidian",buttons:[{label:"Wikilink",text:"[[]]",action:i=>p(i,"[[]]")},{label:"Tag",icon:"hash",action:i=>p(i,"#tag")},{label:"Date",icon:"calendar",action:i=>p(i,new Date().toISOString().split("T")[0])},{label:"Callout",icon:"alert-circle",action:i=>p(i,`
> [!NOTE]
> `)}]},{label:"embed",buttons:[{label:"Embed note",text:"![[]]",action:i=>p(i,"![[]]")},{label:"Embed media",icon:"film",action:i=>p(i,"![[media]]")}]}],O=[{label:"diagrams",buttons:Object.entries(F).map(([i,o])=>({label:i.charAt(0).toUpperCase()+i.slice(1),text:i.charAt(0).toUpperCase()+i.slice(1),action:t=>p(t,`
`+o+`
`)}))}],z=["Home","Insert","Draw"],_={Home:N,Insert:H,Draw:O},x=class{constructor(o,t){this.activeTab="Home";this.tabEls=new Map;this.app=o,this.el=t.createDiv({cls:"on-ribbon"}),this.buildTabs(),this.buildBody()}buildTabs(){let o=this.el.createDiv({cls:"on-ribbon-tabs"});for(let t of z){let e=o.createEl("button",{cls:"on-ribbon-tab",text:t});t===this.activeTab&&e.addClass("is-active"),e.addEventListener("click",()=>this.switchTab(t)),this.tabEls.set(t,e)}}buildBody(){this.bodyEl=this.el.createDiv({cls:"on-ribbon-body"}),this.renderGroups()}switchTab(o){var t,e;o!==this.activeTab&&((t=this.tabEls.get(this.activeTab))==null||t.removeClass("is-active"),this.activeTab=o,(e=this.tabEls.get(o))==null||e.addClass("is-active"),this.renderGroups())}renderGroups(){this.bodyEl.empty();let o=_[this.activeTab];if(this.activeTab==="Draw"){let t=this.bodyEl.createEl("span",{cls:"on-ribbon-group-label",text:"requires mermaid plugin"});t.style.cssText="align-self:center;margin-right:8px;"}for(let t of o){let e=this.bodyEl.createDiv({cls:"on-ribbon-group"}),n=e.createDiv({cls:"on-ribbon-group-buttons"});for(let a of t.buttons)this.renderButton(n,a);e.createEl("span",{cls:"on-ribbon-group-label",text:t.label})}}renderButton(o,t){let e=o.createEl("button",{cls:t.pill?"on-ribbon-btn is-pill":"on-ribbon-btn"});if(t.icon){let n=e.createSpan();(0,L.setIcon)(n,t.icon)}t.text&&e.createSpan({text:t.text}),e.title=t.label,e.addEventListener("click",()=>t.action(this.app))}};var l=require("obsidian");var w=class{constructor(o,t,e){this.activeFolder=null;this.activeFile=null;this.dropdownEl=null;this.openFolders=new Set;this.app=o,this.onOpenFile=e,this.el=t.createDiv({cls:"on-file-panel"}),this.buildNewSection(),this.listEl=this.el.createDiv({cls:"on-file-list"})}setActiveFolder(o){this.activeFolder=o,this.refresh()}setActiveFile(o){this.activeFile=o,this.refreshHighlight()}refresh(){this.listEl.empty(),this.activeFolder&&this.renderChildren(this.activeFolder.children,this.listEl,0)}refreshHighlight(){this.listEl.querySelectorAll(".on-file-item").forEach(o=>{var e;let t=o.dataset.path;o.toggleClass("is-active",t===((e=this.activeFile)==null?void 0:e.path))})}renderChildren(o,t,e){let n=[...o].sort((a,r)=>a instanceof l.TFolder&&!(r instanceof l.TFolder)?1:!(a instanceof l.TFolder)&&r instanceof l.TFolder?-1:a.name.localeCompare(r.name));for(let a of n)a instanceof l.TFolder?this.renderFolder(a,t):a instanceof l.TFile&&this.renderFile(a,t)}renderFile(o,t){var n;let e=t.createDiv({cls:"on-file-item"});e.dataset.path=o.path,o.path===((n=this.activeFile)==null?void 0:n.path)&&e.addClass("is-active"),e.createSpan({cls:"on-file-item-icon",text:"\u{1F4C4}"}),e.createSpan({cls:"on-file-item-name",text:o.basename}),e.addEventListener("click",()=>this.onOpenFile(o)),e.addEventListener("contextmenu",a=>this.showFileMenu(a,o))}renderFolder(o,t){let e=this.openFolders.has(o.path),n=t.createDiv({cls:"on-folder-group"}),a=n.createDiv({cls:"on-folder-group-header"}),r=a.createSpan({cls:e?"on-folder-group-chevron is-open":"on-folder-group-chevron",text:"\u25B6"}),s=a.createSpan({cls:"on-folder-group-icon",text:e?"\u{1F4C2}":"\u{1F4C1}"});a.createSpan({cls:"on-folder-group-name",text:o.name});let c=n.createDiv({cls:e?"on-folder-group-children is-open":"on-folder-group-children"});e&&this.renderChildren(o.children,c,1),a.addEventListener("click",()=>{let h=!this.openFolders.has(o.path);h?(this.openFolders.add(o.path),c.empty(),this.renderChildren(o.children,c,1)):this.openFolders.delete(o.path),r.toggleClass("is-open",h),s.textContent=h?"\u{1F4C2}":"\u{1F4C1}",c.toggleClass("is-open",h)}),a.addEventListener("contextmenu",h=>this.showFolderMenu(h,o))}buildNewSection(){let o=this.el.createDiv({cls:"on-file-panel-new"}),t=o.createDiv({cls:"on-file-new-btn"});t.createSpan({text:"+ new"});let e=o.createDiv({cls:"on-file-panel-divider"});t.addEventListener("click",n=>{n.stopPropagation(),this.toggleNewDropdown(o,e)})}toggleNewDropdown(o,t){if(this.dropdownEl){this.dropdownEl.remove(),this.dropdownEl=null;return}let e=o.createDiv({cls:"on-file-new-dropdown"});this.dropdownEl=e;let n=e.createEl("div");n.createDiv({cls:"on-file-new-dropdown-section-label",text:"create"}),this.addDropdownItem(n,"\u{1F4C4}","New note",()=>this.createNewNote()),this.addDropdownItem(n,"\u{1F4C1}","New folder",()=>this.createNewFolder());let a=e.createEl("div");a.createDiv({cls:"on-file-new-dropdown-section-label",text:"from template"}),this.addDropdownItem(a,"\u{1F4C5}","Daily note",()=>this.createFromTemplate("daily")),this.addDropdownItem(a,"\u{1F5D2}","Meeting note",()=>this.createFromTemplate("meeting"));let r=s=>{e.contains(s.target)||(e.remove(),this.dropdownEl=null,document.removeEventListener("click",r,{capture:!0}))};setTimeout(()=>document.addEventListener("click",r,{capture:!0}),0)}addDropdownItem(o,t,e,n){let a=o.createDiv({cls:"on-file-new-dropdown-item"});a.createSpan({text:t}),a.createSpan({text:e}),a.addEventListener("click",()=>{var r;(r=this.dropdownEl)==null||r.remove(),this.dropdownEl=null,n()})}async createNewNote(){if(!this.activeFolder)return;let o=this.activeFolder.isRoot()?"":this.activeFolder.path+"/",t=1,e;do e=(0,l.normalizePath)(`${o}Untitled${t>1?" "+t:""}.md`),t++;while(this.app.vault.getAbstractFileByPath(e));try{let n=await this.app.vault.create(e,"");this.onOpenFile(n)}catch(n){new l.Notice("Failed to create note: "+n)}}async createNewFolder(){if(!this.activeFolder)return;let o=this.activeFolder.isRoot()?"":this.activeFolder.path+"/",t=1,e;do e=(0,l.normalizePath)(`${o}New Folder${t>1?" "+t:""}`),t++;while(this.app.vault.getAbstractFileByPath(e));try{await this.app.vault.createFolder(e),this.refresh()}catch(n){new l.Notice("Failed to create folder: "+n)}}async createFromTemplate(o){if(!this.activeFolder)return;let t=new Date().toISOString().split("T")[0],e=o==="daily"?E.replace(/\{\{date\}\}/g,t):k.replace(/\{\{date\}\}/g,t),n=o==="daily"?t:`meeting-${t}`,a=this.activeFolder.isRoot()?"":this.activeFolder.path+"/",r=(0,l.normalizePath)(`${a}${n}.md`),s=2;for(;this.app.vault.getAbstractFileByPath(r);)r=(0,l.normalizePath)(`${a}${n}-${s}.md`),s++;try{let c=await this.app.vault.create(r,e);this.onOpenFile(c)}catch(c){new l.Notice("Failed to create note: "+c)}}showFileMenu(o,t){o.preventDefault();let e=new l.Menu;e.addItem(n=>n.setTitle("Open").setIcon("file-open").onClick(()=>this.onOpenFile(t))),e.addSeparator(),e.addItem(n=>n.setTitle("Rename").setIcon("pencil").onClick(()=>this.renameFileInline(t))),e.addSeparator(),e.addItem(n=>n.setTitle("Delete").setIcon("trash").onClick(async()=>{try{await this.app.vault.delete(t)}catch(a){new l.Notice("Delete failed: "+a)}})),e.showAtMouseEvent(o)}showFolderMenu(o,t){o.preventDefault();let e=new l.Menu;e.addItem(n=>n.setTitle("New note here").setIcon("file-plus").onClick(async()=>{let a=t.isRoot()?"":t.path+"/",r=1,s;do s=(0,l.normalizePath)(`${a}Untitled${r>1?" "+r:""}.md`),r++;while(this.app.vault.getAbstractFileByPath(s));try{let c=await this.app.vault.create(s,"");this.onOpenFile(c)}catch(c){new l.Notice("Failed: "+c)}})),e.addItem(n=>n.setTitle("New subfolder").setIcon("folder-plus").onClick(async()=>{let a=t.isRoot()?"":t.path+"/",r=1,s;do s=(0,l.normalizePath)(`${a}New Folder${r>1?" "+r:""}`),r++;while(this.app.vault.getAbstractFileByPath(s));try{await this.app.vault.createFolder(s),this.refresh()}catch(c){new l.Notice("Failed: "+c)}})),e.addSeparator(),e.addItem(n=>n.setTitle("Rename").setIcon("pencil").onClick(()=>this.renameFolderInline(t))),e.addSeparator(),e.addItem(n=>n.setTitle("Delete").setIcon("trash").onClick(async()=>{try{await this.app.vault.delete(t,!0)}catch(a){new l.Notice("Delete failed: "+a)}})),e.showAtMouseEvent(o)}renameFileInline(o){let t=this.listEl.querySelector(`[data-path="${CSS.escape(o.path)}"]`);if(!t)return;let e=t.querySelector(".on-file-item-name");if(!e)return;let n=document.createElement("input");n.className="on-inline-input",n.value=o.basename,e.replaceWith(n),n.focus(),n.select();let a=async()=>{let r=n.value.trim();if(r&&r!==o.basename){let s=(0,l.normalizePath)(o.parent?o.parent.path+"/"+r+".md":r+".md");try{await this.app.vault.rename(o,s)}catch(c){new l.Notice("Rename failed: "+c)}}this.refresh()};n.addEventListener("blur",a),n.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),n.blur()),r.key==="Escape"&&this.refresh()})}renameFolderInline(o){let t=this.listEl.querySelector(".on-folder-group-header"),e=window.prompt("Rename folder:",o.name);if(!e||e===o.name)return;let n=o.parent,a=(0,l.normalizePath)(n&&!n.isRoot()?n.path+"/"+e:e);this.app.vault.rename(o,a).catch(r=>new l.Notice("Rename failed: "+r))}};var f=class extends d.ItemView{constructor(t){super(t);this.icon="layout";this.navigation=!1;this.folderTabs=new Map;this.activeFolder=null;this.lastFileByFolder=new Map;this.vaultEventRefs=[]}getViewType(){return b}getDisplayText(){return"OneNote Layout"}getIcon(){return"layout"}async onOpen(){let{contentEl:t}=this;t.addClass("onenote-layout-view"),t.empty(),this.ribbon=new x(this.app,t),this.folderTabBar=t.createDiv({cls:"on-folder-bar"}),this.buildFolderTabBar();let e=t.createDiv({cls:"on-main-area"});this.buildLeftStrip(e),e.createDiv({cls:"on-editor-area"}).createEl("span",{text:"Open a note to start editing"}),this.filePanel=new w(this.app,e,h=>this.openFile(h));let a=this.app.vault.on("create",()=>this.onVaultChange()),r=this.app.vault.on("delete",()=>this.onVaultChange()),s=this.app.vault.on("rename",()=>this.onVaultChange());this.vaultEventRefs.push(a,r,s);let c=this.getTopFolders();c.length>0&&this.activateFolder(c[0]),this.registerEvent(this.app.workspace.on("active-leaf-change",()=>this.syncActiveFile()))}async onClose(){for(let t of this.vaultEventRefs)this.app.vault.offref(t);this.vaultEventRefs=[]}getTopFolders(){return this.app.vault.getRoot().children.filter(e=>e instanceof d.TFolder).sort((e,n)=>e.name.localeCompare(n.name))}buildFolderTabBar(){this.folderTabBar.empty(),this.folderTabs.clear(),this.folderTabBar.createDiv({cls:"on-folder-bar-notebook",text:"\u{1F4D3}"});let t=this.getTopFolders();for(let n of t)this.addFolderTab(n);let e=this.folderTabBar.createDiv({cls:"on-folder-bar-add",text:"+"});e.title="New top-level folder",e.addEventListener("click",()=>this.createTopLevelFolder())}addFolderTab(t){var r;let e=this.folderTabBar.createDiv({cls:"on-folder-tab"}),n=e.createSpan({cls:"on-folder-tab-icon",text:"\u{1F4C1}"}),a=e.createSpan({cls:"on-folder-tab-name"});return this.updateTabLabel(e,t,a),e.dataset.folderPath=t.path,t.path===((r=this.activeFolder)==null?void 0:r.path)&&(e.addClass("is-active"),n.textContent="\u{1F4C2}"),e.addEventListener("click",()=>this.activateFolder(t)),e.addEventListener("contextmenu",s=>this.showFolderTabMenu(s,t)),this.folderTabs.set(t.path,e),e}updateTabLabel(t,e,n){let a=n!=null?n:t.querySelector(".on-folder-tab-name");if(!a)return;let r=this.lastFileByFolder.get(e.path);a.textContent=r?r.basename:e.name}activateFolder(t){if(this.activeFolder){let a=this.folderTabs.get(this.activeFolder.path);if(a){a.removeClass("is-active");let r=a.querySelector(".on-folder-tab-icon");r&&(r.textContent="\u{1F4C1}")}}this.activeFolder=t;let e=this.folderTabs.get(t.path);if(e){e.addClass("is-active");let a=e.querySelector(".on-folder-tab-icon");a&&(a.textContent="\u{1F4C2}")}this.filePanel.setActiveFolder(t);let n=this.lastFileByFolder.get(t.path);n&&this.app.vault.getAbstractFileByPath(n.path)instanceof d.TFile&&this.openFile(n)}async openFile(t){var n;this.activeFolder&&(this.lastFileByFolder.set(this.activeFolder.path,t),this.updateTabLabel((n=this.folderTabs.get(this.activeFolder.path))!=null?n:document.createElement("div"),this.activeFolder)),this.filePanel.setActiveFile(t);let e=null;this.app.workspace.iterateAllLeaves(a=>{e||a!==this.leaf&&a.view.getViewType()==="markdown"&&(e=a)}),e||(e=this.app.workspace.getLeaf("split")),e&&(await e.openFile(t,{active:!0}),this.app.workspace.setActiveLeaf(e,{focus:!0}))}syncActiveFile(){var a,r;let t=this.app.workspace.getMostRecentLeaf();if(!t||t===this.leaf)return;let e=t.view,n=(a=e==null?void 0:e.file)!=null?a:null;n instanceof d.TFile&&(this.filePanel.setActiveFile(n),this.activeFolder&&n.path.startsWith(this.activeFolder.path+"/")&&(this.lastFileByFolder.set(this.activeFolder.path,n),this.updateTabLabel((r=this.folderTabs.get(this.activeFolder.path))!=null?r:document.createElement("div"),this.activeFolder)))}onVaultChange(){this.buildFolderTabBar(),this.filePanel.refresh()}buildLeftStrip(t){let e=t.createDiv({cls:"on-left-strip"}),n=[{icon:"folder",cmd:"file-explorer:open",title:"Files"},{icon:"search",cmd:"global-search:open",title:"Search"},{icon:"git-fork",cmd:"graph:open",title:"Graph"},{icon:"bookmark",cmd:"bookmarks:open",title:"Bookmarks"},{icon:"tag",cmd:"tag-pane:open",title:"Tags"}];for(let r of n){let s=e.createEl("button",{cls:"on-strip-btn",title:r.title});(0,d.setIcon)(s,r.icon),s.addEventListener("click",()=>this.app.commands.executeCommandById(r.cmd))}e.createDiv({cls:"on-strip-spacer"});let a=e.createEl("button",{cls:"on-strip-btn",title:"Settings"});(0,d.setIcon)(a,"settings"),a.addEventListener("click",()=>this.app.commands.executeCommandById("app:open-settings"))}async createTopLevelFolder(){let t=1,e;do e=(0,d.normalizePath)(`New Folder${t>1?" "+t:""}`),t++;while(this.app.vault.getAbstractFileByPath(e));try{await this.app.vault.createFolder(e)}catch(n){new d.Notice("Failed to create folder: "+n)}}showFolderTabMenu(t,e){t.preventDefault();let n=new d.Menu;n.addItem(a=>a.setTitle("Rename").setIcon("pencil").onClick(()=>{let r=window.prompt("Rename folder:",e.name);if(!r||r===e.name)return;let s=e.parent,c=(0,d.normalizePath)(s&&!s.isRoot()?s.path+"/"+r:r);this.app.vault.rename(e,c).catch(h=>new d.Notice("Rename failed: "+h))})),n.addSeparator(),n.addItem(a=>a.setTitle("Delete").setIcon("trash").onClick(async()=>{try{await this.app.vault.delete(e,!0)}catch(r){new d.Notice("Delete failed: "+r)}})),n.showAtMouseEvent(t)}};f.viewType=b;var $=`
/* \u2500\u2500 OneNote Layout Plugin \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.onenote-layout-view {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: var(--background-primary);
  font-family: var(--font-interface);
}

/* \u2500\u2500 Ribbon \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

/* \u2500\u2500 Folder tab bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

/* \u2500\u2500 Main area \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.on-main-area {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

/* \u2500\u2500 Left icon strip \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

/* \u2500\u2500 Editor placeholder \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

/* \u2500\u2500 File panel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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

/* \u2500\u2500 Inline rename input \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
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
`;function C(){if(document.getElementById(g))return;let i=document.createElement("style");i.id=g,i.textContent=$,document.head.appendChild(i)}function S(){var i;(i=document.getElementById(g))==null||i.remove()}var T=class extends D.Plugin{async onload(){C(),this.registerView(b,o=>new f(o)),this.addCommand({id:"open-onenote-layout",name:"Open OneNote Layout",callback:()=>this.activateView()}),this.addRibbonIcon("layout","OneNote Layout",()=>this.activateView()),this.app.workspace.onLayoutReady(()=>{this.activateView(),this.app.workspace.leftSplit.collapse()})}onunload(){S(),this.app.workspace.leftSplit.expand(),this.app.workspace.detachLeavesOfType(b)}async activateView(){let o=this.app.workspace.getLeavesOfType(b);if(o.length>0){this.app.workspace.revealLeaf(o[0]);return}let t=this.app.workspace.getLeaf("split");await t.setViewState({type:b,active:!0}),this.app.workspace.revealLeaf(t)}};
