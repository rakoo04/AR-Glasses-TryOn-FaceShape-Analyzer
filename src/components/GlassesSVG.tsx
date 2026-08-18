import React from 'react';
import { GlassesModel } from '../types';

interface GlassesSVGProps {
  model: GlassesModel;
  width: number;
}

export const GlassesSVG: React.FC<GlassesSVGProps> = ({ model, width }) => {
  const height = width * model.dimensions.heightRatio;
  const bridgeWidth = width * model.dimensions.bridgeWidthRatio;
  const lensWidth = (width - bridgeWidth) / 2;
  const frameThick = model.dimensions.frameThickness;

  // Render different SVG paths based on the requested glass frame shape
  const renderFrames = () => {
    switch (model.shape) {
      case 'wayfarer':
        return (
          <g>
            {/* Left Lens Fill */}
            <rect
              x={frameThick}
              y={frameThick}
              width={lensWidth - frameThick * 2}
              height={height - frameThick * 2}
              rx={15}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            {/* Right Lens Fill */}
            <rect
              x={lensWidth + bridgeWidth + frameThick}
              y={frameThick}
              width={lensWidth - frameThick * 2}
              height={height - frameThick * 2}
              rx={15}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />

            {/* Solid Frames */}
            <path
              d={`
                M 0 0
                h ${width}
                v ${frameThick * 1.5}
                c 0 ${frameThick * 2}, -5 ${frameThick * 4}, -10 ${height / 2}
                c -5 ${height / 2 - frameThick}, -15 ${height / 2}, -${lensWidth - 10} ${height / 2}
                c -5 0, -10 -5, -15 -10
                c -5 -5, -10 -15, -10 -${height / 2 - 10}
                Z
              `}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinejoin="round"
            />
            {/* Right Frame Structure (replicated with symmetry) */}
            <path
              d={`
                M ${width} 0
                h -${width}
                v ${frameThick * 1.5}
                c 0 ${frameThick * 2}, 5 ${frameThick * 4}, 10 ${height / 2}
                c 5 ${height / 2 - frameThick}, 15 ${height / 2}, ${lensWidth - 10} ${height / 2}
                c 5 0, 10 -5, 15 -10
                L ${lensWidth + bridgeWidth} ${frameThick * 2}
                Z
              `}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinejoin="round"
            />

            {/* Left Arm Corner & Right Arm Corner details */}
            <rect x={1} y={frameThick / 2} width={8} height={4} rx={1} fill={model.detailsColor || '#fff'} />
            <rect x={width - 9} y={frameThick / 2} width={8} height={4} rx={1} fill={model.detailsColor || '#fff'} />

            {/* Bridge */}
            <path
              d={`M ${lensWidth} ${height * 0.25} Q ${width / 2} ${height * 0.1} ${lensWidth + bridgeWidth} ${height * 0.25}`}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
            />
          </g>
        );

      case 'round':
        const radius = lensWidth / 2;
        const leftCenterX = radius + frameThick / 2;
        const rightCenterX = width - radius - frameThick / 2;
        const centerY = height / 2;
        
        return (
          <g>
            {/* Left Lens */}
            <circle cx={leftCenterX} cy={centerY} r={radius - frameThick} fill={model.lensColor} opacity={model.lensOpacity} />
            <circle cx={leftCenterX} cy={centerY} r={radius} fill="none" stroke={model.color} strokeWidth={frameThick} />

            {/* Right Lens */}
            <circle cx={rightCenterX} cy={centerY} r={radius - frameThick} fill={model.lensColor} opacity={model.lensOpacity} />
            <circle cx={rightCenterX} cy={centerY} r={radius} fill="none" stroke={model.color} strokeWidth={frameThick} />

            {/* Bridge */}
            <path
              d={`M ${leftCenterX + radius} ${centerY - 5} Q ${width / 2} ${centerY - radius * 0.4} ${rightCenterX - radius} ${centerY - 5}`}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinecap="round"
            />

            {/* Temple Studs */}
            <circle cx={4} cy={centerY} r={2} fill={model.detailsColor || '#fff'} />
            <circle cx={width - 4} cy={centerY} r={2} fill={model.detailsColor || '#fff'} />
          </g>
        );

      case 'aviator':
        return (
          <g>
            {/* Left Teardrop Lens */}
            <path
              d={`
                M ${frameThick * 2} ${height * 0.15}
                C ${lensWidth} -5, ${lensWidth} ${height * 0.1}, ${lensWidth - frameThick} ${height * 0.2}
                C ${lensWidth - 2} ${height * 0.6}, ${lensWidth * 0.7} ${height}, ${lensWidth * 0.45} ${height}
                C ${frameThick * 2} ${height}, 0 ${height * 0.75}, ${frameThick * 2} ${height * 0.15}
                Z
              `}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            {/* Left Wire Rim */}
            <path
              d={`
                M ${frameThick * 2} ${height * 0.15}
                C ${lensWidth} -5, ${lensWidth} ${height * 0.1}, ${lensWidth - frameThick} ${height * 0.2}
                C ${lensWidth - 2} ${height * 0.6}, ${lensWidth * 0.7} ${height}, ${lensWidth * 0.45} ${height}
                C ${frameThick * 2} ${height}, 0 ${height * 0.75}, ${frameThick * 2} ${height * 0.15}
                Z
              `}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinejoin="round"
            />

            {/* Right Teardrop Lens (Mirror symmetric) */}
            <path
              d={`
                M ${width - frameThick * 2} ${height * 0.15}
                C ${width - lensWidth} -5, ${width - lensWidth} ${height * 0.1}, ${width - lensWidth + frameThick} ${height * 0.2}
                C ${width - lensWidth + 2} ${height * 0.6}, ${width - lensWidth * 0.7} ${height}, ${width - lensWidth * 0.45} ${height}
                C ${width - frameThick * 2} ${height}, ${width} ${height * 0.75}, ${width - frameThick * 2} ${height * 0.15}
                Z
              `}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            {/* Right Wire Rim */}
            <path
              d={`
                M ${width - frameThick * 2} ${height * 0.15}
                C ${width - lensWidth} -5, ${width - lensWidth} ${height * 0.1}, ${width - lensWidth + frameThick} ${height * 0.2}
                C ${width - lensWidth + 2} ${height * 0.6}, ${width - lensWidth * 0.7} ${height}, ${width - lensWidth * 0.45} ${height}
                C ${width - frameThick * 2} ${height}, ${width} ${height * 0.75}, ${width - frameThick * 2} ${height * 0.15}
                Z
              `}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinejoin="round"
            />

            {/* Double Bridge */}
            {/* Upper Straight Bridge */}
            <line
              x1={lensWidth - 10}
              y1={height * 0.12}
              x2={lensWidth + bridgeWidth + 10}
              y2={height * 0.12}
              stroke={model.color}
              strokeWidth={frameThick * 0.9}
            />
            {/* Lower Curved Bridge */}
            <path
              d={`M ${lensWidth - 2} ${height * 0.35} Q ${width / 2} ${height * 0.28} ${lensWidth + bridgeWidth + 2} ${height * 0.35}`}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick * 0.8}
            />
          </g>
        );

      case 'cat-eye':
        return (
          <g>
            {/* Left Flare Lens */}
            <path
              d={`
                M ${frameThick} 10
                C ${lensWidth * 0.2} -2, ${lensWidth} 5, ${lensWidth - 5} ${height * 0.3}
                C ${lensWidth} ${height * 0.7}, ${lensWidth * 0.6} ${height - 5}, ${lensWidth * 0.4} ${height - 5}
                C 5 ${height * 0.9}, 0 ${height * 0.4}, ${frameThick} 10
                Z
              `}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            {/* Thick Winged Frame */}
            <path
              d={`
                M 0 0
                C ${lensWidth * 0.3} -15, ${lensWidth + 10} 0, ${lensWidth} ${height * 0.4}
                C ${lensWidth + 2} ${height * 0.75}, ${lensWidth * 0.6} ${height}, ${lensWidth * 0.4} ${height}
                C 5 ${height}, -5 ${height * 0.4}, 0 0
                Z
              `}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinejoin="round"
            />

            {/* Right Flare Lens (Mirror) */}
            <path
              d={`
                M ${width - frameThick} 10
                C ${width - lensWidth * 0.2} -2, ${width - lensWidth} 5, ${width - lensWidth + 5} ${height * 0.3}
                C ${width - lensWidth} ${height * 0.7}, ${width - lensWidth * 0.6} ${height - 5}, ${width - lensWidth * 0.4} ${height - 5}
                C ${width - 5} ${height * 0.9}, ${width} ${height * 0.4}, ${width - frameThick} 10
                Z
              `}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            <path
              d={`
                M ${width} 0
                C ${width - lensWidth * 0.3} -15, ${width - lensWidth - 10} 0, ${width - lensWidth} ${height * 0.4}
                C ${width - lensWidth - 2} ${height * 0.75}, ${width - lensWidth * 0.6} ${height}, ${width - lensWidth * 0.35} ${height}
                C ${width - 5} ${height}, ${width + 5} ${height * 0.4}, ${width} 0
                Z
              `}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
              strokeLinejoin="round"
            />

            {/* Delicate Temple Accents */}
            <path d={`M 2 2 L 12 7`} stroke={model.detailsColor || '#fff'} strokeWidth={2} strokeLinecap="round" />
            <path d={`M ${width - 2} 2 L ${width - 12} 7`} stroke={model.detailsColor || '#fff'} strokeWidth={2} strokeLinecap="round" />

            {/* Bridge */}
            <path
              d={`M ${lensWidth - 5} ${height * 0.35} Q ${width / 2} ${height * 0.2} ${lensWidth + bridgeWidth + 5} ${height * 0.35}`}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
            />
          </g>
        );

      case 'rectangular':
        return (
          <g>
            {/* Left Rectangular Lens */}
            <rect
              x={frameThick}
              y={frameThick}
              width={lensWidth - frameThick * 2}
              height={height - frameThick * 2}
              rx={6}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            {/* Left Outer Lens Frame */}
            <rect
              x={frameThick / 2}
              y={frameThick / 2}
              width={lensWidth - frameThick}
              height={height - frameThick}
              rx={8}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
            />

            {/* Right Rectangular Lens */}
            <rect
              x={lensWidth + bridgeWidth + frameThick}
              y={frameThick}
              width={lensWidth - frameThick * 2}
              height={height - frameThick * 2}
              rx={6}
              fill={model.lensColor}
              opacity={model.lensOpacity}
            />
            {/* Right Outer Lens Frame */}
            <rect
              x={lensWidth + bridgeWidth + frameThick / 2}
              y={frameThick / 2}
              width={lensWidth - frameThick}
              height={height - frameThick}
              rx={8}
              fill="none"
              stroke={model.color}
              strokeWidth={frameThick}
            />

            {/* Solid Straight Bridge */}
            <line
              x1={lensWidth}
              y1={height * 0.35}
              x2={lensWidth + bridgeWidth}
              y2={height * 0.35}
              stroke={model.color}
              strokeWidth={frameThick * 1.1}
            />

            {/* Minimalist metal hinge points */}
            <circle cx={4 + frameThick} cy={height / 2} r={1.5} fill={model.detailsColor || '#ddd'} />
            <circle cx={width - 4 - frameThick} cy={height / 2} r={1.5} fill={model.detailsColor || '#ddd'} />
          </g>
        );

      case 'hexagonal':
        const getHexPoints = (xOffset: number) => {
          const lWidth = lensWidth;
          const h = height;
          // Calculate coordinates for a 6-sided symmetric hexagonal lens bounded by rectangular box
          return `
            ${xOffset + frameThick * 2},${h * 0.25}
            ${xOffset + lWidth / 2},${frameThick}
            ${xOffset + lWidth - frameThick * 2},${h * 0.25}
            ${xOffset + lWidth - frameThick},${h * 0.75}
            ${xOffset + lWidth / 2},${h - frameThick}
            ${xOffset + frameThick},${h * 0.75}
          `;
        };

        const leftHex = getHexPoints(0);
        const rightHex = getHexPoints(lensWidth + bridgeWidth);

        return (
          <g>
            {/* Left Geometric Lens Fill */}
            <polygon points={leftHex} fill={model.lensColor} opacity={model.lensOpacity} />
            {/* Left Frame Border */}
            <polygon points={leftHex} fill="none" stroke={model.color} strokeWidth={frameThick} strokeLinejoin="round" />

            {/* Right Geometric Lens Fill */}
            <polygon points={rightHex} fill={model.lensColor} opacity={model.lensOpacity} />
            {/* Right Frame Border */}
            <polygon points={rightHex} fill="none" stroke={model.color} strokeWidth={frameThick} strokeLinejoin="round" />

            {/* High double bridged aesthetic links */}
            <path
              d={`M ${lensWidth - 4} ${height * 0.3} L ${lensWidth + bridgeWidth + 4} ${height * 0.3}`}
              stroke={model.color}
              strokeWidth={frameThick * 0.8}
            />
          </g>
        );

      default:
        return null;
    }
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: 'drop-shadow(0px 8px 16px rgba(0,0,0,0.45))' }}
    >
      {renderFrames()}
    </svg>
  );
};
