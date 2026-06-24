import { useState } from 'react';
import { BaseNode, NodeField, NodeInput, NodeSelect } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [type, setType] = useState(data.outputType || 'Text');
  return (
    <BaseNode id={id} title="Output" icon="⬆" accentColor="#10B981"
      inputHandles={[{ id: 'value', label: 'value' }]}>
      <NodeField label="Name"><NodeInput value={name} onChange={e => setName(e.target.value)} /></NodeField>
      <NodeField label="Type">
        <NodeSelect value={type} onChange={e => setType(e.target.value)}
          options={[{value:'Text',label:'Text'},{value:'Image',label:'Image'}]} />
      </NodeField>
    </BaseNode>
  );
};