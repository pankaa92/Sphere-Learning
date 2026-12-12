import React, { useEffect, useState } from 'react';
import type { Template2DProps } from './NeuralNetwork2D';
import { useTheme } from '../../contexts/ThemeContext';

type ParsedOperation =
  | { kind: 'add'; a: number; b: number; res: number }
  | { kind: 'sub'; a: number; b: number; res: number }
  | { kind: 'mul'; a: number; b: number; res: number }
  | { kind: 'div'; a: number; b: number; res: number }
  | { kind: 'generic'; expr: string };

function parseFormula(formula?: string): ParsedOperation {
  if (!formula) return { kind: 'add', a: 4, b: 3, res: 7 };
  const clean = formula.replace(/\s+/g, ' ').trim();

  const addMatch = clean.match(/^(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)/);
  if (addMatch) {
    return { kind: 'add', a: Number(addMatch[1]), b: Number(addMatch[2]), res: Number(addMatch[3]) };
  }

  const subMatch = clean.match(/^(\d+)\s*[-−]\s*(\d+)\s*=\s*(\d+)/);
  if (subMatch) {
    return { kind: 'sub', a: Number(subMatch[1]), b: Number(subMatch[2]), res: Number(subMatch[3]) };
  }

  const mulMatch = clean.match(/^(\d+)\s*[×*xX]\s*(\d+)\s*=\s*(\d+)/);
  if (mulMatch) {
    return { kind: 'mul', a: Number(mulMatch[1]), b: Number(mulMatch[2]), res: Number(mulMatch[3]) };
  }

  const divMatch = clean.match(/^(\d+)\s*[÷/]\s*(\d+)\s*=\s*(\d+)/);
  if (divMatch) {
    return { kind: 'div', a: Number(divMatch[1]), b: Number(divMatch[2]), res: Number(divMatch[3]) };
  }

  return { kind: 'generic', expr: clean };
}

export function ArithmeticVisual2D({
  visualData,
  isPlaying,
  speed,
  restartKey,
  reducedMotion,
  selectedNodeId,
  onSelectNode,
}: Template2DProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
  }, [restartKey, visualData.formula]);

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;
    const ms = Math.max(600, Math.round(1100 / speed));
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 6);
    }, ms);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion, speed]);

  const op = parseFormula(visualData.formula);
  const nodes = (visualData.nodes ?? []).slice(0, 5);

  const primary = isDark ? '#38BDF8' : '#F05A0A';
  const secondary = isDark ? '#818CF8' : '#F59E0B';
  const resultColor = isDark ? '#34D399' : '#16A34A';
  const mutedStroke = isDark ? '#334155' : '#E2DDD7';
  const panelFill = isDark ? '#141C30' : '#FAF8F5';
  const ink = isDark ? '#F1F5F9' : '#191919';
  const subInk = isDark ? '#94A3B8' : '#707987';

  const renderDotGrid = (
    count: number,
    cx: number,
    cy: number,
    color: string,
    maxCols = 4,
    crossedAfter?: number,
  ) => {
    const capped = Math.min(Math.max(count, 0), 20);
    const cols = Math.min(capped || 1, maxCols);
    const rows = Math.ceil(capped / cols);
    const r = capped > 12 ? 9 : 12;
    const gap = capped > 12 ? 24 : 31;
    const w = (cols - 1) * gap;
    const h = (rows - 1) * gap;

    return Array.from({ length: capped }).map((_, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = cx - w / 2 + col * gap;
      const y = cy - h / 2 + row * gap;
      const isCrossed = typeof crossedAfter === 'number' && i >= crossedAfter;

      return (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={r}
            fill={isCrossed ? (isDark ? '#1E293B' : '#E5E7EB') : color}
            fillOpacity={isCrossed ? 0.5 : 0.9}
            stroke={isCrossed ? '#EF4444' : ink}
            strokeOpacity={isCrossed ? 0.85 : 0.16}
            strokeWidth={isCrossed ? 2 : 1.2}
          />
          {isCrossed && (
            <line
              x1={x - r * 0.65}
              y1={y - r * 0.65}
              x2={x + r * 0.65}
              y2={y + r * 0.65}
              stroke="#EF4444"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
        </g>
      );
    });
  };

  return (
    <svg
      key={restartKey}
      viewBox="0 0 760 365"
      className="w-full h-full select-none"
      role="img"
      aria-label="Interactive Arithmetic and Math Visualization"
    >
      {/* Top Expression Banner */}
      {visualData.formula && (
        <g transform="translate(380, 28)">
          <rect
            x="-210"
            y="-18"
            width="420"
            height="36"
            rx="10"
            fill={panelFill}
            stroke={primary}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <text
            y="5"
            textAnchor="middle"
            className="font-mono-tech font-bold"
            style={{ fontSize: '16px' }}
            fill={primary}
          >
            {visualData.formula}
          </text>
        </g>
      )}

      {/* Visual Arithmetic Stage */}
      {op.kind === 'add' && (
        <g transform="translate(0, 8)">
          {/* Group A */}
          <rect x="38" y="54" width="180" height="122" rx="14" fill={panelFill} stroke={mutedStroke} strokeWidth="1.4" />
          <text x="128" y="75" textAnchor="middle" fill={subInk} style={{ fontSize: '12px' }} className="font-semibold">
            First Group ({op.a})
          </text>
          {renderDotGrid(op.a, 128, 122, primary, 4)}

          <text x="242" y="122" textAnchor="middle" fill={ink} style={{ fontSize: '28px' }} className="font-bold">
            +
          </text>

          {/* Group B */}
          <rect x="266" y="54" width="180" height="122" rx="14" fill={panelFill} stroke={mutedStroke} strokeWidth="1.4" />
          <text x="356" y="75" textAnchor="middle" fill={subInk} style={{ fontSize: '12px' }} className="font-semibold">
            Add More ({op.b})
          </text>
          {renderDotGrid(op.b, 356, 122, secondary, 4)}

          <text x="470" y="122" textAnchor="middle" fill={ink} style={{ fontSize: '28px' }} className="font-bold">
            =
          </text>

          {/* Combined Total */}
          <rect
            x="494"
            y="54"
            width="228"
            height="122"
            rx="14"
            fill={panelFill}
            stroke={resultColor}
            strokeWidth={step % 2 === 1 ? '2.4' : '1.6'}
          />
          <text x="608" y="75" textAnchor="middle" fill={resultColor} style={{ fontSize: '12.5px' }} className="font-bold">
            Combined Total ({op.res})
          </text>
          {renderDotGrid(op.res, 608, 122, resultColor, 5)}

          {/* Animated Number Line */}
          <g transform="translate(70, 218)">
            <line x1="0" y1="0" x2="620" y2="0" stroke={subInk} strokeWidth="2" />
            {Array.from({ length: Math.max(op.res + 3, 11) }).map((_, num) => {
              const maxTick = Math.max(op.res + 2, 10);
              const tx = (num * 620) / maxTick;
              const isStart = num === op.a;
              const isEnd = num === op.res;
              return (
                <g key={num} transform={`translate(${tx}, 0)`}>
                  <line y1="-6" y2="6" stroke={isEnd ? resultColor : isStart ? primary : subInk} strokeWidth={isEnd || isStart ? 2.5 : 1.4} />
                  <text y="21" textAnchor="middle" fill={isEnd ? resultColor : isStart ? primary : subInk} style={{ fontSize: '12px' }} className="font-mono-tech font-bold">
                    {num}
                  </text>
                </g>
              );
            })}
            {(() => {
              const maxTick = Math.max(op.res + 2, 10);
              const xStart = (op.a * 620) / maxTick;
              const xEnd = (op.res * 620) / maxTick;
              const mid = (xStart + xEnd) / 2;
              return (
                <g>
                  <path
                    d={`M ${xStart} -4 Q ${mid} -36 ${xEnd} -4`}
                    fill="none"
                    stroke={resultColor}
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                  />
                  <text x={mid} y="-26" textAnchor="middle" fill={resultColor} style={{ fontSize: '12px' }} className="font-bold">
                    +{op.b} hops
                  </text>
                </g>
              );
            })()}
          </g>
        </g>
      )}

      {op.kind === 'sub' && (
        <g transform="translate(0, 8)">
          {/* Starting Group with Crossed-Out Taken Away Items */}
          <rect x="48" y="54" width="320" height="122" rx="14" fill={panelFill} stroke={mutedStroke} strokeWidth="1.4" />
          <text x="208" y="75" textAnchor="middle" fill={subInk} style={{ fontSize: '12px' }} className="font-semibold">
            Start with {op.a} · Take away {op.b}
          </text>
          {renderDotGrid(op.a, 208, 122, primary, 5, op.res)}

          <text x="404" y="122" textAnchor="middle" fill={ink} style={{ fontSize: '28px' }} className="font-bold">
            =
          </text>

          {/* Remaining Result */}
          <rect
            x="442"
            y="54"
            width="270"
            height="122"
            rx="14"
            fill={panelFill}
            stroke={resultColor}
            strokeWidth="2"
          />
          <text x="577" y="75" textAnchor="middle" fill={resultColor} style={{ fontSize: '12.5px' }} className="font-bold">
            Remaining ({op.res} Left)
          </text>
          {renderDotGrid(op.res, 577, 122, resultColor, 5)}

          {/* Backward Hop Number Line */}
          <g transform="translate(70, 218)">
            <line x1="0" y1="0" x2="620" y2="0" stroke={subInk} strokeWidth="2" />
            {Array.from({ length: Math.max(op.a + 2, 11) }).map((_, num) => {
              const maxTick = Math.max(op.a + 1, 10);
              const tx = (num * 620) / maxTick;
              const isStart = num === op.a;
              const isEnd = num === op.res;
              return (
                <g key={num} transform={`translate(${tx}, 0)`}>
                  <line y1="-6" y2="6" stroke={isEnd ? resultColor : isStart ? primary : subInk} strokeWidth={isEnd || isStart ? 2.5 : 1.4} />
                  <text y="21" textAnchor="middle" fill={isEnd ? resultColor : isStart ? primary : subInk} style={{ fontSize: '12px' }} className="font-mono-tech font-bold">
                    {num}
                  </text>
                </g>
              );
            })}
            {(() => {
              const maxTick = Math.max(op.a + 1, 10);
              const xStart = (op.a * 620) / maxTick;
              const xEnd = (op.res * 620) / maxTick;
              const mid = (xStart + xEnd) / 2;
              return (
                <g>
                  <path
                    d={`M ${xStart} -4 Q ${mid} -36 ${xEnd} -4`}
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                  />
                  <text x={mid} y="-26" textAnchor="middle" fill="#EF4444" style={{ fontSize: '12px' }} className="font-bold">
                    −{op.b} back
                  </text>
                </g>
              );
            })()}
          </g>
        </g>
      )}

      {op.kind === 'mul' && (
        <g transform="translate(0, 8)">
          {/* Array Grid showing rows x columns */}
          <rect x="64" y="52" width="380" height="175" rx="14" fill={panelFill} stroke={mutedStroke} strokeWidth="1.5" />
          <text x="254" y="75" textAnchor="middle" fill={subInk} style={{ fontSize: '12.5px' }} className="font-semibold">
            {op.a} Equal Rows × {op.b} Items Each
          </text>
          {Array.from({ length: Math.min(op.a, 5) }).map((_, r) => {
            const activeRow = isPlaying && !reducedMotion ? step % Math.min(op.a, 5) === r : false;
            const y = 104 + r * 32;
            const colsCount = Math.min(op.b, 7);
            const rowW = (colsCount - 1) * 42;
            const startX = 254 - rowW / 2;
            return (
              <g key={r}>
                <rect
                  x={startX - 24}
                  y={y - 14}
                  width={rowW + 48}
                  height="28"
                  rx="14"
                  fill={activeRow ? primary : 'transparent'}
                  fillOpacity={activeRow ? 0.14 : 0}
                  stroke={activeRow ? primary : 'transparent'}
                  strokeWidth="1.4"
                />
                {Array.from({ length: colsCount }).map((__, c) => (
                  <circle
                    key={c}
                    cx={startX + c * 42}
                    cy={y}
                    r="11"
                    fill={activeRow ? primary : secondary}
                    fillOpacity="0.92"
                  />
                ))}
              </g>
            );
          })}

          {/* Repeated Addition Summary Box */}
          <rect x="476" y="52" width="224" height="175" rx="14" fill={panelFill} stroke={resultColor} strokeWidth="2" />
          <text x="588" y="84" textAnchor="middle" fill={resultColor} style={{ fontSize: '13px' }} className="font-bold">
            Repeated Addition
          </text>
          <text x="588" y="122" textAnchor="middle" fill={ink} style={{ fontSize: '17px' }} className="font-mono-tech font-bold">
            {Array.from({ length: Math.min(op.a, 5) }).map(() => op.b).join(' + ')}
          </text>
          <text x="588" y="178" textAnchor="middle" fill={resultColor} style={{ fontSize: '36px' }} className="font-display font-bold">
            = {op.res}
          </text>
        </g>
      )}

      {op.kind === 'div' && (
        <g transform="translate(0, 8)">
          {/* Fair Share Equal Baskets */}
          <text x="380" y="68" textAnchor="middle" fill={subInk} style={{ fontSize: '13px' }} className="font-semibold">
            Share {op.a} Items Fairly into {op.b} Equal Baskets ({op.res} Each)
          </text>
          {Array.from({ length: Math.min(op.b, 5) }).map((_, gIdx) => {
            const groups = Math.min(op.b, 5);
            const boxW = Math.min(180, Math.floor(620 / groups));
            const gap = 18;
            const totalW = groups * boxW + (groups - 1) * gap;
            const x = (760 - totalW) / 2 + gIdx * (boxW + gap);
            const activeGroup = isPlaying && !reducedMotion ? step % groups === gIdx : false;
            return (
              <g key={gIdx} transform={`translate(${x}, 84)`}>
                <rect
                  x="0"
                  y="0"
                  width={boxW}
                  height="140"
                  rx="14"
                  fill={panelFill}
                  stroke={activeGroup ? resultColor : primary}
                  strokeWidth={activeGroup ? 2.4 : 1.5}
                />
                <text x={boxW / 2} y="24" textAnchor="middle" fill={subInk} style={{ fontSize: '11.5px' }} className="font-semibold">
                  Basket {gIdx + 1}
                </text>
                {renderDotGrid(op.res, boxW / 2, 82, activeGroup ? resultColor : primary, 3)}
                <text x={boxW / 2} y="128" textAnchor="middle" fill={resultColor} style={{ fontSize: '12px' }} className="font-bold">
                  {op.res} items
                </text>
              </g>
            );
          })}
        </g>
      )}

      {op.kind === 'generic' && (
        <g transform="translate(0, 8)">
          {[
            { num: '1', title: 'Brackets ()', desc: 'Inner groups first', color: primary },
            { num: '2', title: 'Orders x²', desc: 'Powers & roots', color: secondary },
            { num: '3', title: 'Divide ÷ · Multiply ×', desc: 'Left to right', color: isDark ? '#A78BFA' : '#EA580C' },
            { num: '4', title: 'Add + · Subtract −', desc: 'Final total left to right', color: resultColor },
          ].map((tier, idx) => {
            const active = isPlaying && !reducedMotion && step % 4 === idx;
            const x = 44 + idx * 172;
            return (
              <g key={tier.num} transform={`translate(${x}, 68)`}>
                <rect
                  x="0"
                  y="0"
                  width="156"
                  height="136"
                  rx="14"
                  fill={panelFill}
                  stroke={tier.color}
                  strokeWidth={active ? 2.5 : 1.4}
                />
                <circle cx="78" cy="34" r="16" fill={tier.color} fillOpacity="0.16" />
                <text x="78" y="39" textAnchor="middle" fill={tier.color} style={{ fontSize: '14px' }} className="font-bold">
                  {tier.num}
                </text>
                <text x="78" y="78" textAnchor="middle" fill={ink} style={{ fontSize: '13px' }} className="font-bold">
                  {tier.title}
                </text>
                <text x="78" y="102" textAnchor="middle" fill={subInk} style={{ fontSize: '11px' }}>
                  {tier.desc}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Clickable Concept Cards Row */}
      {nodes.length > 0 && (
        <g transform="translate(0, 266)">
          {nodes.map((node, idx) => {
            const w = Math.min(156, Math.floor((700 - (nodes.length - 1) * 14) / nodes.length));
            const totalW = nodes.length * w + (nodes.length - 1) * 14;
            const x = (760 - totalW) / 2 + idx * (w + 14);
            const isSelected = selectedNodeId === node.id;
            return (
              <g
                key={node.id}
                transform={`translate(${x}, 0)`}
                onClick={() => onSelectNode(isSelected ? null : node)}
                className="cursor-pointer"
              >
                <rect
                  x="0"
                  y="0"
                  width={w}
                  height="74"
                  rx="12"
                  fill={isDark ? '#141C30' : '#FFFFFF'}
                  stroke={isSelected ? primary : mutedStroke}
                  strokeWidth={isSelected ? 2.4 : 1.4}
                />
                <text
                  x={w / 2}
                  y="30"
                  textAnchor="middle"
                  fill={ink}
                  style={{ fontSize: '13.5px' }}
                  className="font-bold"
                >
                  {node.label.slice(0, 18)}
                </text>
                {node.sublabel && (
                  <text
                    x={w / 2}
                    y="51"
                    textAnchor="middle"
                    fill={subInk}
                    style={{ fontSize: '11px' }}
                    className="font-medium"
                  >
                    {node.sublabel.slice(0, 20)}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
