export const VIEW_TYPE = "onenote-layout-view";
export const STYLE_TAG_ID = "onenote-layout-styles";

export const MERMAID_TEMPLATES: Record<string, string> = {
  flowchart: "```mermaid\nflowchart TD\n    A[Start] --> B{Decision}\n    B -->|Yes| C[Result 1]\n    B -->|No| D[Result 2]\n```",
  sequence: "```mermaid\nsequenceDiagram\n    participant A as Alice\n    participant B as Bob\n    A->>B: Hello Bob!\n    B-->>A: Hi Alice!\n```",
  class: "```mermaid\nclassDiagram\n    class Animal{\n        +String name\n        +makeSound()\n    }\n    class Dog{\n        +fetch()\n    }\n    Animal <|-- Dog\n```",
  er: "```mermaid\nerDiagram\n    CUSTOMER ||--o{ ORDER : places\n    ORDER ||--|{ LINE-ITEM : contains\n    CUSTOMER {\n        string name\n        string email\n    }\n```",
  gantt: "```mermaid\ngantt\n    title Project Plan\n    dateFormat  YYYY-MM-DD\n    section Phase 1\n    Task A :a1, 2024-01-01, 30d\n    Task B :after a1, 20d\n```",
  mindmap: "```mermaid\nmindmap\n  root((Central Topic))\n    Topic A\n      Sub-topic 1\n      Sub-topic 2\n    Topic B\n      Sub-topic 3\n```",
  pie: '```mermaid\npie title Distribution\n    "Category A" : 40\n    "Category B" : 35\n    "Category C" : 25\n```',
  timeline: "```mermaid\ntimeline\n    title History\n    2020 : Event A\n    2021 : Event B\n    2022 : Event C\n```",
};

export const DAILY_NOTE_TEMPLATE = `---
date: {{date}}
tags: [daily]
---

# {{date}}

## Tasks
- [ ]

## Notes

`;

export const MEETING_NOTE_TEMPLATE = `---
date: {{date}}
tags: [meeting]
attendees: []
---

# Meeting — {{date}}

## Agenda

## Notes

## Action Items
- [ ]

`;
