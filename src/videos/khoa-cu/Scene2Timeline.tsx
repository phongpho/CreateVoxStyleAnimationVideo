import React from 'react';
import { Audio } from '@remotion/media';
import { Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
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

const MILESTONES = [
  {
    year: '1075',
    title: 'Khoa thi Nho học đầu tiên',
    detail: 'Triều Lý Nhân Tông · Lê Văn Thịnh đỗ đầu',
    ratio: 0.36,
    accent: THEME.vox.tealOnPaper,
    rot: -1.1,
  },
  {
    year: '1076',
    title: 'Lập Quốc Tử Giám',
    detail: 'Trường đại học đầu tiên của Việt Nam',
    ratio: 0.54,
    accent: THEME.archive.archiveInk,
    rot: 0.9,
  },
  {
    year: '1919',
    title: 'Khoa thi Hội cuối cùng',
    detail: 'Triều Khải Định · 7 Tiến sĩ, 16 Phó bảng',
    ratio: 0.70,
    accent: THEME.archive.archiveCrimson,
    rot: -0.8,
  },
] as const;

export const Scene2Timeline: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fScroll = at(0.12);
  const fArrow = at(0.24);
  const fM0 = at(MILESTONES[0].ratio);
  const fM1 = at(MILESTONES[1].ratio);
  const fM2 = at(MILESTONES[2].ratio);

  const heroPop = paperPopTransform(frame, 0);
  // Spine grows strictly as milestones enter (no empty gray bar at start!)
  const spineProgress = interpolate(frame, [fM0, fM2 + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile('sfx/paper-crinkle.wav')} from={0} volume={0.3} />
      <Audio src={staticFile('sfx/paper-rustle-1.wav')} from={fScroll} volume={0.26} />
      <Audio src={staticFile('sfx/marker-scribble.wav')} from={fArrow} volume={0.24} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={fM0} volume={0.26} />
      <Audio src={staticFile('sfx/paper-rustle-3.wav')} from={fM1} volume={0.26} />
      <Audio src={staticFile('sfx/paper-slap.wav')} from={fM2} volume={0.3} />

      {/* Yellow Vox disc behind 844 NĂM hero */}
      <VoxAccentBlob
        size={340}
        startFrame={0}
        showTicks={true}
        seed={28}
        style={{ position: 'absolute', left: 325, top: 270 }}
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
        {/* Safe top tape badge */}
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            marginBottom: 14,
          }}
        >
          <TapeBadge
            text="KHOA CỬ VIỆT NAM"
            fontFamily={FONTS.display}
            startFrame={0}
            color="rgba(24, 21, 18, 0.88)"
            textColor={THEME.archive.creamOnWood}
          />
        </div>

        {/* Hero 844 NĂM appearing TOGETHER from frame 0 */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            textAlign: 'center',
            opacity: heroPop.opacity,
            scale: `${heroPop.scaleX} ${heroPop.scaleY}`,
            translate: `0px ${heroPop.translateY}px`,
          }}
        >
          {/* Secondary cutout scroll prop beside hero */}
          <VoxCutout
            src="images/cutout_brush_scroll.png"
            width={220}
            height={190}
            startFrame={fScroll}
            rotateDeg={-10}
            seed={44}
            style={{ position: 'absolute', left: -12, top: 24 }}
          />

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 27,
              fontWeight: 700,
              color: THEME.archive.archiveInk,
              letterSpacing: '0.1em',
            }}
          >
            KÉO DÀI SUỐT
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'center',
              gap: 18,
              marginTop: 4,
            }}
          >
            <KineticNumber
              from={400}
              to={844}
              startFrame={0}
              countDurationFrames={22}
              useDots={false}
              fontFamily={FONTS.display}
              fontSize={164}
              color={THEME.archive.archiveInk}
            />
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 84,
                fontWeight: 700,
                color: THEME.archive.archiveCrimson,
              }}
            >
              NĂM
            </span>
          </div>
          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              fontFamily: FONTS.serif,
              fontSize: 54,
              fontStyle: 'italic',
              fontWeight: 800,
              color: THEME.archive.archiveInk,
            }}
          >
            1075 — 1919
            <VoxAnnotation
              variant="dashed-underline"
              width={320}
              height={28}
              startFrame={10}
              color={THEME.archive.archiveCrimson}
              strokeWidth={7}
              style={{ position: 'absolute', left: -10, bottom: -16 }}
            />
          </div>

          {/* Curved red marker arrow guiding eye down to timeline */}
          <VoxAnnotation
            variant="arrow"
            width={130}
            height={90}
            startFrame={fArrow}
            strokeWidth={6}
            flipX={true}
            style={{ position: 'absolute', right: 34, bottom: -68 }}
          />
        </div>

        {/* Vertical Timeline — only grows as cards enter */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 800,
            marginTop: 84,
            paddingLeft: 82,
            display: 'flex',
            flexDirection: 'column',
            gap: 36,
          }}
        >
          {frame >= fM0 ? (
            <div
              style={{
                position: 'absolute',
                left: 34,
                top: 26,
                height: `${spineProgress * 82}%`,
                width: 8,
                backgroundColor: THEME.archive.archiveCrimson,
                borderRadius: 4,
              }}
            />
          ) : null}

          {MILESTONES.map((m) => {
            const mf = at(m.ratio);
            if (frame < mf) {
              return null;
            }
            const pop = paperPopTransform(frame - mf, m.rot);
            return (
              <div
                key={m.year}
                style={{
                  position: 'relative',
                  opacity: pop.opacity,
                  scale: `${pop.scaleX} ${pop.scaleY}`,
                  translate: `0px ${pop.translateY}px`,
                  rotate: `${pop.rotate}deg`,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: -62,
                    top: 24,
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: m.accent,
                    border: `4px solid ${THEME.vox.stickerWhite}`,
                    boxShadow: '0 3px 8px rgba(0,0,0,0.22)',
                  }}
                />
                <div
                  style={{
                    backgroundColor: THEME.vox.cardCream,
                    border: `2px solid ${THEME.archive.parchmentEdge}`,
                    borderLeft: `12px solid ${m.accent}`,
                    borderRadius: 6,
                    padding: '22px 26px',
                    boxShadow: '5px 9px 18px rgba(24,16,8,0.18)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                    <span
                      style={{
                        fontFamily: FONTS.serif,
                        fontSize: 52,
                        fontWeight: 800,
                        color: m.accent,
                        lineHeight: 1,
                      }}
                    >
                      {m.year}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 36,
                        fontWeight: 700,
                        color: THEME.archive.archiveInk,
                        textTransform: 'uppercase',
                      }}
                    >
                      {m.title}
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: FONTS.ui,
                      fontSize: 27,
                      fontWeight: 600,
                      color: '#3F352A',
                    }}
                  >
                    {m.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PaperCanvas>
  );
};
