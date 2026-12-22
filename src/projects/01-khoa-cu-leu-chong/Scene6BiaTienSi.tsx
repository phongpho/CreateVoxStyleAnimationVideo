import React from 'react';
import { Audio } from '@remotion/media';
import { Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import {
  PaperCanvas,
  PaperRipReveal,
  PaperStripLabel,
  ParallaxLayer,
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

export const Scene6BiaTienSi: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fHat = at(0.18);
  const fStamp = at(0.36);
  const fArrow = at(0.48);
  const fQuote = at(0.54);

  const highlightSweep = interpolate(frame, [fQuote + 6, fQuote + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fHat} volume={0.25} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.3} />
      <Audio src={staticFile(`${SFX}/ding.wav`)} from={fStamp} volume={0.18} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fArrow} volume={0.24} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fQuote} volume={0.3} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.065}
        panX={[4, -8]}
        panY={[8, -14]}
      >
        <ParallaxLayer depth={0.4}>
          <VoxAccentBlob
            size={480}
            startFrame={0}
            showTicks={true}
            seed={92}
            style={{ position: 'absolute', left: 262, top: 375 }}
          />
        </ParallaxLayer>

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
            text="82 BIA TIẾN SĨ · VĂN MIẾU"
            fontFamily={FONTS.display}
            fontSize={50}
            bgColor={THEME.archive.archiveInk}
            textColor={THEME.archive.creamOnWood}
            startFrame={0}
            rotateDeg={-1.2}
            padding="10px 30px"
          />

          <div
            style={{
              marginTop: 10,
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: THEME.archive.archiveInk,
              opacity: 0.88,
            }}
          >
            Vinh quy bái tổ · Khắc tên lưu danh (1442–1779)
          </div>

          <div
            style={{
              position: 'relative',
              marginTop: 14,
              width: 610,
              height: 660,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PaperRipReveal direction="up" startFrame={0} ripDuration={12}>
              <VoxCutout
                src={`${IMG}/scene6_bia_van_mieu.png`}
                width={560}
                height={640}
                startFrame={0}
                seed={99}
              />
            </PaperRipReveal>

            <VoxCutout
              src={`${IMG}/cutout_imperial_hat.png`}
              width={215}
              height={118}
              startFrame={fHat}
              rotateDeg={-11}
              seed={81}
              style={{ position: 'absolute', left: -88, top: 150 }}
            />

            <RedStamp
              text="UNESCO 2010"
              fontFamily={FONTS.display}
              fontSize={38}
              startFrame={fStamp}
              rotateDeg={8}
              style={{ position: 'absolute', right: -46, top: 52 }}
            />

            <VoxAnnotation
              variant="arrow"
              width={110}
              height={88}
              startFrame={fArrow}
              flipX={true}
              strokeWidth={6}
              style={{ position: 'absolute', left: 10, bottom: -22 }}
            />
          </div>

          {/* Torn manuscript quote card */}
          <div style={{ marginTop: 12, width: '100%', maxWidth: 820 }}>
            <PaperRipReveal direction="left" startFrame={fQuote} ripDuration={12}>
              <TornPaperSheet
                variant="cream"
                seed={2}
                rotateDeg={-0.8}
                showTape={true}
                padding="26px 32px"
              >
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      position: 'relative',
                      display: 'inline-block',
                      padding: '4px 16px 8px 16px',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: '8px 0px 4px 0px',
                        backgroundColor: THEME.vox.highlighter,
                        transformOrigin: 'left center',
                        transform: `scaleX(${highlightSweep})`,
                        opacity: 0.9,
                      }}
                    />
                    <span
                      style={{
                        position: 'relative',
                        fontFamily: FONTS.serif,
                        fontSize: 45,
                        fontStyle: 'italic',
                        fontWeight: 800,
                        color: THEME.archive.archiveInk,
                        lineHeight: 1.16,
                      }}
                    >
                      “Hiền tài là nguyên khí quốc gia”
                    </span>
                  </div>
                  <VoxAnnotation
                    variant="dashed-underline"
                    width={660}
                    height={22}
                    startFrame={fQuote + 14}
                    color={THEME.archive.archiveCrimson}
                    strokeWidth={6}
                    style={{ margin: '6px auto 0 auto' }}
                  />
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: FONTS.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: THEME.archive.archiveCrimson,
                    }}
                  >
                    Thân Nhân Trung · Khởi dựng năm 1484
                  </div>
                </div>
              </TornPaperSheet>
            </PaperRipReveal>
          </div>
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
