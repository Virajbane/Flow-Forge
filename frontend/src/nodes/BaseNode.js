// nodes/BaseNode.js
import { Handle, Position, useReactFlow } from 'reactflow';

export const BaseNode = ({
  id,
  title,
  icon,
  accentColor = '#6366F1',
  inputHandles = [],
  outputHandles = [],
  children,
  minWidth = 220,
  style = {},
}) => {
  const { deleteElements } = useReactFlow();

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteElements({ nodes: [{ id }] });
  };

  const totalIn = inputHandles.length;
  const totalOut = outputHandles.length;

  return (
    <div
      className="vs-node"
      style={{ minWidth, ...style }}
    >
      {/* Header */}
      <div
        className="vs-node-header"
        style={{ background: `linear-gradient(135deg, ${accentColor}22, ${accentColor}0a)` }}
      >
        <div
          className="vs-node-icon"
          style={{ background: `${accentColor}22`, border: `1px solid ${accentColor}44` }}
        >
          {icon}
        </div>
        <span className="vs-node-title" style={{ color: accentColor }}>{title}</span>
        <button className="vs-node-delete" onClick={handleDelete} title="Delete node">✕</button>
      </div>

      {/* Body */}
      <div className="vs-node-body">{children}</div>

      {/* Input handles */}
      {inputHandles.map((h, i) => {
        const pct = totalIn === 1 ? 50 : ((i + 1) / (totalIn + 1)) * 100;
        return (
          <div key={h.id} style={{ position: 'absolute', top: `${pct}%`, left: 0, transform: 'translateY(-50%)', pointerEvents: 'none' }}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${h.id}`}
              style={{ background: accentColor, pointerEvents: 'all' }}
            />
            {h.label && (
              <span className="handle-label handle-label-left" style={{ top: 0 }}>{h.label}</span>
            )}
          </div>
        );
      })}

      {/* Output handles */}
      {outputHandles.map((h, i) => {
        const pct = totalOut === 1 ? 50 : ((i + 1) / (totalOut + 1)) * 100;
        return (
          <div key={h.id} style={{ position: 'absolute', top: `${pct}%`, right: 0, transform: 'translateY(-50%)', pointerEvents: 'none' }}>
            <Handle
              type="source"
              position={Position.Right}
              id={`${id}-${h.id}`}
              style={{ background: accentColor, pointerEvents: 'all' }}
            />
            {h.label && (
              <span className="handle-label handle-label-right" style={{ top: 0 }}>{h.label}</span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const NodeField = ({ label, children }) => (
  <div className="vs-field">
    {label && <label className="vs-label">{label}</label>}
    {children}
  </div>
);

export const NodeInput = (props) => <input className="vs-input" {...props} />;

export const NodeSelect = ({ value, onChange, options }) => (
  <select className="vs-select" value={value} onChange={onChange}>
    {options.map((o) => (
      <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
    ))}
  </select>
);

export const NodeTextarea = (props) => <textarea className="vs-textarea" {...props} />;