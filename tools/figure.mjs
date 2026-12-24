// Draws files/dam-break.svg, the figure of the side panel.
// Run from the site folder: node tools/figure.mjs
//
// Barotropic Euler system in 1D with p = rho^2 / 2 (the shallow water case),
// solved with an explicit staggered finite volume scheme: density in the
// cells, velocity on the faces, upwind fluxes, pressure taken at the new time.
import { writeFileSync } from "node:fs";

const N = 400, L = 1, T = 0.55, CFL = 0.3, LINES = 12;
const dx = (2 * L) / N;
const p = (r) => 0.5 * r * r;
const RHO_L = 1, RHO_R = 0.2;

let rho = Float64Array.from({ length: N }, (_, i) => (-L + (i + 0.5) * dx < 0 ? RHO_L : RHO_R));
let u = new Float64Array(N + 1); // u[j] lives on the face between cells j-1 and j

const snapshots = [Array.from(rho)];
let t = 0, next = T / (LINES - 1);
while (snapshots.length < LINES) {
	let speed = 0;
	for (let i = 0; i < N; i++) speed = Math.max(speed, Math.abs(u[i]) + Math.abs(u[i + 1]) + Math.sqrt(rho[i]));
	const dt = Math.min((CFL * dx) / speed, next - t);

	// Mass balance, upwind density on each face. The end faces are walls (u = 0).
	const F = new Float64Array(N + 1);
	for (let j = 1; j < N; j++) F[j] = u[j] * (u[j] >= 0 ? rho[j - 1] : rho[j]);
	const rhoNew = new Float64Array(N);
	for (let i = 0; i < N; i++) rhoNew[i] = rho[i] - (dt / dx) * (F[i + 1] - F[i]);

	// Momentum balance on the dual cells, upwind velocity at the cell centres.
	const G = new Float64Array(N);
	for (let i = 0; i < N; i++) {
		const f = 0.5 * (F[i] + F[i + 1]);
		G[i] = f * (f >= 0 ? u[i] : u[i + 1]);
	}
	const uNew = new Float64Array(N + 1);
	for (let j = 1; j < N; j++) {
		const before = 0.5 * (rho[j - 1] + rho[j]);
		const after = 0.5 * (rhoNew[j - 1] + rhoNew[j]);
		uNew[j] = (before * u[j] - (dt / dx) * (G[j] - G[j - 1]) - (dt / dx) * (p(rhoNew[j]) - p(rhoNew[j - 1]))) / after;
	}
	rho = rhoNew;
	u = uNew;
	t += dt;
	if (t >= next - 1e-12) {
		snapshots.push(Array.from(rho));
		next = Math.min(T, (snapshots.length * T) / (LINES - 1));
	}
}

// Checks: total mass is kept, and the plateau matches the exact Riemann solution.
const mass = rho.reduce((a, b) => a + b, 0) * dx;
let lo = RHO_R, hi = RHO_L;
for (let k = 0; k < 80; k++) {
	const m = 0.5 * (lo + hi);
	const gap = 2 * (Math.sqrt(RHO_L) - Math.sqrt(m)) - (m - RHO_R) * Math.sqrt(0.5 * (1 / m + 1 / RHO_R));
	gap > 0 ? (lo = m) : (hi = m);
}
const plateau = rho[Math.round(N * 0.6)];
console.log(`mass ${mass.toFixed(6)} (start ${(L * (RHO_L + RHO_R)).toFixed(6)}), plateau ${plateau.toFixed(4)} (exact ${lo.toFixed(4)})`);
if (Math.abs(mass - L * (RHO_L + RHO_R)) > 1e-9 || Math.abs(plateau - lo) > 0.01) throw new Error("the computation is off");

// One line per time, the latest at the top.
const W = 460, H = 460, PAD = 34, STEP = 23, AMP = 120;
const base = H - PAD - 8;
const paths = snapshots.map((s, k) => {
	const d = s.map((r, i) => `${i ? "L" : "M"}${(PAD + ((i + 0.5) / N) * (W - 2 * PAD)).toFixed(1)} ${(base - k * STEP - (r - RHO_R) * AMP).toFixed(1)}`).join("");
	const last = k === snapshots.length - 1;
	return `<path d="${d}" stroke="${last ? "#f2a9b8" : "#fff"}" stroke-opacity="${last ? 1 : (0.25 + (0.5 * k) / LINES).toFixed(2)}" stroke-width="${last ? 2 : 1.25}"/>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="#2a3031"/>
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
${paths.join("\n")}
</g>
</svg>
`;
writeFileSync(new URL("../files/dam-break.svg", import.meta.url), svg);
