export const SCHEMATIC_VIEWBOX = {
  width: 560,
  height: 500
};

export const PROJECT_NODES_LAYOUT = [
  {
    projectId: "copa",
    x: 152,
    y: 126,
    z: 0.95,
    rx: 3.0,
    ry: 2.5,
    ph: 0.2,
    variant: "octagon",
    tagOffset: { dx: 0, dy: -31 }
  },
  {
    projectId: "casos-de-codigo",
    x: 392,
    y: 112,
    z: 0.85,
    rx: 3.4,
    ry: 2.8,
    ph: 1.5,
    variant: "diamond",
    tagOffset: { dx: 0, dy: -31 }
  },
  {
    projectId: "find-the-bug",
    x: 418,
    y: 318,
    z: 0.9,
    rx: 3.0,
    ry: 3.2,
    ph: 2.9,
    variant: "hexagon",
    tagOffset: { dx: 0, dy: 38 }
  },
  {
    projectId: "margem",
    x: 174,
    y: 374,
    z: 1.0,
    rx: 3.2,
    ry: 2.6,
    ph: 4.3,
    variant: "caliper",
    tagOffset: { dx: 0, dy: 38 }
  }
];

export const EXCLUSIVE_DOMAIN_BRANCH_VECTORS = {
  hci: {
    dx: -82,
    dy: -108,
    z: 0.72,
    rx: 2.4,
    ry: 2.2,
    ph: 5.1
  }
};

export const STRUCTURAL_VERTICES = [
  { x: 274, y: 66, z: 0.32, rx: 4.0, ry: 3.0, ph: 0.5, tier: "minor" },
  { x: 472, y: 204, z: 0.34, rx: 3.8, ry: 4.4, ph: 1.8, tier: "minor" },
  { x: 312, y: 442, z: 0.3, rx: 4.2, ry: 3.0, ph: 3.1, tier: "minor" },
  { x: 76, y: 196, z: 0.32, rx: 3.4, ry: 4.2, ph: 4.6, tier: "minor" },
  { x: 282, y: 226, z: 0.58, rx: 4.8, ry: 4.4, ph: 2.3, tier: "mid" },
  { x: 232, y: 278, z: 0.52, rx: 4.2, ry: 4.0, ph: 3.9, tier: "mid" }
];

export const STRUCTURAL_FACETS = [
  {
    points: [
      { type: "project", id: "copa" },
      { type: "struct", index: 0 },
      { type: "project", id: "casos-de-codigo" },
      { type: "struct", index: 4 }
    ],
    cls: "sc-facet",
    baseOp: 0.44,
    speed: 0.75,
    ph: 0.4,
    trim: false
  },
  {
    points: [
      { type: "struct", index: 4 },
      { type: "project", id: "casos-de-codigo" },
      { type: "struct", index: 1 },
      { type: "project", id: "find-the-bug" }
    ],
    cls: "sc-facet-neutral",
    baseOp: 0.36,
    speed: 0.65,
    ph: 2.0,
    trim: false
  },
  {
    points: [
      { type: "struct", index: 5 },
      { type: "project", id: "find-the-bug" },
      { type: "struct", index: 2 },
      { type: "project", id: "margem" }
    ],
    cls: "sc-facet",
    baseOp: 0.4,
    speed: 0.8,
    ph: 3.6,
    trim: false
  },
  {
    points: [
      { type: "struct", index: 3 },
      { type: "project", id: "copa" },
      { type: "struct", index: 5 },
      { type: "project", id: "margem" }
    ],
    cls: "sc-facet-neutral",
    baseOp: 0.3,
    speed: 0.6,
    ph: 4.9,
    trim: true
  }
];

export const STRUCTURAL_EDGES = [
  { a: { type: "project", id: "copa" }, b: { type: "struct", index: 0 }, cls: "sc-edge sc-edge-hull", trim: false },
  { a: { type: "struct", index: 0 }, b: { type: "project", id: "casos-de-codigo" }, cls: "sc-edge sc-edge-hull", trim: false },
  { a: { type: "project", id: "casos-de-codigo" }, b: { type: "struct", index: 1 }, cls: "sc-edge sc-edge-hull", trim: false },
  { a: { type: "struct", index: 1 }, b: { type: "project", id: "find-the-bug" }, cls: "sc-edge sc-edge-hull", trim: false },
  { a: { type: "project", id: "find-the-bug" }, b: { type: "struct", index: 2 }, cls: "sc-edge sc-edge-hull", trim: false },
  { a: { type: "struct", index: 2 }, b: { type: "project", id: "margem" }, cls: "sc-edge sc-edge-hull", trim: false },
  { a: { type: "project", id: "margem" }, b: { type: "struct", index: 3 }, cls: "sc-edge sc-edge-hull", trim: true },
  { a: { type: "struct", index: 3 }, b: { type: "project", id: "copa" }, cls: "sc-edge sc-edge-hull", trim: true },

  { a: { type: "project", id: "copa" }, b: { type: "struct", index: 4 }, cls: "sc-edge sc-edge-rib", trim: false },
  { a: { type: "project", id: "casos-de-codigo" }, b: { type: "struct", index: 4 }, cls: "sc-edge sc-edge-rib", trim: false },
  { a: { type: "project", id: "find-the-bug" }, b: { type: "struct", index: 4 }, cls: "sc-edge sc-edge-rib", trim: false },
  { a: { type: "struct", index: 4 }, b: { type: "struct", index: 5 }, cls: "sc-edge sc-edge-rib", trim: false },
  { a: { type: "struct", index: 5 }, b: { type: "project", id: "margem" }, cls: "sc-edge sc-edge-rib", trim: false },
  { a: { type: "struct", index: 5 }, b: { type: "project", id: "copa" }, cls: "sc-edge sc-edge-rib", trim: true }
];

export const CALIBRATION_GUIDES = [
  { x1: 48, y1: 120, x2: 512, y2: 120 },
  { x1: 48, y1: 374, x2: 512, y2: 374 },
  { x1: 274, y1: 34, x2: 274, y2: 472 },
  { x1: 92, y1: 66, x2: 468, y2: 438 }
];

export const CALIBRATION_TICKS = [
  [48, 120],
  [512, 120],
  [48, 374],
  [512, 374],
  [274, 34],
  [274, 472]
];

export function deriveDomainGraph(projects, domains) {
  const domainMap = new Map(domains.map((d) => [d.id, d]));
  const domainUsers = new Map();

  projects.forEach((project) => {
    project.domains.forEach((domainId) => {
      if (!domainUsers.has(domainId)) {
        domainUsers.set(domainId, []);
      }
      domainUsers.get(domainId).push(project.id);
    });
  });

  const sharedLinks = [];
  for (let i = 0; i < projects.length; i += 1) {
    for (let j = i + 1; j < projects.length; j += 1) {
      const pA = projects[i];
      const pB = projects[j];
      const sharedDomainIds = pA.domains.filter((d) => pB.domains.includes(d));
      if (sharedDomainIds.length > 0) {
        sharedLinks.push({
          id: `${pA.id}--${pB.id}`,
          sourceId: pA.id,
          targetId: pB.id,
          domainIds: sharedDomainIds,
          domains: sharedDomainIds.map((id) => domainMap.get(id)).filter(Boolean)
        });
      }
    }
  }

  const exclusiveBranches = [];
  domainUsers.forEach((projectIds, domainId) => {
    if (projectIds.length === 1 && EXCLUSIVE_DOMAIN_BRANCH_VECTORS[domainId]) {
      exclusiveBranches.push({
        id: `${projectIds[0]}--${domainId}`,
        projectId: projectIds[0],
        domainId,
        domain: domainMap.get(domainId) || null,
        vector: EXCLUSIVE_DOMAIN_BRANCH_VECTORS[domainId]
      });
    }
  });

  const signalRoute = ["copa", "casos-de-codigo", "find-the-bug", "margem"].filter((id) =>
    projects.some((p) => p.id === id)
  );

  return {
    sharedLinks,
    exclusiveBranches,
    signalRoute
  };
}
