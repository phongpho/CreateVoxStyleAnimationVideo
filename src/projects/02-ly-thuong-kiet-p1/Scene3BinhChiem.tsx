import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  CutoutPuppet,
  HalftoneTape,
  ImperialTitlePlaque,
  PaperCanvas,
  PaperRipReveal,
  PaperStripLabel,
  ParallaxLayer,
  PolaroidCard,
  PopArtCluster,
  RedStamp,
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

export const Scene3BinhChiem: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fBeatB = 264;
  const fDrum = 75;
  const fVanguard = 150;
  const fStamp = 278;
  const fArrow = 315;
  const fC1 = 340;
  const fC2 = 375;
  const fC3 = 405;

  return (
    <PaperCanvas variant="ochre">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fDrum} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fVanguard} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.34} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fArrow} volume={0.24} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fC1} volume={0.24} />
      <Audio src={staticFile(`${SFX}/paper-rustle-3.wav`)} from={fC2} volume={0.24} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fC3} volume={0.28} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.055}
        panX={[8, -8]}
        panY={[4, -10]}
      >
        <ParallaxLayer depth={0.62}>
          <PopArtCluster preset="ochre" />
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
            title="BÌNH CHIÊM"
            subtitle="NAM CHINH · NĂM 1069"
            sealText="1069"
            titleFontSize={62}
            startFrame={0}
            rotateDeg={-1.4}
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
                  fontFamily: FONTS.mono,
                  fontSize: 23,
                  fontWeight: 700,
                  color: THEME.chapter.inkBlack,
                  marginTop: 18,
                  backgroundColor: 'rgba(245, 238, 219, 0.90)',
                  padding: '6px 18px',
                  letterSpacing: '0.03em',
                }}
              >
                Không chỉ ở chốn nội cung · Triều Lý Thánh Tông
              </div>

              <div style={{ position: 'relative', marginTop: 28 }}>
                <PaperRipReveal direction="right" startFrame={2} ripDuration={12}>
                  <PolaroidCard
                    imageSrc={`${IMG}/scene3_war_fleet_1069.jpg`}
                    caption="Tiên phong Nam chinh · Đánh Chiêm Thành 1069"
                    captionFontFamily={FONTS.mono}
                    width={780}
                    imageHeight={500}
                    rotateDeg={-1.3}
                    startFrame={0}
                    showPaperclip={false}
                    seed={41}
                  />
                  <HalftoneTape
                    width={120}
                    height={28}
                    rotateDeg={-16}
                    variant="dots"
                    style={{ position: 'absolute', top: -10, left: 26 }}
                  />
                  <HalftoneTape
                    width={110}
                    height={26}
                    rotateDeg={18}
                    variant="crosshatch"
                    style={{ position: 'absolute', top: -8, right: 24 }}
                  />
                </PaperRipReveal>

                <CutoutPuppet
                  src={`${IMG}/cutout_war_drum_spear.png`}
                  width={235}
                  height={235}
                  startFrame={fDrum}
                  rotateDeg={5}
                  motion="sway"
                  seed={52}
                  style={{ position: 'absolute', left: -46, bottom: 72 }}
                />
              </div>

              <div style={{ marginTop: 42 }}>
                <PaperRipReveal direction="up" startFrame={fVanguard} ripDuration={12}>
                  <TornPaperSheet
                    variant="crimson"
                    seed={2}
                    rotateDeg={-1.4}
                    padding="18px 34px"
                  >
                    <div
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 44,
                        fontWeight: 700,
                        color: THEME.vox.stickerWhite,
                        letterSpacing: '0.03em',
                      }}
                    >
                      CẦM QUÂN TIÊN PHONG · 1069
                    </div>
                  </TornPaperSheet>
                </PaperRipReveal>
              </div>
            </div>
          ) : (
            <PaperRipReveal
              direction="left"
              startFrame={fBeatB}
              ripDuration={12}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div style={{ position: 'relative', marginTop: 28 }}>
                <PolaroidCard
                  imageSrc={`${IMG}/scene3_central_coast_map.jpg`}
                  caption="Bờ biển miền Trung · Mở cõi 1069"
                  captionFontFamily={FONTS.mono}
                  width={760}
                  imageHeight={435}
                  rotateDeg={-1.5}
                  startFrame={fBeatB}
                  showPaperclip={false}
                  seed={44}
                />
                <HalftoneTape
                  width={120}
                  height={28}
                  rotateDeg={-16}
                  variant="dots"
                  style={{ position: 'absolute', top: -10, left: 26 }}
                />
                <HalftoneTape
                  width={110}
                  height={26}
                  rotateDeg={18}
                  variant="crosshatch"
                  style={{ position: 'absolute', top: -8, right: 24 }}
                />

                <div style={{ position: 'absolute', right: -10, bottom: 98 }}>
                  <RedStamp
                    text="BẮT SỐNG VUA CHẾ CỦ"
                    fontFamily={FONTS.display}
                    fontSize={34}
                    startFrame={fStamp}
                    rotateDeg={-6}
                  />
                </div>

                <VoxAnnotation
                  variant="arrow"
                  width={145}
                  height={100}
                  startFrame={fArrow}
                  color={THEME.archive.archiveCrimson}
                  strokeWidth={8}
                  style={{
                    position: 'absolute',
                    left: 330,
                    top: 155,
                    transform: 'rotate(38deg)',
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: 54,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <PaperStripLabel
                  text="CHUỘC MẠNG · DÂNG 3 CHÂU"
                  fontFamily={FONTS.mono}
                  fontSize={24}
                  bgColor={THEME.archive.archiveCrimson}
                  textColor={THEME.vox.stickerWhite}
                  startFrame={fC1 - 10}
                  rotateDeg={-1}
                  padding="8px 24px"
                />

                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: 820,
                    height: 205,
                    marginTop: 18,
                  }}
                >
                  <div style={{ position: 'absolute', left: 10, top: 24, width: 255 }}>
                    <PaperRipReveal direction="up" startFrame={fC1} ripDuration={10}>
                      <TornPaperSheet
                        variant="cream"
                        seed={0}
                        rotateDeg={-4}
                        showTape={true}
                        padding="16px 20px"
                      >
                        <div
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 20,
                            fontWeight: 700,
                            color: '#6C5840',
                          }}
                        >
                          01
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: 44,
                            fontWeight: 700,
                            color: THEME.archive.archiveInk,
                          }}
                        >
                          ĐỊA LÝ
                        </div>
                      </TornPaperSheet>
                    </PaperRipReveal>
                  </div>

                  <div style={{ position: 'absolute', left: 282, top: 0, width: 255 }}>
                    <PaperRipReveal direction="up" startFrame={fC2} ripDuration={10}>
                      <TornPaperSheet
                        variant="yellow"
                        seed={1}
                        rotateDeg={2.8}
                        showTape={true}
                        padding="16px 20px"
                      >
                        <div
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 20,
                            fontWeight: 700,
                            color: THEME.archive.archiveInk,
                          }}
                        >
                          02
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: 44,
                            fontWeight: 700,
                            color: THEME.archive.archiveInk,
                          }}
                        >
                          MA LINH
                        </div>
                      </TornPaperSheet>
                    </PaperRipReveal>
                  </div>

                  <div style={{ position: 'absolute', right: 8, top: 34, width: 265 }}>
                    <PaperRipReveal direction="up" startFrame={fC3} ripDuration={10}>
                      <TornPaperSheet
                        variant="crimson"
                        seed={2}
                        rotateDeg={-2.5}
                        showTape={true}
                        padding="16px 20px"
                      >
                        <div
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 20,
                            fontWeight: 700,
                            color: THEME.vox.highlighter,
                          }}
                        >
                          03
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: 44,
                            fontWeight: 700,
                            color: THEME.vox.stickerWhite,
                          }}
                        >
                          BỐ CHÍNH
                        </div>
                      </TornPaperSheet>
                    </PaperRipReveal>
                  </div>
                </div>

                {frame >= fC3 ? (
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 23,
                      fontWeight: 700,
                      color: THEME.chapter.paperCream,
                      backgroundColor: THEME.chapter.inkBlack,
                      padding: '6px 20px',
                      marginTop: 8,
                      letterSpacing: '0.06em',
                    }}
                  >
                    ↓ MỞ RỘNG VỀ PHÍA NAM
                  </div>
                ) : null}
              </div>
            </PaperRipReveal>
          )}
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
