// Marvel Nexus — mappa a grafo (vis-network), creata solo quando si apre la sezione Mappa.
import { branchStyle, isPhase, isHttpUrl, matchesBranchFilter, normalize } from "./data.js";

let network = null;
let visNodes = null;
let visEdges = null;
let settleTimer = null;
let laidOut = false;

export function initGraph(container, onSelect) {
  if (network) return network;
  visNodes = new vis.DataSet();
  visEdges = new vis.DataSet();
  network = new vis.Network(container, { nodes: visNodes, edges: visEdges }, {
    nodes: {
      shape: "box", margin: 10, borderWidth: 1,
      font: { color: "#F4F4F5", size: 13, face: "Inter, system-ui, sans-serif" },
      shapeProperties: { borderRadius: 8 }
    },
    edges: {
      color: { color: "#3F3F49", highlight: "#F4F4F5" },
      font: { color: "#A1A1AA", size: 10, strokeWidth: 3, strokeColor: "#0B0B0F", face: "Inter, system-ui, sans-serif" },
      arrows: { to: { enabled: true, scaleFactor: 0.5 } },
      smooth: false
    },
    physics: {
      enabled: true,
      barnesHut: { gravitationalConstant: -14500, centralGravity: 0.12, springLength: 240, springConstant: 0.04, damping: 0.38, avoidOverlap: 0.92 },
      stabilization: { enabled: true, iterations: 150, updateInterval: 25, fit: true }
    },
    interaction: { hover: false, dragNodes: true, dragView: true, zoomView: true }
  });
  network.on("stabilizationIterationsDone", () => network.setOptions({ physics: { enabled: false } }));
  network.on("click", (p) => { if (p.nodes.length) onSelect(p.nodes[0]); });
  window.network = network;
  return network;
}

export function relayout(fit = true, iterations = 85) {
  if (!network) return;
  clearTimeout(settleTimer);
  network.setOptions({ physics: { enabled: true } });
  network.stabilize(iterations);
  settleTimer = setTimeout(() => {
    network.setOptions({ physics: { enabled: false } });
    if (fit) network.fit({ animation: { duration: 220 } });
  }, 450);
}

let lastCharId = null;
export function updateGraph(state, { filter = "all", search = "", charId = null } = {}, separate = false) {
  if (!network) return 0;
  // Cambiando personaggio (o tornando alla mappa completa) la disposizione va ricalcolata.
  if (charId !== lastCharId) { separate = true; lastCharId = charId; }
  const charWorks = charId ? new Set((state.characters.find((c) => c.id === charId)?.works) || []) : null;
  const q = normalize(search.trim());
  const worksOfChars = new Set();
  if (q) {
    for (const c of state.characters) {
      if ([c.name, c.alias, c.realName].some((v) => normalize(v).includes(q))) (c.works || []).forEach((w) => worksOfChars.add(w));
    }
  }
  const nodes = state.nodes.filter((n) => (!charWorks || charWorks.has(n.id)) && matchesBranchFilter(n.branch, filter) &&
    (!q || normalize(n.label).includes(q) || normalize(n.notes).includes(q) || worksOfChars.has(n.id)));
  const ids = new Set(nodes.map((n) => n.id));
  const edges = state.edges.filter((e) => ids.has(e.from) && ids.has(e.to));

  const nextNodes = nodes.map((n) => {
    const s = branchStyle(n.branch);
    const poster = isHttpUrl(n.poster);
    const seen = Boolean(state.watched?.[n.id]);
    return {
      id: n.id,
      label: `${seen ? "✓ " : ""}${n.label}${isPhase(n.branch) ? `\n${s.label}` : ""}`,
      shape: poster ? "image" : "box",
      image: poster ? n.poster.trim() : undefined,
      color: { background: "#16161D", border: s.color, highlight: { background: "#22222B", border: "#FFFFFF" } },
      borderWidth: 2
    };
  });
  const keepN = new Set(nextNodes.map((n) => n.id));
  const rmN = visNodes.getIds().filter((id) => !keepN.has(id));
  if (rmN.length) visNodes.remove(rmN);
  if (nextNodes.length) visNodes.update(nextNodes);

  const nextEdges = edges.map((e) => ({ id: e.id, from: e.from, to: e.to, label: e.label || "", dashes: Boolean(e.dashes) }));
  const keepE = new Set(nextEdges.map((e) => e.id));
  const rmE = visEdges.getIds().filter((id) => !keepE.has(id));
  if (rmE.length) visEdges.remove(rmE);
  if (nextEdges.length) visEdges.update(nextEdges);

  if (separate || (!laidOut && nextNodes.length)) {
    laidOut = true;
    relayout(true, separate ? 85 : 200);
  }
  return nodes.length;
}

export function focusNode(id) {
  if (!network || !visNodes.get(id)) return;
  network.selectNodes([id]);
  network.focus(id, { scale: 1.1, animation: { duration: 300 } });
}
