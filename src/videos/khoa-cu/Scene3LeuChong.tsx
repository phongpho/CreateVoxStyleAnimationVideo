import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  PaperCanvas,
  PaperStripLabel,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { paperPopTransform, posterizeFrame } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const PROP_TAGS = [
  { text: 'Lều tre', ratio: 0.14, left: 20, top: 82, rot: -6 },
  { text: 'Chõng ngồi', ratio: 0.25, right: 16, top: 108, rot: 5 },
  { text: 'Cơm nắm', ratio: 0.36, right: 26, top: 280, rot: -4 },
] as const;

const GATES = [
  {
    step: '01',
    name: 'THI HƯƠNG',
    desc: 'Cấp vùng · Đỗ Tú tài, Cử nhân',
    color: '#6C5840',
    ratio: 0.50,
    rot: -1.0,
  },
  {
    step: '02',
    name: 'THI HỘI',
    desc: 'Kinh đô · Chọn sĩ tử vào cung',
    color: THEME.archive.woodcutOchre,
    ratio: 0.65,
    rot: 1.1,
  },
  {
    step: '03',
    name: 'THI ĐÌNH',
    desc: 'Vua trực tiếp ra đề · Xếp Tiến sĩ',
    color: THEME.archive.archiveCrimson,
    ratio: 0.78,
    rot: -0.9,
  },
] as const;

export const Scene3LeuChong: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  // Subtle stepped stop-motion walking bob on the scholar cutout
  const walkStep = posterizeFrame(frame, 30, 8);
  const walkBobY = Math.sin(walkStep * 0.5) * 4;

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile('sfx/paper-crinkle.wav')} from={0} volume={0.3} />
      <Audio src={staticFile('sfx/paper-rustle-1.wav')} from={at(0.14)} volume={0.22} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={at(0.25)} volume={0.22} />
      <Audio src={staticFile('sfx/paper-rustle-3.wav')} from={at(0.36)} volume={0.22} />
      <Audio src={staticFile('sfx/paper-rustle-1.wav')} from={at(0.50)} volume={0.26} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={at(0.65)} volume={0.26} />
      <Audio src={staticFile('sfx/paper-slap.wav')} from={at(0.78)} volume={0.32} />
      <Audio src={staticFile('sfx/marker-scribble.wav')} from={at(0.45)} volume={0.22} />

      {/* Yellow Vox disc behind scholar */}
      <VoxAccentBlob
        size={430}
        startFrame={0}
        showTicks={true}
        seed={31}
        style={{ position: 'absolute', left: 280, top: 318 }}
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
        <PaperStripLabel
          text="HÀNH TRANG LỀU CHÕNG"
          fontFamily={FONTS.display}
          fontSize={52}
          bgColor={THEME.archive.archiveInk}
          textColor={THEME.archive.creamOnWood}
          startFrame={0}
          rotateDeg={-1.4}
          padding="10px 34px"
        />

        {/* Scholar stage with popping prop labels & mini tent */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 830,
            height: 490,
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <VoxCutout
            src="images/scene3_leu_chong.png"
            width={460}
            height={460}
            startFrame={0}
            seed={33}
            style={{ transform: `translateY(${walkBobY}px)` }}
          />

          {/* Mini bamboo tent sticker popping on left */}
          <VoxCutout
            src="images/cutout_bamboo_tent.png"
            width={190}
            height={140}
            startFrame={at(0.18)}
            rotateDeg={-8}
            seed={48}
            style={{ position: 'absolute', left: 8, bottom: 26 }}
          />

          {/* Popping item tags */}
          {PROP_TAGS.map((tag) => {
            const tf = at(tag.ratio);
            return (
              <div
                key={tag.text}
                style={{
                  position: 'absolute',
                  top: tag.top,
                  left: 'left' in tag ? tag.left : undefined,
                  right: 'right' in tag ? tag.right : undefined,
                }}
              >
                <PaperStripLabel
                  text={tag.text}
                  fontFamily={FONTS.mono}
                  fontSize={28}
                  bgColor={THEME.vox.highlighter}
                  textColor={THEME.archive.archiveInk}
                  startFrame={tf}
                  rotateDeg={tag.rot}
                  padding="8px 20px"
                />
              </div>
            );
          })}

          {/* Curved red arrow down to 3 gates */}
          <VoxAnnotation
            variant="arrow"
            width={110}
            height={78}
            startFrame={at(0.45)}
            strokeWidth={6}
            style={{ position: 'absolute', right: 86, bottom: -26 }}
          />
        </div>

        {/* 3 exam gates */}
        <div
          style={{
            width: '100%',
            maxWidth: 800,
            marginTop: 22,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {GATES.map((g, idx) => {
            const gf = at(g.ratio);
            if (frame < gf) {
              return null;
            }
            const pop = paperPopTransform(frame - gf, g.rot);
            return (
              <div
                key={g.step}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 22,
                  backgroundColor: THEME.vox.cardCream,
                  border: `2px solid ${THEME.archive.parchmentEdge}`,
                  borderLeft: `12px solid ${g.color}`,
                  borderRadius: 6,
                  padding: '20px 26px',
                  boxShadow: '4px 8px 16px rgba(24, 16, 8, 0.20)',
                  opacity: pop.opacity,
                  scale: `${pop.scaleX} ${pop.scaleY}`,
                  translate: `0px ${pop.translateY}px`,
                  rotate: `${pop.rotate}deg`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.serif,
                    fontSize: 52,
                    fontWeight: 800,
                    color: g.color,
                    minWidth: 74,
                    lineHeight: 1,
                  }}
                >
                  {g.step}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 44,
                      fontWeight: 700,
                      color: THEME.archive.archiveInk,
                      lineHeight: 1.05,
                    }}
                  >
                    {g.name}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: FONTS.ui,
                      fontSize: 27,
                      fontWeight: 600,
                      color: '#3F352A',
                    }}
                  >
                    {g.desc}
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 40,
                    color: g.color,
                  }}
                >
                  {idx < 2 ? '↓' : '★'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PaperCanvas>
  );
};
