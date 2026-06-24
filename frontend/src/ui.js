// ui.js — Canvas with empty state, context menu, keyboard delete
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap, useReactFlow, ReactFlowProvider } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { ApiNode, PromptTemplateNode, FilterNode, NoteNode, TransformNode } from './nodes/customNodes';
import 'reactflow/dist/style.css';

const NODE_TYPES = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  api: ApiNode,
  promptTemplate: PromptTemplateNode,
  filter: FilterNode,
  note: NoteNode,
  transform: TransformNode,
};

const GRID = 20;

const selector = s => ({
  nodes: s.nodes, edges: s.edges,
  getNodeID: s.getNodeID, addNode: s.addNode,
  onNodesChange: s.onNodesChange,
  onEdgesChange: s.onEdgesChange,
  onConnect: s.onConnect,
  deleteNode: s.deleteNode,
});

function CanvasInner() {
  const wrapperRef = useRef(null);
  const [rfInstance, setRfInstance] = useState(null);
  const [ctxMenu, setCtxMenu] = useState(null); // {x,y,nodeId}
  const { nodes, edges, getNodeID, addNode, onNodesChange, onEdgesChange, onConnect, deleteNode } = useStore(selector, shallow);
  const { deleteElements } = useReactFlow();

  // Drop handler
  const onDrop = useCallback((e) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData('application/reactflow');
    if (!raw) return;
    const { nodeType } = JSON.parse(raw);
    if (!nodeType || !rfInstance) return;
    const bounds = wrapperRef.current.getBoundingClientRect();
    const position = rfInstance.project({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
    const id = getNodeID(nodeType);
    addNode({ id, type: nodeType, position, data: { id, nodeType } });
  }, [rfInstance, getNodeID, addNode]);

  const onDragOver = useCallback((e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }, []);

  // Right-click context menu on nodes
  const onNodeContextMenu = useCallback((e, node) => {
    e.preventDefault();
    setCtxMenu({ x: e.clientX, y: e.clientY, nodeId: node.id });
  }, []);

  // Close context menu on canvas click
  const onPaneClick = useCallback(() => setCtxMenu(null), []);

  // Keyboard delete
  const onKeyDown = useCallback((e) => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      const selected = nodes.filter(n => n.selected);
      if (selected.length > 0) deleteElements({ nodes: selected });
    }
  }, [nodes, deleteElements]);

  const isEmpty = nodes.length === 0;

  return (
    <div
      ref={wrapperRef}
      className="canvas-wrapper"
      onKeyDown={onKeyDown}
      tabIndex={0}
      style={{ outline: 'none' }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setRfInstance}
        onPaneClick={onPaneClick}
        onNodeContextMenu={onNodeContextMenu}
        nodeTypes={NODE_TYPES}
        proOptions={{ hideAttribution: true }}
        snapGrid={[GRID, GRID]}
        snapToGrid
        connectionLineType="smoothstep"
        connectionLineStyle={{ stroke: '#FFFFFF', strokeWidth: 2 }}
        defaultEdgeOptions={{ type: 'smoothstep', animated: true }}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        deleteKeyCode={null}
      >
        <Background variant="dots" color="var(--canvas-dot)" gap={GRID} size={1} />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={() => '#A1A1AA'}
          maskColor="rgba(5,5,5,0.8)"
          style={{ background: 'var(--surface)', borderRadius: 8 }}
        />
      </ReactFlow>

      {/* Empty state */}
      {isEmpty && (
        <div className="empty-state">
          <div className="empty-state-icon">⚡</div>
          <div className="empty-state-title">Build your pipeline</div>
          <div className="empty-state-sub">Drag nodes from the panel on the left onto the canvas to get started</div>
          <div className="empty-state-hint">
            <span>Try dragging</span>
            <span style={{ background:'var(--surface-2)', border:'1px solid var(--border-strong)', padding:'2px 8px', borderRadius:6, fontSize:11, fontWeight:600, color:'var(--text)' }}>⬇ Input</span>
            <span>or</span>
            <span style={{ background:'var(--surface-2)', border:'1px solid var(--border-strong)', padding:'2px 8px', borderRadius:6, fontSize:11, fontWeight:600, color:'var(--text)' }}>🧠 LLM</span>
          </div>
        </div>
      )}

      {/* Context Menu */}
      {ctxMenu && (
        <div
          className="context-menu"
          style={{ top: ctxMenu.y, left: ctxMenu.x }}
          onMouseLeave={() => setCtxMenu(null)}
        >
          <div className="context-item" onClick={() => {
            // Duplicate node
            const node = nodes.find(n => n.id === ctxMenu.nodeId);
            if (node) {
              const id = getNodeID(node.type);
              addNode({ ...node, id, position: { x: node.position.x + 40, y: node.position.y + 40 }, selected: false });
            }
            setCtxMenu(null);
          }}>
            <span>⧉</span> Duplicate
          </div>
          <div className="context-sep" />
          <div className="context-item danger" onClick={() => {
            deleteElements({ nodes: [{ id: ctxMenu.nodeId }] });
            setCtxMenu(null);
          }}>
            <span>🗑</span> Delete node
          </div>
        </div>
      )}
    </div>
  );
}

export const PipelineUI = () => (
  <ReactFlowProvider>
    <CanvasInner />
  </ReactFlowProvider>
);