// Tab curves are relative to the pocket rim. Only the vertical offsets are
// taller than the original rounded shapes, so their widths stay the same.
const tabs = {
  slshub: {
    lead: "left", duration: 510,
    x: 12,
    edge: "c 6 0 7 -7.2 9 -18 c 1 -8.4 1 -21.6 6 -21.6 c 5 0 13 12 20 16.8 q 11 -4.8 22 -2.4 c 8 -4.8 15 -19.2 21 -18 c 5 1.2 4 16.8 5 26.4 q 2 16.8 21 16.8",
    creases: "M14 25 Q15 18 16 13 Q20 15 23 19 M77 15 Q81 10 83 10 L84 19",
  },
  surfguard: {
    lead: "right", duration: 455,
    x: 180,
    edge: "c 6 0 6 -7.2 9 -14.4 c 3 -8.4 9 -14.4 16 -14.4 q 8 0 16 7.2 q 11 -4.8 22 -2.4 c 7 -4.8 13 -19.2 18 -18 c 6 1.2 5 16.8 6 26.4 q 2 15.6 17 15.6",
    creases: "M12 28 Q17 16 27 18 Q26 24 19 28 M76 17 Q79 12 81 12",
  },
  memberjoin: {
    lead: "left", duration: 560,
    x: 65,
    edge: "c 7 0 8 -8.4 11 -19.2 c 3 -10.8 4 -20.4 9 -19.2 c 5 0 10 12 17 18 q 10 -3.6 20 -1.2 c 7 -3.6 18 -15.6 24 -14.4 c 5 1.2 1 15.6 0 22.8 q 0 13.2 23 13.2",
    creases: "M17 24 Q19 16 21 15 M72 20 Q76 17 79 16 Q78 21 76 24",
  },
  hubx: {
    lead: "right", duration: 530,
    x: 198,
    edge: "c 6 0 7 -8.4 8 -16.8 c 1 -12 -1 -22.8 4 -24 c 5 -1.2 17 13.2 23 18 q 12 -3.6 24 0 c 6 -2.4 16 -12 23 -10.8 c 6 2.4 0 14.4 2 22.8 q 2 10.8 20 10.8",
    creases: "M13 23 Q13 17 14 13 L21 19 M70 24 Q77 17 82 18",
  },
  courtcanva: {
    lead: "left", duration: 475,
    x: 25,
    edge: "c 7 0 9 -6 10 -14.4 c 2 -9.6 0 -16.8 5 -18 c 5 -1.2 14 7.2 22 12 q 10 -4.8 21 -3.6 c 7 -6 13 -19.2 18 -18 c 6 1.2 6 15.6 7 25.2 q 2 16.8 21 16.8",
    creases: "M16 25 Q16 21 17 18 Q21 19 23 21 M72 16 Q76 11 78 11 L80 20",
  },
};

// Rotate the rounded tip and its tangent handles around the ear base.
// Keep both ends of the ear attached to the original pocket rim.
function turnEar(curves, index, pivot, degrees) {
  const angle = degrees * Math.PI / 180;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const [x, y] = curves.slice(0, index).reduce(
    ([x, y], c) => [x + c.at(-2), y + c.at(-1)], [0, 0]
  );
  const tip = curves[index], next = curves[index + 1];
  const [tx, ty] = tip.slice(-2);
  for (let i = tip.length - 4; i < tip.length; i += 2) {
    const dx = x + tip[i] - pivot, dy = y + tip[i + 1] + 16;
    tip[i] += dx * (cos - 1) - dy * sin;
    tip[i + 1] += dx * sin + dy * (cos - 1);
  }
  const [hx, hy] = next.slice(1, 3);
  next[1] = hx * cos - hy * sin;
  next[2] = hx * sin + hy * cos;
  for (let i = 3; i < next.length; i += 2) {
    next[i] -= tip.at(-2) - tx;
    next[i + 1] -= tip.at(-1) - ty;
  }
}

function pocket(x, edge) {
  return `M2 147 V52 Q2 38 12 38 H${x} ${edge} H307 Q318 38 318 51 L317 147 Q317 162 301 163 L19 164 Q2 164 2 147 Z`;
}

function earPose(x, edge, left, right) {
  const curves = edge.split(/ (?=[cq] )/).map(segment => {
    const [command, ...coords] = segment.split(" ");
    return [command, ...coords.map(Number)];
  });
  turnEar(curves, 1, 23, left);
  turnEar(curves, 4, 73, right);
  return `path("${pocket(x, curves.map(curve => curve.join(" ")).join(" "))}")`;
}

export function FolderPaper({ projectId }) {
  const { x, edge, creases, lead, duration } = tabs[projectId] ?? tabs.slshub;
  const pose = (first, second) => lead === "left"
    ? earPose(x, edge, -first, second)
    : earPose(x, edge, -second, first);
  const [left, right] = creases.split(" M");
  return (
    <svg className="folder-paper" data-lead={lead} style={{ "--ear-duration": `${duration}ms` }}
      viewBox="0 0 320 166" preserveAspectRatio="none" aria-hidden="true">
      <path className="pocket-edge" d={pocket(x, edge)}
        style={{
          "--ears-rest": pose(0, 0),
          "--turn": pose(23, 0),
          "--listen": pose(-9, 10),
          "--settle": pose(3, -4),
        }} />
      <g transform={`translate(${x} 0)`}>
        <g className="ear-left"><path className="ear-crease" transform="translate(0 -7.6) scale(1 1.2)" d={left} /></g>
        <g className="ear-right"><path className="ear-crease" transform="translate(0 -7.6) scale(1 1.2)" d={`M${right}`} /></g>
      </g>
    </svg>
  );
}
