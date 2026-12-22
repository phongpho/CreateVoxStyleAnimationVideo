import React from 'react';
import { Audio } from '@remotion/media';
import {
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  KineticNumber,
  PaperCanvas,
  PaperStripLabel,
  PolaroidCard,
  RedStamp,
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

export const Scene1Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fYear = at(0.22);
  const fTent = at(0.36);
  const fRatio = at(0.48);
  const fCircle = at(0.63);
  const fStamp = at(0.74);

  const ratioPop = paperPopTransform(frame - fRatio, -0.8);
  const barRatio = interpolate(frame, [fRatio + 4, fRatio + 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile('sfx/paper-crinkle.wav')} from={0} volume={0.3} />
      <Audio src={staticFile('sfx/paper-rustle-1.wav')} from={fYear} volume={0.26} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={fTent} volume={0.26} />
      <Audio src={staticFile('sfx/paper-rustle-3.wav')} from={fRatio} volume={0.28} />
      <Audio src={staticFile('sfx/marker-scribble.wav')} from={fCircle} volume={0.26} />
      <Audio src={staticFile('sfx/paper-slap.wav')} from={fStamp} volume={0.32} />
      <Audio src={staticFile('sfx/dramatic-boomer.wav')} from={fStamp} volume={0.2} />

      {/* Yellow Vox accent disc immediately behind hero Polaroid */}
      <VoxAccentBlob
        size={480}
        startFrame={0}
        showTicks={true}
        seed={14}
        style={{ position: 'absolute', left: 260, top: 310 }}
      />

      <div
        style={{
          position: 'absolute',
          top: SAFE_9X16.top - 6,
          left: SAFE_9X16.left,
          right: SAFE_9X16.right,
          bottom: SAFE_9X16.bottom,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Immediate bold hook strip (frame 0) */}
        <PaperStripLabel
          text="THI ĐẠI HỌC BÂY GIỜ ĐÃ GẮT?"
          fontFamily={FONTS.display}
          fontSize={44}
          bgColor={THEME.archive.archiveInk}
          textColor={THEME.archive.creamOnWood}
          startFrame={0}
          rotateDeg={-1.2}
          padding="10px 28px"
        />

        {/* Hero Polaroid immediately visible at frame 2 */}
        <div style={{ position: 'relative', marginTop: 34 }}>
          <PolaroidCard
            imageSrc="images/scene1_namdinh_1897.jpg"
            caption="Trường thi Hương Đinh Dậu · 1897"
            captionFontFamily={FONTS.mono}
            width={760}
            imageHeight={470}
            rotateDeg={-1.8}
            startFrame={2}
            seed={11}
          />

          {/* Overlapping torn year strip */}
          <div style={{ position: 'absolute', top: -24, right: -16 }}>
            <PaperStripLabel
              text="NAM ĐỊNH · 1897"
              fontFamily={FONTS.serif}
              fontSize={42}
              fontWeight={800}
              bgColor={THEME.vox.cardCream}
              textColor={THEME.archive.archiveCrimson}
              startFrame={fYear}
              rotateDeg={3.5}
              padding="8px 24px"
            />
          </div>

          {/* Secondary piece-by-piece cutout sticker overlapping bottom-left safely clear of caption */}
          <VoxCutout
            src="images/cutout_bamboo_tent.png"
            width={185}
            height={136}
            startFrame={fTent}
            rotateDeg={-7}
            seed={21}
            style={{ position: 'absolute', left: -56, bottom: -68 }}
          />
        </div>

        {/* Contrast stat strip */}
        {frame >= fRatio ? (
          <div
            style={{
              position: 'relative',
              marginTop: 66,
              width: '100%',
              maxWidth: 790,
              backgroundColor: THEME.vox.cardCream,
              border: `2.5px solid ${THEME.archive.parchmentEdge}`,
              borderRadius: 6,
              padding: '20px 30px',
              boxShadow: '5px 10px 20px rgba(24,16,8,0.22)',
              opacity: ratioPop.opacity,
              scale: `${ratioPop.scaleX} ${ratioPop.scaleY}`,
              rotate: `${ratioPop.rotate}deg`,
              translate: `0px ${ratioPop.translateY}px`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 23,
                    fontWeight: 700,
                    color: THEME.archive.archiveInk,
                    opacity: 0.78,
                  }}
                >
                  SĨ TỬ DỰ THI
                </div>
                <KineticNumber
                  from={0}
                  to={10000}
                  startFrame={fRatio}
                  countDurationFrames={24}
                  fontFamily={FONTS.display}
                  fontSize={88}
                  color={THEME.archive.archiveInk}
                />
              </div>

              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 58,
                  fontWeight: 700,
                  color: THEME.archive.archiveCrimson,
                }}
              >
                →
              </div>

              <div style={{ position: 'relative', textAlign: 'right', paddingRight: 16 }}>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 23,
                    fontWeight: 700,
                    color: THEME.archive.archiveCrimson,
                  }}
                >
                  LẤY CỬ NHÂN
                </div>
                <KineticNumber
                  from={0}
                  to={80}
                  startFrame={fRatio + 6}
                  countDurationFrames={18}
                  fontFamily={FONTS.display}
                  fontSize={88}
                  color={THEME.archive.archiveCrimson}
                />
                {/* Hand-drawn red marker circle around 80 */}
                <VoxAnnotation
                  variant="circle"
                  width={164}
                  height={118}
                  startFrame={fCircle}
                  strokeWidth={7}
                  style={{ position: 'absolute', right: -12, top: 18 }}
                />
              </div>
            </div>

            <div
              style={{
                marginTop: 14,
                height: 16,
                width: '100%',
                backgroundColor: 'rgba(24,21,18,0.14)',
                borderRadius: 4,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: `${barRatio * 100}%`,
                  height: '100%',
                  backgroundColor: '#7A6852',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 14,
                  backgroundColor: THEME.archive.archiveCrimson,
                }}
              />
            </div>
          </div>
        ) : null}

        <RedStamp
          text="TỈ LỆ ĐỖ 0,8%"
          fontFamily={FONTS.display}
          fontSize={44}
          startFrame={fStamp}
          rotateDeg={-6}
          style={{ marginTop: 28 }}
        />
      </div>
    </PaperCanvas>
  );
};
