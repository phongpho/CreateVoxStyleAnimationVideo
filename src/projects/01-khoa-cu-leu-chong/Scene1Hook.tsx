import React from 'react';
import { Audio } from '@remotion/media';
import { interpolate, staticFile, useCurrentFrame } from 'remotion';
import {
  KineticNumber,
  PaperCanvas,
  PaperRipReveal,
  PaperStripLabel,
  ParallaxLayer,
  PolaroidCard,
  RedStamp,
  TornPaperSheet,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCameraStage,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/01-khoa-cu-leu-chong/images';
const SFX = 'shared/sfx';

export const Scene1Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fYear = at(0.22);
  const fTent = at(0.36);
  const fRatio = at(0.48);
  const fCircle = at(0.64);
  const fStamp = at(0.74);

  const barRatio = interpolate(frame, [fRatio + 4, fRatio + 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fYear} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fTent} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fRatio} volume={0.3} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fCircle} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.34} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fStamp} volume={0.2} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.055}
        panX={[6, -10]}
        panY={[8, -12]}
      >
        <ParallaxLayer depth={0.45}>
          <VoxAccentBlob
            size={480}
            startFrame={0}
            showTicks={true}
            seed={14}
            style={{ position: 'absolute', left: 260, top: 300 }}
          />
        </ParallaxLayer>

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
          {/* Hook banner immediately visible */}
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

          {/* Hero archival photo tearing open from left -> right */}
          <div style={{ position: 'relative', marginTop: 34 }}>
            <PaperRipReveal direction="right" startFrame={2} ripDuration={12}>
              <PolaroidCard
                imageSrc={`${IMG}/scene1_namdinh_1897.jpg`}
                caption="Trường thi Hương Đinh Dậu · 1897"
                captionFontFamily={FONTS.mono}
                width={760}
                imageHeight={468}
                rotateDeg={-1.6}
                startFrame={0}
                seed={11}
              />
            </PaperRipReveal>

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

            <VoxCutout
              src={`${IMG}/cutout_bamboo_tent.png`}
              width={185}
              height={136}
              startFrame={fTent}
              rotateDeg={-7}
              seed={21}
              style={{ position: 'absolute', left: -56, bottom: -68 }}
            />
          </div>

          {/* Torn-paper comparison strip ripping open */}
          <div style={{ width: '100%', maxWidth: 800, marginTop: 68 }}>
            <PaperRipReveal direction="left" startFrame={fRatio} ripDuration={12}>
              <TornPaperSheet
                variant="cream"
                seed={1}
                rotateDeg={-0.8}
                showTape={true}
                padding="22px 32px"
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

                  <div
                    style={{
                      position: 'relative',
                      textAlign: 'right',
                      paddingRight: 16,
                    }}
                  >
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
                    height: 15,
                    width: '100%',
                    backgroundColor: 'rgba(24,21,18,0.14)',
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
              </TornPaperSheet>
            </PaperRipReveal>
          </div>

          <RedStamp
            text="TỈ LỆ ĐỖ 0,8%"
            fontFamily={FONTS.display}
            fontSize={44}
            startFrame={fStamp}
            rotateDeg={-6}
            style={{ marginTop: 28 }}
          />
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
