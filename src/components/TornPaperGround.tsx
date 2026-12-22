import React from 'react';
import { THEME } from '../style/theme';

type TornPaperGroundProps = {
  readonly height?: number;
  readonly bottom?: number;
  readonly showDashedLine?: boolean;
  readonly color?: string;
};

export const TornPaperGround: React.FC<TornPaperGroundProps> = ({
  height = 170,
  bottom = 0,
  showDashedLine = true,
  color = THEME.light.groundDark,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom,
        height,
        pointerEvents: 'none',
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1080 170"
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        <path
          d="M0,34 L42,26 L78,38 L126,22 L170,35 L218,20 L268,32 L315,18 L368,33 L424,19 L472,30 L526,15 L580,29 L635,17 L692,31 L744,19 L798,34 L848,21 L905,32 L958,18 L1012,30 L1080,22 L1080,170 L0,170 Z"
          fill={color}
        />
        {showDashedLine ? (
          <line
            x1="20"
            y1="88"
            x2="1060"
            y2="88"
            stroke="#F6F4EE"
            strokeWidth="5"
            strokeDasharray="34 26"
            opacity="0.7"
          />
        ) : null}
      </svg>
    </div>
  );
};
