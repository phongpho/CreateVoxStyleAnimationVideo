import React from 'react';
import { Audio } from '@remotion/media';
import { interpolate, staticFile, useCurrentFrame } from 'remotion';
import {
  KineticNumber,
  PaperCanvas,
  TapeBadge,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { paperPopTransform } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

type StatCardProps = {
  readonly label: string;
  readonly sub: string;
  readonly value: number;
  readonly barPct: number;
  readonly color: string;
  readonly startFrame: number;
  readonly highlighted?: boolean;
  readonly rotateDeg?: number;
};

const StatCard: React.FC<StatCardProps> = ({
  label,
  sub,
  value,
  barPct,
  color,
  startFrame,
  highlighted = false,
  rotateDeg = 0,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return null;
  }
  const pop = paperPopTransform(frame - startFrame, rotateDeg);
  const barGrow = interpolate(frame, [startFrame + 6, startFrame + 28], [0, barPct], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        backgroundColor: highlighted ? THEME.archive.archiveCrimson : THEME.vox.cardCream,
        color: highlighted ? THEME.vox.stickerWhite : THEME.archive.archiveInk,
        border: highlighted
          ? `3px solid ${THEME.archive.archiveInk}`
          : `2px solid ${THEME.archive.parchmentEdge}`,
        borderLeft: highlighted ? undefined : `12px solid ${color}`,
        borderRadius: 8,
        padding: '24px 30px',
        boxShadow: highlighted
          ? '6px 12px 22px rgba(166, 43, 32, 0.28)'
          : '4px 8px 16px rgba(24, 16, 8, 0.18)',
        opacity: pop.opacity,
        scale: `${pop.scaleX} ${pop.scaleY}`,
        translate: `0px ${pop.translateY}px`,
        rotate: `${pop.rotate}deg`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 18,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: '0.02em',
              textTransform: 'uppercase',
            }}
          >
            {label}
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONTS.ui,
              fontSize: 24,
              fontWeight: 600,
              opacity: highlighted ? 0.94 : 0.78,
            }}
          >
            {sub}
          </div>
        </div>
        <KineticNumber
          from={0}
          to={value}
          startFrame={startFrame}
          countDurationFrames={24}
          fontFamily={FONTS.display}
          fontSize={highlighted ? 112 : 94}
          color={highlighted ? THEME.vox.highlighter : color}
        />
      </div>

      <div
        style={{
          marginTop: 16,
          height: 16,
          width: '100%',
          backgroundColor: highlighted
            ? 'rgba(250,247,240,0.26)'
            : 'rgba(24,21,18,0.12)',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.max(4, barGrow)}%`,
            backgroundColor: highlighted ? THEME.vox.highlighter : color,
            borderRadius: 8,
          }}
        />
      </div>
    </div>
  );
};

export const Scene5StatsVox: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const f1 = at(0.22);
  const f2 = at(0.44);
  const f3 = at(0.66);
  const fHat = at(0.72);
  const fCircle = at(0.78);
  const heroPop = paperPopTransform(frame, 0);

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile('sfx/paper-crinkle.wav')} from={0} volume={0.3} />
      <Audio src={staticFile('sfx/paper-rustle-1.wav')} from={f1} volume={0.26} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={f2} volume={0.26} />
      <Audio src={staticFile('sfx/paper-slap.wav')} from={f3} volume={0.34} />
      <Audio src={staticFile('sfx/dramatic-boomer.wav')} from={f3} volume={0.22} />
      <Audio src={staticFile('sfx/paper-rustle-3.wav')} from={fHat} volume={0.24} />
      <Audio src={staticFile('sfx/marker-scribble.wav')} from={fCircle} volume={0.24} />

      {/* Yellow Vox accent blob behind header */}
      <VoxAccentBlob
        size={260}
        startFrame={0}
        showTicks={true}
        seed={66}
        style={{ position: 'absolute', left: 370, top: 242 }}
      />

      <div
        style={{
          position: 'absolute',
          top: SAFE_9X16.top,
          left: SAFE_9X16.left,
          right: SAFE_9X16.right,
          bottom: SAFE_9X16.bottom,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: 18,
          }}
        >
          <TapeBadge
            text="THỐNG KÊ · 844 NĂM"
            fontFamily={FONTS.display}
            startFrame={0}
            color="rgba(24,21,18,0.88)"
            textColor={THEME.archive.creamOnWood}
          />
        </div>

        {/* Immediate bold header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: 38,
            opacity: heroPop.opacity,
            scale: `${heroPop.scaleX} ${heroPop.scaleY}`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 70,
              fontWeight: 700,
              color: THEME.archive.archiveInk,
              lineHeight: 1.04,
            }}
          >
            GẦN 9 THẾ KỶ
          </div>
          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              marginTop: 8,
              backgroundColor: THEME.vox.highlighter,
              padding: '4px 20px 8px 20px',
              rotate: '-1deg',
              fontFamily: FONTS.serif,
              fontSize: 44,
              fontStyle: 'italic',
              fontWeight: 800,
              color: THEME.archive.archiveInk,
            }}
          >
            Toàn bộ nền khoa bảng
            <VoxAnnotation
              variant="dashed-underline"
              width={410}
              height={24}
              startFrame={8}
              color={THEME.archive.archiveCrimson}
              strokeWidth={6}
              style={{ position: 'absolute', left: 12, bottom: -14 }}
            />
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 810,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <StatCard
            label="KHOA ĐẠI KHOA"
            sub="Từ 1075 (Lý) đến 1919 (Nguyễn)"
            value={185}
            barPct={24}
            color={THEME.archive.archiveInk}
            startFrame={f1}
            rotateDeg={-0.8}
          />
          <StatCard
            label="VỊ ĐẠI KHOA"
            sub="Bảng nhãn 48 · Thám hoa 76 · Tiến sĩ 2.462 · Phó bảng 266"
            value={2898}
            barPct={96}
            color={THEME.vox.tealOnPaper}
            startFrame={f2}
            rotateDeg={0.7}
          />
          <div style={{ position: 'relative' }}>
            <StatCard
              label="TRẠNG NGUYÊN"
              sub="Vị cuối cùng: Trịnh Tuệ (năm 1736)"
              value={46}
              barPct={6}
              color={THEME.archive.archiveCrimson}
              startFrame={f3}
              highlighted={true}
              rotateDeg={-1.0}
            />
            {/* Imperial doctoral hat cutout popping above card, clear of 46 circle */}
            <VoxCutout
              src="images/cutout_imperial_hat.png"
              width={195}
              height={106}
              startFrame={fHat}
              rotateDeg={-6}
              seed={77}
              style={{ position: 'absolute', right: 122, top: -68 }}
            />
            {/* Red marker circle emphasizing 46 */}
            <VoxAnnotation
              variant="circle"
              width={168}
              height={128}
              startFrame={fCircle}
              color={THEME.vox.stickerWhite}
              strokeWidth={7}
              style={{ position: 'absolute', right: 8, top: 18 }}
            />
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 18,
            left: 0,
            right: 0,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: '#4F4437',
            textAlign: 'center',
          }}
        >
          Nguồn: Các nhà khoa bảng Việt Nam (1075–1919) · Viện Hán Nôm
        </div>
      </div>
    </PaperCanvas>
  );
};
