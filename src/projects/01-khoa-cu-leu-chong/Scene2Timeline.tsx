import React from 'react';
import { Audio } from '@remotion/media';
import { Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import {
  KineticNumber,
  NewspaperClipping,
  PaperCanvas,
  PaperRipReveal,
  ParallaxLayer,
  PolaroidCard,
  TapeBadge,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCameraStage,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { paperPopTransform } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/01-khoa-cu-leu-chong/images';
const SFX = 'shared/sfx';

export const Scene2Timeline: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fScroll = at(0.11);
  const fPhoto = at(0.22);
  const fM0 = at(0.42);
  const fM1 = at(0.57);
  const fM2 = at(0.71);

  const heroPop = paperPopTransform(frame, 0);
  const pathDraw = interpolate(frame, [fM0, fM2 + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile(`${SFX}/paper-crinkle.wav`)} from={0} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fScroll} volume={0.24} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fPhoto} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fM0} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rustle-3.wav`)} from={fM1} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fM2} volume={0.3} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.06}
        panX={[-6, 10]}
        panY={[12, -16]}
      >
        <ParallaxLayer depth={0.4}>
          <VoxAccentBlob
            size={320}
            startFrame={0}
            showTicks={true}
            seed={28}
            style={{ position: 'absolute', left: 330, top: 248 }}
          />
        </ParallaxLayer>

        {/* Top Tape Badge */}
        <div
          style={{
            position: 'absolute',
            top: SAFE_9X16.top,
            right: SAFE_9X16.right,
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

        {/* Hero 844 NĂM */}
        <div
          style={{
            position: 'absolute',
            top: 256,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            textAlign: 'center',
            opacity: heroPop.opacity,
            scale: `${heroPop.scaleX} ${heroPop.scaleY}`,
          }}
        >
          <VoxCutout
            src={`${IMG}/cutout_brush_scroll.png`}
            width={195}
            height={165}
            startFrame={fScroll}
            rotateDeg={-10}
            seed={44}
            style={{ position: 'absolute', left: -8, top: 20 }}
          />

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 25,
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
              gap: 16,
            }}
          >
            <KineticNumber
              from={400}
              to={844}
              startFrame={0}
              countDurationFrames={22}
              useDots={false}
              fontFamily={FONTS.display}
              fontSize={148}
              color={THEME.archive.archiveInk}
            />
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 76,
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
              fontSize: 48,
              fontStyle: 'italic',
              fontWeight: 800,
              color: THEME.archive.archiveInk,
            }}
          >
            1075 — 1919
            <VoxAnnotation
              variant="dashed-underline"
              width={290}
              height={24}
              startFrame={8}
              color={THEME.archive.archiveCrimson}
              strokeWidth={6}
              style={{ position: 'absolute', left: -8, bottom: -14 }}
            />
          </div>
        </div>

        {/* Archival Khuê Văn Các photo ripping open mid-frame */}
        <div
          style={{
            position: 'absolute',
            left: 196,
            top: 526,
          }}
        >
          <PaperRipReveal direction="left" startFrame={fPhoto} ripDuration={12}>
            <PolaroidCard
              imageSrc={`${IMG}/scene2_quoc_tu_giam.jpg`}
              caption="Khuê Văn Các · Văn Miếu – Quốc Tử Giám"
              captionFontFamily={FONTS.mono}
              width={620}
              imageHeight={320}
              rotateDeg={1.8}
              startFrame={0}
              seed={19}
            />
          </PaperRipReveal>
        </div>

        {/* Hand-drawn curved timeline connecting staggered newspaper clippings */}
        {frame >= fM0 ? (
          <svg
            width={1080}
            height={1920}
            viewBox="0 0 1080 1920"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <path
              d="M 270 985 C 460 1020, 620 1045, 710 1120 C 760 1170, 560 1255, 490 1295"
              fill="none"
              stroke={THEME.archive.archiveCrimson}
              strokeWidth={6}
              strokeDasharray="16 10"
              strokeLinecap="round"
              pathLength={1}
              style={{
                strokeDashoffset: 1 - pathDraw,
              }}
            />
          </svg>
        ) : null}

        {/* Staggered asymmetric newspaper clippings (NO 3 stacked web cards!) */}
        <div style={{ position: 'absolute', left: 56, top: 942, width: 560 }}>
          <PaperRipReveal direction="right" startFrame={fM0} ripDuration={12}>
            <NewspaperClipping
              masthead="MỐC 1075"
              headline="Khoa thi đầu tiên"
              body="Triều Lý Nhân Tông · Lê Văn Thịnh đỗ đầu"
              accentColor={THEME.vox.tealOnPaper}
              seed={0}
              rotateDeg={-2.4}
              showTape={true}
            />
          </PaperRipReveal>
        </div>

        <div style={{ position: 'absolute', left: 416, top: 1094, width: 525 }}>
          <PaperRipReveal direction="left" startFrame={fM1} ripDuration={12}>
            <NewspaperClipping
              masthead="MỐC 1076"
              headline="Lập Quốc Tử Giám"
              body="Trường đại học đầu tiên của Việt Nam"
              accentColor={THEME.archive.archiveInk}
              seed={1}
              rotateDeg={2.1}
            />
          </PaperRipReveal>
        </div>

        <div style={{ position: 'absolute', left: 108, top: 1246, width: 690 }}>
          <PaperRipReveal direction="up" startFrame={fM2} ripDuration={12}>
            <NewspaperClipping
              masthead="MỐC 1919 · KỲ MÙI"
              headline="Khoa thi Hội cuối cùng"
              body="Triều Khải Định tại Huế · 7 Tiến sĩ, 16 Phó bảng"
              accentColor={THEME.vox.stickerWhite}
              variant="crimson"
              seed={2}
              rotateDeg={-1.1}
              showTape={true}
            />
          </PaperRipReveal>
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
