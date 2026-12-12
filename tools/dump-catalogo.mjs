const m = await import(process.argv[2]);
const D=m.INITIAL_DATA;
const lbl=Object.fromEntries(D.nodes.map(n=>[n.id,n.label.replace(/ \(\d{4}.*\)$/,'')]));
if(process.argv[3]==='nodes') for(const n of D.nodes) console.log(n.id+'|'+n.label+'|'+n.branch);
if(process.argv[3]==='edges') for(const e of [...D.edges,...m.CATALOG_PATCHES.extraEdges]) console.log(`${e.id}|${e.from}>${e.to}|${e.label}${e.dashes?'|d':''}`);
if(process.argv[3]==='chars') for(const c of D.characters) console.log(`${c.id}|${c.name}|${c.universe}|${c.branch}|${(c.works||[]).join(',')}`);
