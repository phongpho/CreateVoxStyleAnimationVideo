import React from 'react';
import { Audio } from '@remotion/media';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import {
  CutoutPuppet,
  HalftoneTape,
  ImperialTitlePlaque,
  PaperCanvas,
  PaperRipReveal,
  ParallaxLayer,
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

export const Scene5Tuoi85: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fStep1 = 104;
  const fStep2 = 263;
  const fCircle = 305;
  const fBeatB = 433;
  const fTablet = 445;
  const fTitle = 475;

  return (
    <PaperCanvas variant="ochre">
      <Audio src={staticFile(`${SFX}/paper-crinkle.wav`)} from={0} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fStep1} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fStep2} volume={0.3} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fCircle} volume={0.25} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fBeatB} volume={0.24} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.05}
        panX={[6, -10]}
        panY={[6, -10]}
      >
        {frame < fBeatB ? (
          <>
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
                title="CUỐI ĐỜI"
                subtitle="VẪN CẦM QUÂN RA TRẬN"
                sealText="85 TUỔI"
                titleFontSize={62}
                startFrame={0}
                rotateDeg={-1.3}
              />

              <div
                style={{
                  marginTop: 22,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 440,
                }}
              >
                <CutoutPuppet
                  src={`${IMG}/cutout_elderly_commander_horse.png`}
                  width={435}
                  height={440}
                  startFrame={0}
                  rotateDeg={-1}
                  motion="breathe"
                  seed={81}
                />
              </div>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: 835,
                  height: 440,
                  marginTop: 22,
                }}
              >
                <div style={{ position: 'absolute', left: 0, top: 220, width: 515 }}>
                  <PaperRipReveal direction="right" startFrame={fStep1} ripDuration={12}>
                    <div style={{ position: 'relative' }}>
                      <TornPaperSheet
                        variant="cream"
                        seed={0}
                        rotateDeg={-1.8}
                        padding="18px 26px"
                      >
                        <div
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 23,
                            fontWeight: 700,
                            color: '#6C5840',
                          }}
                        >
                          1103 · 84 TUỔI
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: 44,
                            fontWeight: 700,
                            color: THEME.archive.archiveInk,
                            marginTop: 2,
                          }}
                        >
                          DẸP LOẠN LÝ GIÁC
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.ui,
                            fontSize: 24,
                            fontWeight: 600,
                            color: '#463C31',
                            marginTop: 4,
                          }}
                        >
                          Tại Diễn Châu
                        </div>
                      </TornPaperSheet>
                      <HalftoneTape
                        width={94}
                        height={24}
                        rotateDeg={-16}
                        variant="dots"
                        style={{ position: 'absolute', top: -10, left: 22 }}
                      />
                    </div>
                  </PaperRipReveal>
                </div>

                <VoxAnnotation
                  variant="arrow"
                  width={98}
                  height={72}
                  startFrame={fStep2 - 6}
                  color={THEME.chapter.inkBlack}
                  strokeWidth={7}
                  style={{
                    position: 'absolute',
                    left: 295,
                    top: 158,
                    transform: 'rotate(-75deg)',
                  }}
                />

                <div style={{ position: 'absolute', right: 0, top: 0, width: 555 }}>
                  <PaperRipReveal direction="right" startFrame={fStep2} ripDuration={12}>
                    <div style={{ position: 'relative' }}>
                      <TornPaperSheet
                        variant="yellow"
                        seed={1}
                        rotateDeg={1.2}
                        padding="18px 28px"
                      >
                        <div
                          style={{
                            position: 'relative',
                            display: 'inline-block',
                            fontFamily: FONTS.mono,
                            fontSize: 24,
                            fontWeight: 700,
                            color: THEME.archive.archiveCrimson,
                          }}
                        >
                          1104 · 85 TUỔI
                          <VoxAnnotation
                            variant="circle"
                            width={235}
                            height={62}
                            startFrame={fCircle}
                            color={THEME.archive.archiveCrimson}
                            strokeWidth={6}
                            style={{ position: 'absolute', left: -16, top: -14 }}
                          />
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.display,
                            fontSize: 44,
                            fontWeight: 700,
                            color: THEME.archive.archiveInk,
                            marginTop: 4,
                          }}
                        >
                          ĐÁNH THẮNG CHIÊM THÀNH
                        </div>
                        <div
                          style={{
                            fontFamily: FONTS.ui,
                            fontSize: 24,
                            fontWeight: 600,
                            color: '#3D311E',
                            marginTop: 4,
                          }}
                        >
                          Giữ trọn 3 châu phía Nam
                        </div>
                      </TornPaperSheet>
                      <HalftoneTape
                        width={98}
                        height={24}
                        rotateDeg={14}
                        variant="crosshatch"
                        style={{ position: 'absolute', top: -10, right: 20 }}
                      />
                    </div>
                  </PaperRipReveal>
                </div>
              </div>
            </div>
          </>
        ) : (
          <PaperRipReveal
            direction="up"
            startFrame={fBeatB}
            ripDuration={12}
            style={{ position: 'absolute', inset: 0 }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#341313',
                overflow: 'hidden',
              }}
            >
              <Img
                src={staticFile('shared/textures/parchment.jpg')}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: 0.22,
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(ellipse at 50% 42%, rgba(234,179,8,0.08) 0%, rgba(12,4,4,0.68) 100%)',
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  position: 'absolute',
                  top: SAFE_9X16.top - 4,
                  left: SAFE_9X16.left,
                  right: SAFE_9X16.right,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <ImperialTitlePlaque
                  title="1105 · THỌ 86 TUỔI"
                  subtitle="TRỌN ĐỜI PHÒ TÁ ĐẠI VIỆT"
                  sealText="1105"
                  titleFontSize={54}
                  startFrame={fBeatB}
                  rotateDeg={-0.8}
                />

                <div style={{ marginTop: 48 }}>
                  <CutoutPuppet
                    src={`${IMG}/cutout_viet_quoc_cong_tablet.png`}
                    width={560}
                    height={420}
                    startFrame={fTablet}
                    motion="float"
                    seed={89}
                  />
                </div>

                <div style={{ position: 'relative', width: '100%', maxWidth: 680, marginTop: 48 }}>
                  <PaperRipReveal direction="up" startFrame={fTitle} ripDuration={12}>
                    <TornPaperSheet
                      variant="crimson"
                      seed={2}
                      rotateDeg={-1.1}
                      padding="26px 36px"
                    >
                      <div
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 23,
                          fontWeight: 700,
                          color: THEME.vox.highlighter,
                          textAlign: 'center',
                          letterSpacing: '0.08em',
                        }}
                      >
                        TRUY TẶNG TƯỚC HIỆU
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.display,
                          fontSize: 64,
                          fontWeight: 700,
                          color: THEME.vox.stickerWhite,
                          textAlign: 'center',
                          marginTop: 6,
                        }}
                      >
                        VIỆT QUỐC CÔNG
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.ui,
                          fontSize: 25,
                          fontWeight: 600,
                          color: 'rgba(250,247,240,0.92)',
                          textAlign: 'center',
                          marginTop: 8,
                        }}
                      >
                        Truy tặng sau khi qua đời
                      </div>
                    </TornPaperSheet>
                    <HalftoneTape
                      width={110}
                      height={26}
                      rotateDeg={-14}
                      variant="dots"
                      style={{ position: 'absolute', top: -10, left: 26 }}
                    />
                    <HalftoneTape
                      width={106}
                      height={26}
                      rotateDeg={16}
                      variant="crosshatch"
                      style={{ position: 'absolute', top: -10, right: 26 }}
                    />
                  </PaperRipReveal>
                </div>
              </div>
            </div>
          </PaperRipReveal>
        )}
      </VoxCameraStage>
    </PaperCanvas>
  );
};
