# 🚀 Flow Forge

<p align="center">
  <b>A Modern Visual Workflow Builder for AI & Automation Pipelines</b>
</p>

<p align="center">
  Build, connect, validate, and analyze workflows through an intuitive node-based interface.
</p>

---

## ✨ Overview

Flow Forge is a visual workflow builder that enables users to create intelligent pipelines using a drag-and-drop canvas.

Users can visually connect nodes, define workflow logic, validate execution graphs, and analyze pipeline structures before deployment.

The platform combines:

* Visual Node-Based Workflow Design
* Dynamic Variable Handling
* DAG Validation
* Modern Interactive UI
* Backend Workflow Analysis
* Extensible Node Architecture

---

## 🏗️ Architecture

```text
┌─────────────────────────┐
│      React Frontend     │
│                         │
│  ReactFlow Canvas       │
│  Node System            │
│  Zustand Store          │
│  Dynamic UI Logic       │
└────────────┬────────────┘
             │
             │ API Request
             ▼
┌─────────────────────────┐
│     FastAPI Backend     │
│                         │
│  Pipeline Analysis      │
│  DAG Validation         │
│  Graph Processing       │
└────────────┬────────────┘
             │
             ▼
      Pipeline Results
```

---

## 🎯 Core Features

### Visual Workflow Builder

* Drag & Drop Nodes
* Connect Workflows Visually
* Interactive Canvas
* Zoom & Pan Support
* Real-Time Workflow Creation

### Reusable Node Architecture

Built using a scalable BaseNode abstraction.

```text
BaseNode
├── InputNode
├── OutputNode
├── LLMNode
├── TextNode
├── ApiNode
├── PromptTemplateNode
├── FilterNode
├── TransformNode
└── NoteNode
```

Benefits:

* Reduced Code Duplication
* Easier Maintenance
* Faster Feature Development
* Consistent UI Components

---

## 🧠 Dynamic Text Variables

Text nodes support dynamic variable creation.

Example:

```text
Hello {{name}}

Your order number is {{orderId}}
```

Automatically generates workflow inputs:

```text
name
orderId
```

Features:

* Dynamic Handle Generation
* Variable Detection
* Automatic Parsing
* Live Updates

---

## 🔄 Workflow Validation

Flow Forge performs backend workflow analysis.

Pipeline:

```text
Input
  │
  ▼
LLM
  │
  ▼
Filter
  │
  ▼
Output
```

Analysis includes:

* Total Nodes
* Total Connections
* DAG Validation

---

## 📊 DAG Validation

The system validates whether a workflow forms a:

**Directed Acyclic Graph (DAG)**

Valid:

```text
Input → LLM → Output
```

Invalid:

```text
Input → LLM
   ▲      │
   └──────┘
```

Benefits:

* Prevent Infinite Loops
* Safe Workflow Execution
* Proper Dependency Resolution
* Workflow Integrity

---

## 🎨 User Experience

Modern interface designed for workflow-heavy applications.

Features:

* Dark Theme
* Responsive Layout
* Interactive Nodes
* Visual Connection System
* Smooth Workflow Creation
* Professional Dashboard Experience

---

## 🛠️ Tech Stack

### Frontend

* React
* ReactFlow
* Zustand
* JavaScript
* CSS3

### Backend

* FastAPI
* Python

### Concepts

* Graph Theory
* DAG Validation
* Component Abstraction
* State Management
* Workflow Orchestration

---

## 📂 Project Structure

```text
Flow-Forge
│
├── backend
│   └── main.py
│
├── frontend
│   ├── public
│   └── src
│       ├── nodes
│       │   ├── BaseNode.js
│       │   ├── inputNode.js
│       │   ├── outputNode.js
│       │   ├── llmNode.js
│       │   ├── textNode.js
│       │   └── customNodes.js
│       │
│       ├── App.js
│       ├── ui.js
│       ├── toolbar.js
│       ├── submit.js
│       ├── store.js
│       └── index.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Virajbane/Flow-Forge.git
cd Flow-Forge
```

### Frontend

```bash
cd frontend

npm install

npm start
```

Frontend runs at:

```text
http://localhost:3000
```

---

### Backend

```bash
cd backend

pip install fastapi uvicorn

uvicorn main:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

---

## 🚀 Future Enhancements

* Workflow Execution Engine
* Node Templates
* Save & Load Pipelines
* Multi-Agent Workflows
* LangGraph Integration
* AI Agent Orchestration
* Real-Time Collaboration
* Workflow Versioning
* Cloud Deployment
* User Authentication

---

## 👨‍💻 Author

**Viraj Bane**

AI Engineer | Generative AI | RAG | Agentic AI | Full Stack Development

GitHub: https://github.com/Virajbane

LinkedIn: https://linkedin.com/in/virubane

---

<p align="center">
Built with ❤️ using React, ReactFlow, Zustand, FastAPI, and Graph-Based Workflow Design.
</p>
