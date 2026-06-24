import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [type, setType] = useState(data.inputType || 'Text');
  return (
    <BaseNode id={id} title="Input" icon="⬇" accentColor="#6366F1"
      outputHandles={[{ id: 'value', label: 'value' }]}>
      <NodeField label="Name"><NodeInput value={name} onChange={e => setName(e.target.value)} /></NodeField>
      <NodeField label="Type">
        <NodeSelect value={type} onChange={e => setType(e.target.value)}
          options={[{value:'Text',label:'Text'},{value:'File',label:'File'}]} />
      </NodeField>
    </BaseNode>
  );
};