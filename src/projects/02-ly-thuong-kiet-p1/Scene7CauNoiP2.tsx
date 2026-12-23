import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  HalftoneTape,
  ImperialTitlePlaque,
  PaperCanvas,
  PaperRipReveal,
  PaperStripLabel,
  ParallaxLayer,
  PolaroidCard,
  PopArtCluster,
  RedStamp,
  RiverWavesStrip,
  TornPaperSheet,
  VoxAnnotation,
  VoxCameraStage,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/02-ly-thuong-kiet-p1/images';
const SFX = 'shared/sfx';

export const Scene7CauNoiP2: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fStrike = 105;
  const fArrow = 128;
  const fRiver = 170;
  const fBeatB = 260;
  const fStamp = 365;

  return (
    <PaperCanvas variant="indigo">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fStrike} volume={0.28} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fArrow} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fRiver} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.36} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fStamp} volume={0.24} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.055}
        panX={[6, -10]}
        panY={[6, -10]}
      >
        <ParallaxLayer depth={0.62}>
          <PopArtCluster preset="indigo" />
        </ParallaxLayer>

        <div
          style={{
            position: 'absolute',
            top: SAFE_9X16.top - 10,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <ImperialTitlePlaque
            title="KHÔNG NGỒI CHỜ GIẶC"
            subtitle="1075–1077 · ĐẠI VIỆT – NHÀ TỐNG"
            sealText="PHẦN 2"
            titleFontSize={52}
            startFrame={0}
            rotateDeg={-1.2}
          />

          <div
            style={{
              position: 'relative',
              marginTop: 34,
              opacity: frame >= fBeatB ? 0.26 : 1,
              transition: 'opacity 180ms linear',
            }}
          >
            <PaperRipReveal direction="right" startFrame={2} ripDuration={12}>
              <div style={{ position: 'relative' }}>
                <PolaroidCard
                  imageSrc={`${IMG}/scene1_vintage_map_north.jpg`}
                  caption="1075–1077 · Biên giới Đại Việt – Tống"
                  captionFontFamily={FONTS.mono}
                  width={785}
                  imageHeight={525}
                  rotateDeg={-1.3}
                  startFrame={0}
                  showPaperclip={false}
                  seed={112}
                />
                <HalftoneTape
                  width={120}
                  height={28}
                  rotateDeg={-18}
                  variant="dots"
                  style={{ position: 'absolute', top: -10, left: 24 }}
                />
                <HalftoneTape
                  width={112}
                  height={26}
                  rotateDeg={16}
                  variant="crosshatch"
                  style={{ position: 'absolute', top: -10, right: 24 }}
                />
              </div>
            </PaperRipReveal>

            {frame >= fStrike && frame < fBeatB ? (
              <>
                <div style={{ position: 'absolute', right: -12, top: 48 }}>
                  <PaperStripLabel
                    text="1075 · TẬP KÍCH ĐẤT TỐNG"
                    fontFamily={FONTS.display}
                    fontSize={32}
                    bgColor={THEME.archive.archiveCrimson}
                    textColor={THEME.vox.stickerWhite}
                    startFrame={fStrike}
                    rotateDeg={3}
                    padding="8px 20px"
                  />
                </div>

                <div style={{ position: 'absolute', right: 8, top: 112 }}>
                  <PaperStripLabel
                    text="Khâm Châu · Liêm Châu · Ung Châu"
                    fontFamily={FONTS.mono}
                    fontSize={21}
                    bgColor={THEME.vox.cardCream}
                    textColor={THEME.archive.archiveInk}
                    startFrame={fStrike + 6}
                    rotateDeg={-1.5}
                    padding="6px 16px"
                  />
                </div>
              </>
            ) : null}

            {frame >= fArrow && frame < fBeatB ? (
              <VoxAnnotation
                variant="arrow"
                width={210}
                height={145}
                startFrame={fArrow}
                color={THEME.archive.archiveCrimson}
                strokeWidth={8}
                style={{
                  position: 'absolute',
                  left: 335,
                  top: 165,
                  transform: 'rotate(-130deg)',
                }}
              />
            ) : null}

            {frame >= fRiver && frame < fBeatB ? (
              <>
                <svg
                  width="360"
                  height="64"
                  viewBox="0 0 360 64"
                  style={{
                    position: 'absolute',
                    left: 95,
                    bottom: 185,
                    pointerEvents: 'none',
                  }}
                >
                  <path
                    d="M12,42 Q98,10 185,34 T348,22"
                    fill="none"
                    stroke={THEME.chapter.goldAccent}
                    strokeWidth="7"
                    strokeDasharray="16 10"
                    strokeLinecap="round"
                  />
                </svg>

                <div style={{ position: 'absolute', left: -10, bottom: 138 }}>
                  <PaperStripLabel
                    text="1076–1077 · SÔNG NHƯ NGUYỆT"
                    fontFamily={FONTS.display}
                    fontSize={32}
                    bgColor={THEME.vox.highlighter}
                    textColor={THEME.archive.archiveInk}
                    startFrame={fRiver}
                    rotateDeg={-2.8}
                    padding="8px 20px"
                  />
                </div>

                <div style={{ position: 'absolute', left: 10, bottom: 84 }}>
                  <PaperStripLabel
                    text="Phòng ngự & Phản công"
                    fontFamily={FONTS.mono}
                    fontSize={21}
                    bgColor={THEME.archive.archiveInk}
                    textColor={THEME.archive.creamOnWood}
                    startFrame={fRiver + 6}
                    rotateDeg={1.2}
                    padding="6px 16px"
                  />
                </div>
              </>
            ) : null}
          </div>

          {frame >= fBeatB ? (
            <div
              style={{
                position: 'absolute',
                top: 380,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <PaperRipReveal direction="up" startFrame={fBeatB} ripDuration={12}>
                <div style={{ position: 'relative', width: 800 }}>
                  <TornPaperSheet
                    variant="yellow"
                    seed={1}
                    rotateDeg={-1}
                    padding="34px 36px 74px 36px"
                  >
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 23,
                        fontWeight: 700,
                        color: THEME.archive.archiveCrimson,
                        textAlign: 'center',
                        letterSpacing: '0.08em',
                      }}
                    >
                      1075–1077 · CÂU HỎI MỞ
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        fontFamily: FONTS.display,
                        fontSize: 54,
                        fontWeight: 700,
                        color: THEME.archive.archiveInk,
                        textAlign: 'center',
                        lineHeight: 1.12,
                      }}
                    >
                      NƯỚC CỜ ĐÓ DIỄN RA
                      <br />
                      THẾ NÀO?
                    </div>
                    <div
                      style={{
                        marginTop: 14,
                        fontFamily: FONTS.ui,
                        fontSize: 28,
                        fontWeight: 700,
                        color: '#3D311E',
                        textAlign: 'center',
                      }}
                    >
                      để giữ vững độc lập cho Đại Việt
                    </div>
                  </TornPaperSheet>
                  <HalftoneTape
                    width={118}
                    height={28}
                    rotateDeg={-16}
                    variant="dots"
                    style={{ position: 'absolute', top: -12, left: 26 }}
                  />
                  <HalftoneTape
                    width={112}
                    height={26}
                    rotateDeg={18}
                    variant="crosshatch"
                    style={{ position: 'absolute', top: -12, right: 26 }}
                  />

                  <div style={{ position: 'absolute', right: 22, bottom: -46 }}>
                    <RedStamp
                      text="HẸN BẠN Ở PHẦN 2"
                      fontFamily={FONTS.display}
                      fontSize={42}
                      startFrame={fStamp}
                      rotateDeg={-4.5}
                    />
                  </div>
                </div>
              </PaperRipReveal>
            </div>
          ) : null}
        </div>
      </VoxCameraStage>

      <RiverWavesStrip height={90} />
    </PaperCanvas>
  );
};
