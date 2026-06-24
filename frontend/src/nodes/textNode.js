// textNode.js — auto-resize + dynamic {{variable}} handles
import { useState, useEffect, useRef } from 'react';
import { Handle, Position, useReactFlow } from 'reactflow';
import { BaseNode, NodeField } from './BaseNode';

const VAR_RE = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVars(text) {
  const seen = new Set(), vars = [];
  VAR_RE.lastIndex = 0;
  let m;
  while ((m = VAR_RE.exec(text)) !== null) {
    if (!seen.has(m[1])) { seen.add(m[1]); vars.push(m[1]); }
  }
  return vars;
}

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [vars, setVars] = useState(() => extractVars(data?.text || '{{input}}'));
  const taRef = useRef(null);
  const { deleteElements } = useReactFlow();

  useEffect(() => {
    setVars(extractVars(text));
    const el = taRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = Math.max(60, el.scrollHeight) + 'px';
    }
  }, [text]);

  // 40px header + 24px body padding + field label ~20px + textarea height
  const bodyHeight = Math.max(60, taRef.current?.scrollHeight || 60);
  const nodeHeight = 42 + 12 + 20 + bodyHeight + 12 + (vars.length > 0 ? 30 : 0);

  return (
    <div style={{ position: 'relative' }}>
      <BaseNode id={id} title="Text" icon="📝" accentColor="#8B5CF6"
        outputHandles={[{ id: 'output', label: 'output' }]} minWidth={240}>
        <NodeField label="Content">
          <textarea
            ref={taRef}
            className="vs-textarea"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Type text… use {{varName}} to add inputs"
            style={{ minHeight: 60 }}
          />
        </NodeField>
        {vars.length > 0 && (
          <div className="var-tags">
            {vars.map(v => (
              <span key={v} className="var-tag">
                <span style={{opacity:0.6}}>{'{{'}</span>{v}<span style={{opacity:0.6}}>{'}}'}</span>
              </span>
            ))}
          </div>
        )}
      </BaseNode>

      {/* Dynamic variable handles on left */}
      {vars.map((v, i) => {
        const pct = ((i + 1) / (vars.length + 1)) * 100;
        return (
          <div key={v} style={{ position:'absolute', top:`${pct}%`, left:0, transform:'translateY(-50%)', pointerEvents:'none' }}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${v}`}
              style={{ background: '#8B5CF6', pointerEvents: 'all' }}
            />
            <span className="handle-label handle-label-left" style={{ top: 0 }}>{v}</span>
          </div>
        );
      })}
    </div>
  );
};