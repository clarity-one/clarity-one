import Image from "next/image";

// Map the same moving sky through each visible facet of the 1774 × 887 artwork.
// Each projection offsets and compresses the view around that facet’s edge.
const facets = [
  { points: "1226,349 1395,78 1507,159", projection: "translate(1224 350) rotate(-18) scale(.65 .56) translate(-1260 -810)", light: .26 },
  { points: "1226,350 1387,239 1366,425", projection: "translate(1224 350) rotate(16) scale(.68) translate(-1260 -650)", light: .42 },
  { points: "1390,236 1500,166 1457,476 1369,426", projection: "translate(1367 427) rotate(-13) scale(.83) translate(-1420 -733)", light: .56 },
  { points: "1224,352 1366,428 1353,526 1202,581", projection: "translate(1224 350) rotate(-7) scale(.72) translate(-1220 -474)", light: .56 },
  { points: "1368,429 1456,478 1356,525", projection: "translate(1367 427) scale(.82) translate(-1350 -634)", light: .53 },
  { points: "1202,584 1352,530 1268,732", projection: "translate(1200 582) rotate(-22) scale(.6) translate(-1260 -598)", light: .36 },
  { points: "1221,353 1200,581 1152,468", projection: "translate(1200 582) rotate(34) scale(.54) translate(-1180 -807)", light: .22 },
];

export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-scene">
        <Image src="/clarity-sky.webp" alt="" width={1774} height={887} unoptimized preload />
        <svg viewBox="0 0 1774 887" className="weather">
          <defs>
            <image id="cloud-bank" href="/clouds.webp" width="2048" height="512" />
            <g id="drifting-clouds">
              <use href="#cloud-bank" />
              <use href="#cloud-bank" x="2046" />
            </g>
            <linearGradient id="haze" gradientUnits="userSpaceOnUse" x1="1050" y1="310" x2="1680" y2="590">
              <stop offset="0" stopColor="black" />
              <stop offset="1" stopColor="white" />
            </linearGradient>
            <mask id="horizon">
              <rect width="2000" height="1000" fill="url(#haze)" />
            </mask>
            <g id="clouds">
              <g transform="translate(0 548) scale(.91 .68)" opacity=".74">
                <use className="wind far" href="#drifting-clouds" />
              </g>
              <g transform="translate(0 615)">
                <use className="wind near" href="#drifting-clouds" />
              </g>
              <g mask="url(#horizon)" opacity=".82">
                <g transform="translate(0 180) scale(1.08)">
                  <use className="wind high" href="#drifting-clouds" />
                </g>
              </g>
            </g>
            <clipPath id="outside-gem">
              <path clipRule="evenodd" d="M0 0H1774V887H0Z M1086 283 1397 70 1514 158 1478 489 1273 750 1046 639Z M919 638 971 596 979 619 963 650 922 682Z M1555 237 1564 206 1601 192 1586 220Z" />
            </clipPath>
            <linearGradient id="spectrum" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#7869ff" stopOpacity="0" />
              <stop offset=".25" stopColor="#6decff" />
              <stop offset=".42" stopColor="#70ffbd" />
              <stop offset=".56" stopColor="#fffbb2" />
              <stop offset=".72" stopColor="#ff9e77" />
              <stop offset="1" stopColor="#ff80a8" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sunlight">
              <stop stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <g id="glint" fill="url(#sunlight)">
              <circle r="46" opacity=".65" />
              <ellipse rx="109" ry="3" />
              <ellipse rx="3" ry="86" />
            </g>
          </defs>
          <use href="#clouds" clipPath="url(#outside-gem)" />
          {facets.map(({ points, projection, light }, i) => (
            <g key={points} opacity={light}>
              <clipPath id={`facet-${i}`}><polygon points={points} /></clipPath>
              <g clipPath={`url(#facet-${i})`}>
                <use href="#clouds" transform={projection} />
              </g>
            </g>
          ))}
          <g transform="translate(1308 367) rotate(-42)">
            <ellipse className="dispersion" rx="57" ry="16" fill="url(#spectrum)" />
          </g>
          <g transform="translate(1387 235) rotate(-29)">
            <use className="spark" href="#glint" />
          </g>
          <g transform="translate(1354 527) rotate(-20) scale(.75)">
            <use className="spark secondary" href="#glint" />
          </g>
        </svg>
      </div>
    </div>
  );
}
