import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => (
  <BaseNode id={id} title="LLM" icon="🧠" accentColor="#F59E0B"
    inputHandles={[{ id: 'system', label: 'system' }, { id: 'prompt', label: 'prompt' }]}
    outputHandles={[{ id: 'response', label: 'response' }]}>
    <p className="node-desc">Connect a system prompt and user prompt to generate a response via a large language model.</p>
  </BaseNode>
);