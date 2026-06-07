import Link from "next/link";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { projects, type Project } from "@/data/projects";

const officeLocations = [
  {
    name: "Charlotte HQ + Fabrication",
    label: "Charlotte / Indian Trail",
    address: "620 Radiator Road, Building 4, Indian Trail, NC 28079",
    coordinates: [35.060808, -80.6533698] as [number, number],
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=620%20Radiator%20Road%2C%20Building%204%2C%20Indian%20Trail%2C%20NC%2028079",
  },
  {
    name: "Charleston Office",
    label: "Charleston",
    address: "62 Brigade Street, Charleston, SC 29403",
    coordinates: [32.8110625, -79.9462021] as [number, number],
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=62%20Brigade%20Street%2C%20Charleston%2C%20SC%2029403",
  },
  {
    name: "Atlanta Office",
    label: "Atlanta",
    address: "Atlanta, GA",
    coordinates: [33.749, -84.388] as [number, number],
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=1CG%20Atlanta%20Office%2C%20Atlanta%2C%20GA",
  },
];

const cityCoordinates: Record<string, [number, number]> = {
  "Athens, GA": [33.9519, -83.3576],
  "Atlanta, GA": [33.749, -84.388],
  "Augusta, GA": [33.4735, -82.0105],
  "Charleston, SC": [32.7765, -79.9311],
  "Charlotte, NC": [35.2271, -80.8431],
  "Clemson, SC": [34.6834, -82.8374],
  "Concord, NC": [35.4088, -80.5795],
  "Florence, SC": [34.1954, -79.7626],
  "Fort Mill, SC": [35.0074, -80.9451],
  "Goose Creek, SC": [32.981, -80.0326],
  "High Point, NC": [35.9557, -80.0053],
  "Huntersville, NC": [35.4107, -80.8429],
  "Jacksonville, FL": [30.3322, -81.6557],
  "Kiawah Island, SC": [32.6082, -80.0848],
  "Milledgeville, GA": [33.0801, -83.2321],
  "Mooresville, NC": [35.5849, -80.8101],
  "Nashville, TN": [36.1627, -86.7816],
  "North Charleston, SC": [32.8546, -79.9748],
  "Wilmington, NC": [34.2104, -77.8868],
};

type ProjectPin = {
  project: Project;
  coordinates: [number, number];
  point: { x: number; y: number };
};

const mapBounds = {
  north: 36.8,
  south: 30.0,
  west: -87.2,
  east: -77.1,
};

const projectCountsByLocation = projects.reduce<Record<string, number>>(
  (counts, project) => {
    counts[project.location] = (counts[project.location] ?? 0) + 1;
    return counts;
  },
  {},
);

const locationSummaries = Object.entries(projectCountsByLocation)
  .map(([location, count]) => ({ location, count }))
  .sort((a, b) => b.count - a.count || a.location.localeCompare(b.location));

const projectPins = (() => {
  const usedByLocation: Record<string, number> = {};

  return projects.map((project): ProjectPin => {
    const indexInLocation = usedByLocation[project.location] ?? 0;
    usedByLocation[project.location] = indexInLocation + 1;
    const coordinates = fanProjectCoordinate(
      cityCoordinates[project.location] ?? [35.2271, -80.8431],
      indexInLocation,
      projectCountsByLocation[project.location] ?? 1,
    );

    return {
      project,
      coordinates,
      point: projectPoint(coordinates),
    };
  });
})();

const officePins = officeLocations.map((office) => ({
  ...office,
  point: projectPoint(office.coordinates),
}));

function fanProjectCoordinate(
  base: [number, number],
  index: number,
  total: number,
): [number, number] {
  if (total <= 1) return base;

  const ringSize = 10;
  const ring = Math.floor(index / ringSize);
  const position = index % ringSize;
  const itemsInRing = Math.min(ringSize, total - ring * ringSize);
  const angle = (position / itemsInRing) * Math.PI * 2 + ring * 0.34;
  const radius = 0.018 + ring * 0.016;

  return [
    base[0] + Math.cos(angle) * radius * 0.72,
    base[1] + Math.sin(angle) * radius,
  ];
}

function projectPoint([lat, lon]: [number, number]) {
  const x = ((lon - mapBounds.west) / (mapBounds.east - mapBounds.west)) * 100;
  const y = ((mapBounds.north - lat) / (mapBounds.north - mapBounds.south)) * 100;

  return {
    x: Math.min(96, Math.max(4, x)),
    y: Math.min(94, Math.max(6, y)),
  };
}

function directionsTo(query: string) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

function projectTitle(project: Project) {
  return `${project.name} — ${project.location}`;
}

export function RealLocationsMap() {
  return (
    <section id="locations" className="bg-background px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Custom project map
            </p>
            <h2 className="mt-4 max-w-3xl text-5xl font-semibold leading-[0.9] tracking-[-0.075em] text-foreground md:text-7xl">
              Work you can place.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted lg:ml-auto">
            A first-party coverage map built from 1CG project data. No map
            embed, no third-party map page, and no vendor-branded interface.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="template-card overflow-hidden p-3">
            <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-border bg-[#122536] text-white shadow-2xl shadow-black/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(87,171,195,0.28),transparent_30%),radial-gradient(circle_at_72%_70%,rgba(205,169,82,0.18),transparent_34%)]" />
              <svg
                viewBox="0 0 1000 640"
                aria-label="1CG Southeast project coverage map"
                className="absolute inset-0 h-full w-full opacity-95"
                role="img"
              >
                <defs>
                  <linearGradient id="territoryFill" x1="0" x2="1" y1="0" y2="1">
                    <stop stopColor="#24485b" offset="0" />
                    <stop stopColor="#122536" offset="1" />
                  </linearGradient>
                  <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <rect width="1000" height="640" fill="#0c1b28" />
                <path
                  d="M108 158C177 119 260 102 354 112C430 120 475 92 543 102C633 115 696 160 754 204C830 262 890 327 912 414C930 486 886 544 806 570C697 605 579 577 488 548C385 514 305 536 207 495C119 458 76 393 70 309C64 235 77 176 108 158Z"
                  fill="url(#territoryFill)"
                  stroke="rgba(153, 211, 224, 0.38)"
                  strokeWidth="2"
                />
                <path
                  d="M142 226C250 255 330 248 432 219C540 187 632 210 720 269C792 317 844 385 862 466"
                  fill="none"
                  stroke="rgba(153,211,224,0.18)"
                  strokeWidth="2"
                />
                <path
                  d="M190 422C286 382 378 386 477 418C590 454 692 449 806 388"
                  fill="none"
                  stroke="rgba(153,211,224,0.16)"
                  strokeWidth="2"
                />
                <path
                  d="M310 132C332 217 325 305 286 395C258 459 263 504 290 550"
                  fill="none"
                  stroke="rgba(153,211,224,0.13)"
                  strokeWidth="2"
                />
                <path
                  d="M580 118C556 226 568 320 621 408C657 468 662 521 643 572"
                  fill="none"
                  stroke="rgba(153,211,224,0.13)"
                  strokeWidth="2"
                />
                <circle cx="270" cy="210" r="112" fill="rgba(73,151,174,0.10)" stroke="rgba(73,151,174,0.30)" />
                <circle cx="564" cy="350" r="124" fill="rgba(73,151,174,0.10)" stroke="rgba(73,151,174,0.30)" />
                <circle cx="746" cy="492" r="92" fill="rgba(205,169,82,0.10)" stroke="rgba(205,169,82,0.30)" />
              </svg>

              <div className="absolute left-5 top-5 z-10 rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/62">
                  Southeast footprint
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.06em]">
                  {projects.length} projects
                </p>
                <p className="mt-1 text-xs text-white/64">
                  {locationSummaries.length} cities, 3 operating offices
                </p>
              </div>

              {projectPins.map(({ project, point }) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  title={projectTitle(project)}
                  aria-label={`Open ${project.name} project page`}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full outline-none"
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                >
                  <span className="block h-3.5 w-3.5 rounded-full border border-white/80 bg-[#d8b84f] shadow-[0_0_0_6px_rgba(216,184,79,0.16)] transition group-hover:scale-125" />
                  <span className="pointer-events-none absolute left-4 top-1/2 hidden min-w-48 -translate-y-1/2 rounded-xl border border-white/14 bg-[#07131d]/95 p-3 text-left text-xs text-white shadow-2xl backdrop-blur-md group-hover:block">
                    <span className="block font-mono uppercase tracking-[0.12em] text-white/50">
                      {project.region} / {project.market}
                    </span>
                    <span className="mt-1 block font-medium text-white">{project.name}</span>
                    <span className="mt-1 block text-white/60">{project.location}</span>
                  </span>
                </Link>
              ))}

              {officePins.map((office, index) => (
                <Link
                  key={office.name}
                  href={office.directions}
                  target="_blank"
                  rel="noreferrer"
                  title={office.address}
                  aria-label={`Get directions to ${office.name}`}
                  className="absolute z-30 -translate-x-1/2 -translate-y-full rounded-full outline-none"
                  style={{ left: `${office.point.x}%`, top: `${office.point.y}%` }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-[#4ba6bd] text-sm font-semibold text-white shadow-[0_0_0_8px_rgba(75,166,189,0.18)]">
                    {index + 1}
                  </span>
                </Link>
              ))}

              <div className="absolute bottom-5 left-5 right-5 z-10 grid gap-3 rounded-2xl border border-white/12 bg-[#07131d]/70 p-4 text-xs text-white/70 backdrop-blur-md sm:grid-cols-3">
                <div>
                  <span className="block font-mono uppercase tracking-[0.14em] text-white/42">Home base</span>
                  <span className="mt-1 block text-white">Charlotte / Indian Trail</span>
                </div>
                <div>
                  <span className="block font-mono uppercase tracking-[0.14em] text-white/42">Coastal base</span>
                  <span className="mt-1 block text-white">Charleston</span>
                </div>
                <div>
                  <span className="block font-mono uppercase tracking-[0.14em] text-white/42">Growth base</span>
                  <span className="mt-1 block text-white">Atlanta</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <article className="template-card p-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Coverage
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-[-0.065em] text-foreground">
                {projects.length} projects across {locationSummaries.length} cities
              </h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                Dense markets are offset slightly so each project remains easy
                to open. This map is maintained directly from the project data
                file, not from a third-party map builder.
              </p>
            </article>

            {officeLocations.map((location, index) => (
              <article key={location.name} className="template-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      0{index + 1} / {location.label}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.05em] text-foreground">
                      {location.name}
                    </h3>
                  </div>
                  <MapPin size={20} className="mt-1 text-muted" />
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">{location.address}</p>
                <Link
                  href={location.directions}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-80"
                >
                  <Navigation size={15} />
                  Get directions
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}

            <div className="max-h-[360px] overflow-y-auto pr-1">
              <div className="grid gap-3">
                {locationSummaries.map((summary) => (
                  <Link
                    key={summary.location}
                    href={directionsTo(summary.location)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-4 rounded-lg border border-border bg-white/62 px-4 py-3 text-sm transition hover:border-foreground/24 hover:bg-white"
                  >
                    <span>
                      <span className="block font-medium text-foreground">
                        {summary.location}
                      </span>
                      <span className="mt-1 block text-xs text-muted">
                        {summary.count} {summary.count === 1 ? "project" : "projects"}
                      </span>
                    </span>
                    <Navigation size={15} className="shrink-0 text-muted" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
