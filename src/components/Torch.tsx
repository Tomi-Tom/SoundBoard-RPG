interface TorchProps {
  x: number;
  y: number;
  scale?: number;
}

export default function Torch({ x, y, scale = 1 }: TorchProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Glow halo behind everything */}
      <circle
        cx={0}
        cy={-6}
        r={14}
        fill="url(#torchGlowGrad)"
        className="torch-glow"
      />

      {/* Torch body */}
      <rect
        x={-2}
        y={0}
        width={4}
        height={8}
        rx={1}
        fill="#6b3a1f"
      />

      {/* Outer flame */}
      <ellipse
        cx={0}
        cy={-4}
        rx={5}
        ry={7}
        fill="orange"
        className="torch-flame-outer"
      />

      {/* Inner flame */}
      <ellipse
        cx={0}
        cy={-5}
        rx={3}
        ry={5}
        fill="#facc15"
        className="torch-flame-inner"
      />

      {/* Core flame */}
      <ellipse
        cx={0}
        cy={-6}
        rx={1.5}
        ry={3}
        fill="#fefce8"
        className="torch-flame-core"
      />
    </g>
  );
}
