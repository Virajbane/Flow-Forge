// toolbar.js — Left sidebar node palette
import { useState } from 'react';

const NODE_DEFS = [
  { type: 'customInput',    label: 'Input',            icon: '⬇',  color: '#6366F1', desc: 'Pipeline entry point' },
  { type: 'customOutput',   label: 'Output',           icon: '⬆',  color: '#10B981', desc: 'Pipeline result' },
  { type: 'llm',            label: 'LLM',              icon: '🧠', color: '#F59E0B', desc: 'Language model call' },
  { type: 'text',           label: 'Text',             icon: '📝', color: '#8B5CF6', desc: 'Static text with vars' },
  { type: 'api',            label: 'API Call',         icon: '🌐', color: '#0EA5E9', desc: 'HTTP request' },
  { type: 'promptTemplate', label: 'Prompt Template',  icon: '📋', color: '#D946EF', desc: 'Reusable prompt' },
  { type: 'filter',         label: 'Filter',           icon: '🔍', color: '#F97316', desc: 'Conditional routing' },
  { type: 'note',           label: 'Note',             icon: '🗒️', color: '#78716C', desc: 'Canvas annotation' },
  { type: 'transform',      label: 'Transform',        icon: '⚙️', color: '#14B8A6', desc: 'Data transformation' },
];

export const PipelineToolbar = () => {
  const [search, setSearch] = useState('');
  const filtered = NODE_DEFS.filter(n =>
    n.label.toLowerCase().includes(search.toLowerCase()) ||
    n.desc.toLowerCase().includes(search.toLowerCase())
  );

  const onDragStart = (e, type) => {
    e.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">Node Palette</div>
        <div className="sidebar-search">
          <span className="sidebar-search-icon">🔍</span>
          <input
            placeholder="Search nodes…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="sidebar-section">
        {filtered.length === 0 && (
          <div style={{ padding: '20px 8px', textAlign: 'center', color: 'var(--text-3)', fontSize: 12 }}>
            No nodes match "{search}"
          </div>
        )}
        {filtered.map(n => (
          <div
            key={n.type}
            className="node-chip"
            draggable
            onDragStart={e => onDragStart(e, n.type)}
            title={n.desc}
          >
            <div className="node-chip-icon" style={{ background: `${n.color}18`, border: `1px solid ${n.color}33` }}>
              {n.icon}
            </div>
            <div className="node-chip-info">
              <div className="node-chip-name">{n.label}</div>
              <div className="node-chip-desc">{n.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="kbd-hint">⌘K<span style={{marginLeft:4}}>command palette</span></div>
        <div className="kbd-hint" style={{marginTop:4}}><kbd>Del</kbd><span style={{marginLeft:4}}>delete selected</span></div>
      </div>
    </aside>
  );
};