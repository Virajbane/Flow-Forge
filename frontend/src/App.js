// App.js — Full shell layout
import { useState, useEffect, useCallback } from 'react';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './index.css';

const NODE_DEFS = [
  { type: 'customInput',    label: 'Input',           icon: '⬇',  color: '#6366F1' },
  { type: 'customOutput',   label: 'Output',          icon: '⬆',  color: '#10B981' },
  { type: 'llm',            label: 'LLM',             icon: '🧠', color: '#F59E0B' },
  { type: 'text',           label: 'Text',            icon: '📝', color: '#8B5CF6' },
  { type: 'api',            label: 'API Call',        icon: '🌐', color: '#0EA5E9' },
  { type: 'promptTemplate', label: 'Prompt Template', icon: '📋', color: '#D946EF' },
  { type: 'filter',         label: 'Filter',          icon: '🔍', color: '#F97316' },
  { type: 'note',           label: 'Note',            icon: '🗒️', color: '#78716C' },
  { type: 'transform',      label: 'Transform',       icon: '⚙️', color: '#14B8A6' },
];

const storeSelector = s => ({ nodes: s.nodes, edges: s.edges, clearAll: s.clearAll, addNode: s.addNode, getNodeID: s.getNodeID });

function CommandPalette({ onClose, addNode, getNodeID }) {
  const [q, setQ] = useState('');
  const filtered = NODE_DEFS.filter(n => n.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const spawnNode = (type) => {
    const id = getNodeID(type);
    addNode({ id, type, position: { x: 300 + Math.random() * 200, y: 200 + Math.random() * 150 }, data: { id, nodeType: type } });
    onClose();
  };

  return (
    <div className="cmd-overlay" onClick={onClose}>
      <div className="cmd-palette" onClick={e => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <span className="cmd-input-icon">⌘</span>
          <input
            className="cmd-input"
            autoFocus
            placeholder="Search nodes or actions…"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          <kbd>ESC</kbd>
        </div>
        <div className="cmd-list">
          <div className="cmd-group-label">Add Node</div>
          {filtered.map(n => (
            <div key={n.type} className="cmd-item" onClick={() => spawnNode(n.type)}>
              <div className="cmd-item-icon" style={{ background: 'var(--surface-2)', border: '1px solid var(--border-strong)' }}>{n.icon}</div>
              <span className="cmd-item-label">Add {n.label}</span>
              <span style={{ fontSize: 11, color: 'var(--text-3)' }}>node</span>
            </div>
          ))}
        </div>
        <div className="cmd-footer">
          <div className="cmd-footer-hint"><kbd>↵</kbd> select</div>
          <div className="cmd-footer-hint"><kbd>ESC</kbd> close</div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { nodes, edges, clearAll, addNode, getNodeID } = useStore(storeSelector, shallow);
  const [cmdOpen, setCmdOpen] = useState(false);

  // ⌘K shortcut
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen(v => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="app-shell">
      {/* Top nav */}
      <header className="topnav">
        <div className="topnav-brand">
          <div className="topnav-logo">⚡</div>
          <span className="topnav-name">VectorShift</span>
        </div>
        <div className="topnav-divider" />
        <span className="topnav-pipeline-name">Untitled Pipeline</span>
        <div className="topnav-spacer" />
        <div className="topnav-stats">
          <div className="stat-chip">
            <div className="stat-chip-dot" />
            {nodes.length} nodes
          </div>
          <div className="stat-chip">
            <div className="stat-chip-dot" />
            {edges.length} edges
          </div>
        </div>
        <div className="topnav-actions">
          <button className="btn btn-ghost" onClick={() => setCmdOpen(true)} title="⌘K">
            ⌘K
          </button>
          <button
            className="btn btn-ghost"
            onClick={clearAll}
            disabled={nodes.length === 0}
            title="Clear canvas"
          >
            🗑 Clear
          </button>
          <SubmitButton />
        </div>
      </header>

      {/* Body */}
      <div className="app-body">
        <PipelineToolbar />
        <PipelineUI />
      </div>

      {/* Bottom bar */}
      <div className="bottom-bar">
        <div className="bottom-bar-left">
          <div className="bottom-hint"><kbd>Drag</kbd> to add nodes</div>
          <div className="bottom-hint"><kbd>Del</kbd> delete selected</div>
          <div className="bottom-hint"><kbd>⌘K</kbd> command palette</div>
          <div className="bottom-hint"><kbd>Right-click</kbd> node menu</div>
        </div>
        <div className="bottom-bar-right">
          <span style={{ color: 'var(--text-3)', fontSize: 11 }}>VectorShift Pipeline Builder</span>
        </div>
      </div>

      {/* Command Palette */}
      {cmdOpen && <CommandPalette onClose={() => setCmdOpen(false)} addNode={addNode} getNodeID={getNodeID} />}
    </div>
  );
}