// Marvel Nexus — mappa a grafo (vis-network), creata solo quando si apre la sezione Mappa.
// Di base mostra solo copertine/titoli e linee; toccando un'opera si evidenziano lei, le opere collegate
// e le scritte dei suoi collegamenti.
import { branchStyle, isHttpUrl, matchesBranchFilter, normalize, titleOf } from "./data.js";

let network = null;
let visNodes = null;
let visEdges = null;
let settleTimer = null;
let laidOut = false;
let selected = null;
let onSelectCb = () => {};
let insetBottom = () => 0;   // spazio occupato in basso dalla scheda dell'opera (px)
const canHover = () => window.matchMedia?.("(hover: hover)").matches;
let rawEdges = new Map();   // id -> { from, to, label, dashes }
let rawNodes = new Map();   // id -> nodo vis "a riposo"

const EDGE_IDLE = { color: "rgba(161,161,170,0.22)", highlight: "rgba(161,161,170,0.22)", hover: "rgba(161,161,170,0.22)" };
const EDGE_ON = { color: "#E62429", highlight: "#E62429", hover: "#E62429" };
const EDGE_OFF = { color: "rgba(161,161,170,0.06)", highlight: "rgba(161,161,170,0.06)", hover: "rgba(161,161,170,0.06)" };
const FONT = "Inter, system-ui, sans-serif";

const short = (t, n = 24) => (t.length > n ? t.slice(0, n - 1).trimEnd() + "…" : t);

export function initGraph(container, onSelect, opts = {}) {
  onSelectCb = onSelect || (() => {});
  if (opts.insetBottom) insetBottom = opts.insetBottom;
  if (network) return network;
  visNodes = new vis.DataSet();
  visEdges = new vis.DataSet();
  network = new vis.Network(container, { nodes: visNodes, edges: visEdges }, {
    nodes: {
      shape: "box", margin: { top: 7, bottom: 7, left: 10, right: 10 }, borderWidth: 1.5,
      font: { color: "#E4E4E7", size: 12, face: FONT },
      shapeProperties: { borderRadius: 8, useBorderWithImage: true },
      scaling: { label: { enabled: false, drawThreshold: 3 } },
      chosen: false
    },
    edges: {
      width: 1, selectionWidth: 0, color: EDGE_IDLE,
      font: { color: "#E4E4E7", size: 11, strokeWidth: 4, strokeColor: "#0B0B0F", face: FONT, background: "rgba(11,11,15,0.85)" },
      arrows: { to: { enabled: false } },
      smooth: { enabled: true, type: "continuous", roundness: 0.35 },
      chosen: false
    },
    physics: {
      enabled: true,
      solver: "forceAtlas2Based",
      forceAtlas2Based: { gravitationalConstant: -95, centralGravity: 0.012, springLength: 150, springConstant: 0.06, damping: 0.55, avoidOverlap: 1 },
      stabilization: { enabled: true, iterations: 260, updateInterval: 40, fit: true },
      minVelocity: 1.2
    },
    interaction: { hover: false, dragNodes: true, dragView: true, zoomView: true, selectConnectedEdges: false, tooltipDelay: 400 }
  });
  network.on("stabilizationIterationsDone", () => network.setOptions({ physics: { enabled: false } }));
  network.on("click", (p) => select(p.nodes.length ? p.nodes[0] : null, { zoom: true }));
  network.on("doubleClick", (p) => { if (p.nodes.length) onSelectCb(p.nodes[0], { open: true }); });
  window.network = network;
  return network;
}

/** Evidenzia un'opera e i suoi collegamenti (null = nessuna selezione). */
export function select(id, { notify = true, zoom = false } = {}) {
  if (!network) return;
  if (id && !visNodes.get(id)) id = null;
  selected = id;
  const near = new Set(id ? [id] : []);
  const edgeUpdates = [];
  for (const [eid, e] of rawEdges) {
    const touches = id && (e.from === id || e.to === id);
    if (touches) { near.add(e.from); near.add(e.to); }
    edgeUpdates.push({
      id: eid,
      label: touches ? e.label || " " : "",
      color: !id ? EDGE_IDLE : touches ? EDGE_ON : EDGE_OFF,
      width: touches ? 2 : 1,
      font: { size: touches ? 11 : 0 }
    });
  }
  visEdges.update(edgeUpdates);
  visNodes.update([...rawNodes.values()].map((n) => ({
    id: n.id,
    opacity: !id || near.has(n.id) ? 1 : 0.18,
    borderWidth: n.id === id ? 3 : n.borderWidth,
    color: n.id === id ? { ...n.color, border: "#FFFFFF" } : n.color,
    font: { ...n.font, color: !id || near.has(n.id) ? "#E4E4E7" : "rgba(228,228,231,0.25)" }
  })));
  if (id) network.selectNodes([id], false); else network.unselectAll();
  if (notify) onSelectCb(id, { open: false });
  // Avvicina la vista all'opera e ai suoi collegamenti (nella parte non coperta dalla scheda), così le scritte si leggono.
  if (id && zoom) zoomTo([...near]);
}

function zoomTo(ids) {
  const prev = { position: network.getViewPosition(), scale: network.getScale() };
  network.fit({ nodes: ids, maxZoomLevel: 1.15, minZoomLevel: 0.3, animation: false });
  const h = network.body.container.clientHeight || 1;
  const inset = Math.min(insetBottom() || 0, h * 0.6);
  let scale = network.getScale();
  const pos = network.getViewPosition();
  if (inset) scale = scale * Math.max(0.4, (h - inset - 24) / h);
  scale = Math.max(scale, 0.62);   // sotto questo zoom le scritte non si leggono: meglio scorrere un po'
  const target = { x: pos.x, y: pos.y + (inset / 2) / scale };
  network.moveTo({ ...prev, animation: false });
  network.moveTo({ position: target, scale, animation: { duration: 350, easingFunction: "easeInOutQuad" } });
}

export function relayout(fit = true, iterations = 120) {
  if (!network) return;
  clearTimeout(settleTimer);
  network.setOptions({ physics: { enabled: true } });
  network.stabilize(iterations);
  settleTimer = setTimeout(() => {
    network.setOptions({ physics: { enabled: false } });
    if (fit) network.fit({ animation: { duration: 220 } });
  }, 600);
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

  rawNodes = new Map(nodes.map((n) => {
    const s = branchStyle(n.branch);
    const poster = isHttpUrl(n.poster);
    const seen = Boolean(state.watched?.[n.id]);
    const label = `${seen ? "✓ " : ""}${short(titleOf(n))}`;
    const base = poster
      ? { shape: "image", image: n.poster.trim(), size: 30, borderWidth: 2, label,
          font: { color: "#E4E4E7", size: 13, face: FONT, vadjust: 2, strokeWidth: 3, strokeColor: "#0B0B0F" },
          color: { border: s.color, background: "#16161D" } }
      : { shape: "box", borderWidth: 1.5, label,
          font: { color: "#E4E4E7", size: 12, face: FONT },
          color: { background: "#16161D", border: s.color } };
    return [n.id, { id: n.id, title: canHover() ? n.label : undefined, opacity: 1, ...base }];
  }));
  const keepN = new Set(rawNodes.keys());
  const rmN = visNodes.getIds().filter((id) => !keepN.has(id));
  if (rmN.length) visNodes.remove(rmN);
  if (rawNodes.size) visNodes.update([...rawNodes.values()]);

  rawEdges = new Map(edges.map((e) => [e.id, { from: e.from, to: e.to, label: e.label || "", dashes: Boolean(e.dashes) }]));
  const nextEdges = edges.map((e) => ({ id: e.id, from: e.from, to: e.to, dashes: Boolean(e.dashes), label: "", color: EDGE_IDLE, width: 1, font: { size: 0 } }));
  const keepE = new Set(nextEdges.map((e) => e.id));
  const rmE = visEdges.getIds().filter((id) => !keepE.has(id));
  if (rmE.length) visEdges.remove(rmE);
  if (nextEdges.length) visEdges.update(nextEdges);

  select(selected && keepN.has(selected) ? selected : null, { notify: !(selected && keepN.has(selected)) });

  if (separate || (!laidOut && rawNodes.size)) {
    laidOut = true;
    relayout(true, separate ? 140 : 260);
  }
  return nodes.length;
}

/** Collegamenti di un'opera, per la scheda in basso. */
export function linksOf(id) {
  return [...rawEdges.values()].filter((e) => e.from === id || e.to === id)
    .map((e) => ({ other: e.from === id ? e.to : e.from, label: e.label }));
}

export function focusNode(id) {
  if (!network || !visNodes.get(id)) return;
  select(id, { zoom: true });
}
