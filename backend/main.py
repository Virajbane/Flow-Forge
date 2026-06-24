from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI(title="VectorShift Pipeline API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

class Pipeline(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

def is_dag(nodes: list, edges: list) -> bool:
    adj = {n['id']: [] for n in nodes}
    for e in edges:
        src, tgt = e.get('source'), e.get('target')
        if src in adj:
            adj[src].append(tgt)

    WHITE, GRAY, BLACK = 0, 1, 2
    color = {n['id']: WHITE for n in nodes}

    def dfs(u):
        color[u] = GRAY
        for v in adj.get(u, []):
            if color.get(v) == GRAY:
                return False
            if color.get(v) == WHITE and not dfs(v):
                return False
        color[u] = BLACK
        return True

    return all(dfs(n['id']) for n in nodes if color[n['id']] == WHITE)

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    return {
        'num_nodes': len(pipeline.nodes),
        'num_edges': len(pipeline.edges),
        'is_dag': is_dag(pipeline.nodes, pipeline.edges),
    }