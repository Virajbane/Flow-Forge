// Five additional nodes demonstrating the BaseNode abstraction
import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect, NodeTextarea } from './BaseNode';

// 1. API Call
export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');
  return (
    <BaseNode id={id} title="API Call" icon="🌐" accentColor="#0EA5E9"
      inputHandles={[{ id: 'body', label: 'body' }]}
      outputHandles={[{ id: 'response', label: 'response' }, { id: 'status', label: 'status' }]}>
      <NodeField label="Method">
        <NodeSelect value={method} onChange={e => setMethod(e.target.value)}
          options={['GET','POST','PUT','DELETE'].map(m => ({ value: m, label: m }))} />
      </NodeField>
      <NodeField label="URL">
        <NodeInput value={url} onChange={e => setUrl(e.target.value)} placeholder="https://api.example.com" />
      </NodeField>
    </BaseNode>
  );
};

// 2. Prompt Template
export const PromptTemplateNode = ({ id, data }) => {
  const [tmpl, setTmpl] = useState(data?.template || 'You are a helpful assistant.\n\nContext: {{context}}');
  return (
    <BaseNode id={id} title="Prompt Template" icon="📋" accentColor="#D946EF"
      inputHandles={[{ id: 'context', label: 'context' }]}
      outputHandles={[{ id: 'prompt', label: 'prompt' }]} minWidth={260}>
      <NodeField label="Template">
        <NodeTextarea value={tmpl} onChange={e => setTmpl(e.target.value)}
          rows={4} placeholder="Write your prompt…" />
      </NodeField>
    </BaseNode>
  );
};

// 3. Filter / Condition
export const FilterNode = ({ id, data }) => {
  const [field, setField] = useState(data?.field || '');
  const [cond, setCond] = useState(data?.condition || '');
  return (
    <BaseNode id={id} title="Filter" icon="🔍" accentColor="#F97316"
      inputHandles={[{ id: 'data', label: 'data' }]}
      outputHandles={[{ id: 'pass', label: 'pass ✓' }, { id: 'fail', label: 'fail ✗' }]}>
      <NodeField label="Field"><NodeInput value={field} onChange={e => setField(e.target.value)} placeholder="e.g. score" /></NodeField>
      <NodeField label="Condition"><NodeInput value={cond} onChange={e => setCond(e.target.value)} placeholder="e.g. > 0.8" /></NodeField>
    </BaseNode>
  );
};

// 4. Note (no handles)
export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || 'Add a note…');
  return (
    <BaseNode id={id} title="Note" icon="🗒️" accentColor="#78716C" minWidth={200} style={{ opacity: 0.88 }}>
      <NodeTextarea value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder="Add a note…" />
    </BaseNode>
  );
};

// 5. Transform
export const TransformNode = ({ id, data }) => {
  const [op, setOp] = useState(data?.op || 'JSON Parse');
  return (
    <BaseNode id={id} title="Transform" icon="⚙️" accentColor="#14B8A6"
      inputHandles={[{ id: 'input', label: 'input' }]}
      outputHandles={[{ id: 'output', label: 'output' }]}>
      <NodeField label="Operation">
        <NodeSelect value={op} onChange={e => setOp(e.target.value)}
          options={['JSON Parse','JSON Stringify','Base64 Encode','Base64 Decode','Uppercase','Lowercase','Trim']
            .map(o => ({ value: o, label: o }))} />
      </NodeField>
    </BaseNode>
  );
};