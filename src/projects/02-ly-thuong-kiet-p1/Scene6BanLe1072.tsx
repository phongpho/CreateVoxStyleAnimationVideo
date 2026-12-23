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
  PaperStripLabel,
  ParallaxLayer,
  PolaroidCard,
  PopArtCluster,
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

export const Scene6BanLe1072: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fBeatB = 202;
  const fLeft = 230;
  const fCrown = 250;
  const fRight = 320;
  const fArrow = 350;

  return (
    <PaperCanvas variant="crimson">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={65} volume={0.22} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={115} volume={0.24} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fBeatB} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fRight} volume={0.32} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fArrow} volume={0.26} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.06}
        panX={[-6, 8]}
        panY={[6, -10]}
      >
        <ParallaxLayer depth={0.62}>
          <PopArtCluster preset="crimson" />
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
            title="3 TRIỀU VUA LÝ"
            subtitle="THÁI TÔNG · THÁNH TÔNG · NHÂN TÔNG"
            sealText="1072"
            titleFontSize={56}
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
              <div style={{ position: 'relative', marginTop: 32 }}>
                <PolaroidCard
                  imageSrc={`${IMG}/scene6_three_reigns_scroll.jpg`}
                  caption="Phò tá trọn ba triều vua nhà Lý"
                  captionFontFamily={FONTS.mono}
                  width={770}
                  imageHeight={475}
                  rotateDeg={-1.2}
                  startFrame={0}
                  showPaperclip={false}
                  seed={91}
                />
                <HalftoneTape
                  width={120}
                  height={28}
                  rotateDeg={-18}
                  variant="dots"
                  style={{ position: 'absolute', top: -10, left: 26 }}
                />
                <HalftoneTape
                  width={110}
                  height={26}
                  rotateDeg={16}
                  variant="crosshatch"
                  style={{ position: 'absolute', top: -10, right: 24 }}
                />
              </div>

              <div
                style={{
                  width: '100%',
                  maxWidth: 780,
                  marginTop: 40,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 18,
                }}
              >
                <div style={{ alignSelf: 'flex-start', width: 520 }}>
                  <PaperRipReveal direction="right" startFrame={20} ripDuration={10}>
                    <TornPaperSheet variant="cream" seed={0} rotateDeg={-1.6} padding="14px 26px">
                      <div
                        style={{
                          fontFamily: FONTS.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: THEME.archive.archiveInk,
                        }}
                      >
                        01 · LÝ THÁI TÔNG · 1028–1054
                      </div>
                    </TornPaperSheet>
                  </PaperRipReveal>
                </div>

                <div style={{ alignSelf: 'center', width: 540 }}>
                  <PaperRipReveal direction="right" startFrame={65} ripDuration={10}>
                    <TornPaperSheet variant="cream" seed={1} rotateDeg={1.4} padding="14px 26px">
                      <div
                        style={{
                          fontFamily: FONTS.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: THEME.archive.archiveInk,
                        }}
                      >
                        02 · LÝ THÁNH TÔNG · 1054–1072
                      </div>
                    </TornPaperSheet>
                  </PaperRipReveal>
                </div>

                <div style={{ alignSelf: 'flex-end', width: 560 }}>
                  <PaperRipReveal direction="right" startFrame={115} ripDuration={10}>
                    <TornPaperSheet variant="yellow" seed={2} rotateDeg={-1.2} padding="16px 28px">
                      <div
                        style={{
                          fontFamily: FONTS.display,
                          fontSize: 36,
                          fontWeight: 700,
                          color: THEME.archive.archiveCrimson,
                        }}
                      >
                        03 · LÝ NHÂN TÔNG · 1072–1127
                      </div>
                    </TornPaperSheet>
                  </PaperRipReveal>
                </div>
              </div>
            </div>
          ) : (
            <PaperRipReveal
              direction="up"
              startFrame={fBeatB}
              ripDuration={12}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div
                style={{
                  marginTop: 28,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <PaperStripLabel
                  text="THỬ THÁCH LỚN NHẤT"
                  fontFamily={FONTS.mono}
                  fontSize={24}
                  bgColor={THEME.vox.highlighter}
                  textColor={THEME.archive.archiveInk}
                  startFrame={fBeatB}
                  rotateDeg={1.4}
                  padding="7px 24px"
                />
                <div style={{ marginTop: 10 }}>
                  <KineticNumber
                    from={1040}
                    to={1072}
                    useDots={false}
                    startFrame={fBeatB}
                    countDurationFrames={18}
                    fontFamily={FONTS.display}
                    fontSize={164}
                    color={THEME.chapter.goldAccent}
                    style={{
                      textShadow: '4px 6px 0 rgba(24,21,18,0.85)',
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 850,
                  height: 560,
                  marginTop: 26,
                }}
              >
                <div style={{ position: 'absolute', left: 0, top: 82, width: 390 }}>
                  <PaperRipReveal direction="right" startFrame={fLeft} ripDuration={12}>
                    <div style={{ position: 'relative' }}>
                      <TornPaperSheet
                        variant="cream"
                        seed={1}
                        rotateDeg={-2.2}
                        padding="22px 24px 30px 24px"
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            marginBottom: 8,
                          }}
                        >
                          <CutoutPuppet
                            src={`${IMG}/cutout_ly_crown_scroll.png`}
                            width={265}
                            height={165}
                            startFrame={fCrown}
                            rotateDeg={-2}
                            motion="float"
                            seed={95}
                          />
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 21,
                            fontWeight: 700,
                            color: THEME.vox.tealOnPaper,
                            textAlign: 'center',
                          }}
                        >
                          ĐẠI VIỆT · 1072
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: 42,
                            fontWeight: 700,
                            color: THEME.archive.archiveInk,
                            textAlign: 'center',
                            marginTop: 4,
                            lineHeight: 1.08,
                          }}
                        >
                          VUA LÝ NHÂN TÔNG
                        </div>
                        <div
                          style={{
                            marginTop: 8,
                            fontFamily: FONTS.display,
                            fontSize: 54,
                            fontWeight: 700,
                            color: THEME.archive.archiveCrimson,
                            textAlign: 'center',
                          }}
                        >
                          MỚI 6 TUỔI
                        </div>
                      </TornPaperSheet>
                      <HalftoneTape
                        width={96}
                        height={24}
                        rotateDeg={-16}
                        variant="dots"
                        style={{ position: 'absolute', top: -10, left: 20 }}
                      />
                    </div>
                  </PaperRipReveal>
                </div>

                <div style={{ position: 'absolute', right: 0, top: 20, width: 395 }}>
                  <PaperRipReveal direction="left" startFrame={fRight} ripDuration={12}>
                    <div style={{ position: 'relative' }}>
                      <TornPaperSheet
                        variant="ink"
                        seed={2}
                        rotateDeg={2.4}
                        padding="0px 0px 32px 0px"
                      >
                        <div
                          style={{
                            backgroundColor: THEME.archive.archiveCrimson,
                            padding: '10px 18px',
                            fontFamily: FONTS.mono,
                            fontSize: 21,
                            fontWeight: 700,
                            color: THEME.vox.highlighter,
                            textAlign: 'center',
                            letterSpacing: '0.07em',
                          }}
                        >
                          PHƯƠNG BẮC · NGUY CƠ
                        </div>
                        <div style={{ padding: '20px 24px 0 24px' }}>
                          <div
                            style={{
                              fontFamily: FONTS.display,
                              fontSize: 62,
                              fontWeight: 700,
                              color: THEME.vox.stickerWhite,
                              textAlign: 'center',
                              lineHeight: 1.04,
                            }}
                          >
                            NHÀ TỐNG
                          </div>
                          <div
                            style={{
                              marginTop: 14,
                              fontFamily: FONTS.ui,
                              fontSize: 26,
                              fontWeight: 700,
                              color: 'rgba(250,247,240,0.94)',
                              textAlign: 'center',
                              lineHeight: 1.32,
                            }}
                          >
                            Ráo riết chuẩn bị xâm lược Đại Việt
                          </div>
                        </div>
                      </TornPaperSheet>
                      <HalftoneTape
                        width={98}
                        height={24}
                        rotateDeg={18}
                        variant="crosshatch"
                        style={{ position: 'absolute', top: -10, right: 20 }}
                      />
                    </div>
                  </PaperRipReveal>
                </div>

                <VoxAnnotation
                  variant="arrow"
                  width={135}
                  height={95}
                  startFrame={fArrow}
                  color={THEME.chapter.goldAccent}
                  strokeWidth={8}
                  style={{
                    position: 'absolute',
                    left: 356,
                    top: 238,
                    transform: 'rotate(142deg)',
                  }}
                />
              </div>
            </PaperRipReveal>
          )}
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
