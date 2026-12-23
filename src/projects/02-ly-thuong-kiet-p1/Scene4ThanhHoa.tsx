import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  CutoutPuppet,
  HalftoneTape,
  ImperialTitlePlaque,
  KineticNumber,
  PaperCanvas,
  PaperRipReveal,
  ParallaxLayer,
  PolaroidCard,
  PopArtCluster,
  RedStamp,
  TornPaperSheet,
  VoxCameraStage,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/02-ly-thuong-kiet-p1/images';
const SFX = 'shared/sfx';

export const Scene4ThanhHoa: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fBeatB = 287;
  const fStele = 335;
  const fSummary = 400;
  const fStamp = 465;

  return (
    <PaperCanvas variant="indigo">
      <Audio src={staticFile(`${SFX}/paper-crinkle.wav`)} from={0} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={18} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fStele} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fSummary} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.34} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.055}
        panX={[-8, 8]}
        panY={[6, -10]}
      >
        {frame < fBeatB ? (
          <ParallaxLayer depth={0.35}>
            <CutoutPuppet
              src={`${IMG}/cutout_moon_branch.png`}
              width={560}
              height={340}
              motion="float"
              shadow={false}
              seed={60}
              style={{ position: 'absolute', left: -75, top: 112, opacity: 0.92 }}
            />
          </ParallaxLayer>
        ) : null}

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
            title="19 NĂM"
            subtitle="TRẤN THỦ THANH HÓA · 1082–1101"
            sealText="1126"
            titleFontSize={68}
            startFrame={0}
            rotateDeg={-1.1}
          />

          {frame < fBeatB ? (
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 20,
                  marginTop: 22,
                  backgroundColor: 'rgba(24, 21, 18, 0.84)',
                  padding: '8px 28px',
                  border: '2px dashed rgba(245, 238, 219, 0.65)',
                  boxShadow: '0 6px 14px rgba(10, 6, 4, 0.35)',
                }}
              >
                <KineticNumber
                  from={0}
                  to={19}
                  useDots={false}
                  startFrame={2}
                  countDurationFrames={16}
                  fontFamily={FONTS.display}
                  fontSize={92}
                  color={THEME.chapter.goldAccent}
                />
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 36,
                    fontWeight: 700,
                    color: THEME.chapter.paperCream,
                    lineHeight: 1.08,
                  }}
                >
                  KHÔNG CHỈ LÀ
                  <br />
                  VÕ TƯỚNG
                </div>
              </div>

              <div style={{ position: 'relative', marginTop: 32 }}>
                <PaperRipReveal direction="right" startFrame={6} ripDuration={12}>
                  <PolaroidCard
                    imageSrc={`${IMG}/scene4_thanh_hoa_farming.jpg`}
                    caption="Chăm lo nghề nông · Giữ yên dân sinh"
                    captionFontFamily={FONTS.mono}
                    width={770}
                    imageHeight={485}
                    rotateDeg={-1.4}
                    startFrame={0}
                    showPaperclip={false}
                    seed={64}
                  />
                  <HalftoneTape
                    width={120}
                    height={28}
                    rotateDeg={-18}
                    variant="dots"
                    style={{ position: 'absolute', top: -10, left: 24 }}
                  />
                  <HalftoneTape
                    width={110}
                    height={26}
                    rotateDeg={16}
                    variant="crosshatch"
                    style={{ position: 'absolute', top: -10, right: 24 }}
                  />
                </PaperRipReveal>
              </div>

              <div style={{ width: '100%', maxWidth: 790, marginTop: 42 }}>
                <TornPaperSheet
                  variant="cream"
                  seed={1}
                  rotateDeg={0.8}
                  padding="20px 30px"
                >
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 38,
                      fontWeight: 700,
                      color: THEME.archive.archiveInk,
                      textAlign: 'center',
                    }}
                  >
                    1082 – 1101 · 19 năm trấn thủ Thanh Hóa
                  </div>
                </TornPaperSheet>
              </div>
            </div>
          ) : (
            <PaperRipReveal
              direction="left"
              startFrame={fBeatB}
              ripDuration={12}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 505,
                  marginTop: 42,
                }}
              >
                <div style={{ position: 'absolute', left: 0, top: 12 }}>
                  <PolaroidCard
                    imageSrc={`${IMG}/scene4_nguong_son_pagoda.jpg`}
                    caption="Núi Ngưỡng Sơn · Chùa Linh Xứng"
                    captionFontFamily={FONTS.mono}
                    width={610}
                    imageHeight={385}
                    rotateDeg={-2.2}
                    startFrame={fBeatB}
                    showPaperclip={false}
                    seed={67}
                  />
                  <HalftoneTape
                    width={118}
                    height={28}
                    rotateDeg={-18}
                    variant="dots"
                    style={{ position: 'absolute', top: -10, left: 22 }}
                  />
                </div>

                <CutoutPuppet
                  src={`${IMG}/cutout_linh_xung_stele.png`}
                  width={295}
                  height={420}
                  startFrame={fStele}
                  rotateDeg={3.5}
                  motion="breathe"
                  seed={71}
                  style={{ position: 'absolute', right: -10, top: 44 }}
                />
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: 810, marginTop: 46 }}>
                <PaperRipReveal direction="up" startFrame={fSummary} ripDuration={12}>
                  <TornPaperSheet
                    variant="cream"
                    seed={1}
                    rotateDeg={0.8}
                    padding="22px 28px 50px 28px"
                  >
                    <div
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 22,
                        fontWeight: 700,
                        color: THEME.vox.tealOnPaper,
                        letterSpacing: '0.06em',
                      }}
                    >
                      VĂN BIA CHÙA LINH XỨNG · 1126
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: FONTS.ui,
                        fontSize: 28,
                        fontWeight: 700,
                        color: THEME.archive.archiveInk,
                        lineHeight: 1.35,
                      }}
                    >
                      Công đức ông khắc trên văn bia năm 1126
                    </div>
                  </TornPaperSheet>
                </PaperRipReveal>

                <div style={{ position: 'absolute', right: 12, bottom: -46 }}>
                  <RedStamp
                    text="BẢO VẬT QUỐC GIA · 1126"
                    fontFamily={FONTS.display}
                    fontSize={36}
                    startFrame={fStamp}
                    rotateDeg={-4.5}
                  />
                </div>
              </div>
            </PaperRipReveal>
          )}
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
