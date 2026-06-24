// submit.js — Run button + Pipeline Analysis Modal
import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = s => ({ nodes: s.nodes, edges: s.edges });

function validatePipeline(nodes, edges) {
  const issues = [];
  // Disconnected nodes (no edges touching them)
  const connected = new Set(edges.flatMap(e => [e.source, e.target]));
  const disconnected = nodes.filter(n => !connected.has(n.id));
  if (disconnected.length > 0 && nodes.length > 1) {
    disconnected.forEach(n =>
      issues.push({ type: 'warn', msg: `Node "${n.data?.nodeType || n.id}" is not connected to the pipeline` })
    );
  }
  // No nodes at all
  if (nodes.length === 0) issues.push({ type: 'err', msg: 'Pipeline is empty — add some nodes' });
  return issues;
}

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(null);

  const handleRun = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult({ ...data, issues: validatePipeline(nodes, edges) });
      setOpen(true);
    } catch (err) {
      setError(err.message);
      setOpen(true);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className={`btn btn-primary${loading ? ' running' : ''}`}
        onClick={handleRun}
        disabled={loading}
        style={{ minWidth: 130 }}
      >
        {loading ? <><span className="spinner" />Analysing…</> : '▶ Run Pipeline'}
      </button>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">
                  {error ? '⚠️ Connection Error' : '📊 Pipeline Analysis'}
                </div>
                <div className="modal-subtitle">
                  {error ? 'Could not reach the backend' : `${nodes.length} nodes · ${edges.length} edges`}
                </div>
              </div>
              <button className="modal-close" onClick={() => setOpen(false)}>✕</button>
            </div>

            <div className="modal-body">
              {error ? (
                <div className="dag-banner error">
                  <span className="dag-banner-icon">🔌</span>
                  <div>
                    <div className="dag-banner-title">Backend unreachable</div>
                    <div className="dag-banner-desc">Make sure FastAPI is running on port 8000 — <code>uvicorn main:app --reload</code></div>
                  </div>
                </div>
              ) : result && (
                <>
                  <div className="stat-cards">
                    <div className="stat-card">
                      <div className="stat-card-val" style={{ color: '#6366F1' }}>{result.num_nodes}</div>
                      <div className="stat-card-label">Nodes</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-card-val" style={{ color: '#0EA5E9' }}>{result.num_edges}</div>
                      <div className="stat-card-label">Edges</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-card-val" style={{ color: result.is_dag ? '#10B981' : '#EF4444', fontSize: 20 }}>
                        {result.is_dag ? '✓' : '✗'}
                      </div>
                      <div className="stat-card-label">Is DAG</div>
                    </div>
                  </div>

                  <div className={`dag-banner ${result.is_dag ? 'success' : 'error'}`}>
                    <span className="dag-banner-icon">{result.is_dag ? '✅' : '🔄'}</span>
                    <div>
                      <div className="dag-banner-title">
                        {result.is_dag ? 'Valid DAG — ready to execute' : 'Cycle detected — not a DAG'}
                      </div>
                      <div className="dag-banner-desc">
                        {result.is_dag
                          ? 'Your pipeline has no circular dependencies and can be executed in topological order.'
                          : 'The pipeline contains a circular dependency. Remove cycles before running.'}
                      </div>
                    </div>
                  </div>

                  {result.issues?.length > 0 && (
                    <div className="validation-list">
                      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                        Validation
                      </div>
                      {result.issues.map((issue, i) => (
                        <div key={i} className={`validation-item ${issue.type}`}>
                          <span className="validation-icon">
                            {issue.type === 'warn' ? '⚠️' : issue.type === 'err' ? '❌' : '✅'}
                          </span>
                          <span>{issue.msg}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {result.issues?.length === 0 && result.is_dag && (
                    <div className="validation-list">
                      <div className="validation-item ok">
                        <span className="validation-icon">✅</span>
                        <span>All validation checks passed</span>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setOpen(false)}>Close</button>
              {result && !error && (
                <button className="btn btn-primary" onClick={() => setOpen(false)}>
                  {result.is_dag ? '▶ Execute' : 'Fix Issues'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};