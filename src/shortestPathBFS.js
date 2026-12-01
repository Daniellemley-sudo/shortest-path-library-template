import { Queue } from './Queue.js'; 
/**
 * Finds the shortest path in an unweighted graph g from a start node s to a terminal node t using breadth-first search (BFS).
 *
 * The graph g must provide the following interface:
 *   - g.numberOfNodes()       total number of nodes (used as the queue size)
 *   - g.key(n)                a unique string key for a node n
 *   - g.identicalNodes(a, b)  true if nodes n and m represent the same node
 *   - g.neighbors(n)          array of nodes reachable from n in one step

 * 
 * The type of a node is not fixed here: it is defined by the graph type of g, so any node representation is allowed as long as the graph supports it.
 * 
 * @template TNode
 * @param {TNode} s - Start node
 * @param {TNode} t - Terminal node
 * @param {object} g  - Graph object with the methods numberOfNodes(), key(), identicalNodes() and neighbors().
 * @returns {TNode[]} An array of nodes forming the shortest path from s to t,
 *   Returns an empty array if no path from s to t exists.
*/
export function shortestPathBFS(s, t, g){
    const visitedSet = new Set();
    const prevMap = new Map();
    const q = new Queue(g.numberOfNodes());

    visitedSet.add(g.key(s));
    q.enqueue(s);

    while (!q.isEmpty()) {
        const n = q.dequeue();

        if (g.identicalNodes(n, t)) {
            const path = [];
            let current = n;

            while (current !== undefined) {
                path.push(current);
                current = prevMap.get(g.key(current));
            }

            return path.reverse();
        }

        for (const m of g.neighbors(n)) {
            const key = g.key(m);

            if (!visitedSet.has(key)) {
                visitedSet.add(key);
                prevMap.set(key, n);
                q.enqueue(m);
            }
        }
    }

    return [];
}