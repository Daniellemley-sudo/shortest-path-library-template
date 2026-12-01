import assert from 'node:assert/strict';
import { shortestPathDijkstra } from '../src/shortesPathDijkstra.js';

const edges = {
    S: { T: 10, A: 2 },
    A: { T: 2 },
    T: {}
};

const graph = {
    numberOfEdges: () => 3,
    key: node => node,
    identicalNodes: (a, b) => a === b,
    neighbors: node => Object.keys(edges[node])
};

const weight = (from, to) => edges[from][to];

const path = shortestPathDijkstra('S', 'T', graph, weight);

assert.deepEqual(path, ['S', 'A', 'T']);
console.log('Dijkstra-test bestået');