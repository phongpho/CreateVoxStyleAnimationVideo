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

export const Scene1Hook: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fBeatB = 158;
  const fName = 78;
  const fArrow = 185;
  const fTwist = 284;
  const fStamp = 350;

  return (
    <PaperCanvas variant="crimson" innerParchmentFrame={true}>
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fName} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fArrow} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fTwist} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.34} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fStamp} volume={0.22} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.05}
        panX={[6, -10]}
        panY={[6, -10]}
      >
        <ParallaxLayer depth={0.6}>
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
            title="85 TUỔI"
            subtitle="BẠN NGHĨ MÌNH SẼ LÀM GÌ?"
            sealText="ĐẠI VIỆT"
            titleFontSize={70}
            startFrame={0}
            rotateDeg={-1.4}
          />

          {frame < fBeatB ? (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 820,
                marginTop: 28,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <CutoutPuppet
                src={`${IMG}/cutout_ink_mountains_clouds.png`}
                width={940}
                height={365}
                motion="float"
                shadow={false}
                seed={10}
                style={{ position: 'absolute', top: 38, left: -20, opacity: 0.92 }}
              />

              <PaperRipReveal direction="right" startFrame={2} ripDuration={12}>
                <CutoutPuppet
                  src={`${IMG}/cutout_general_portrait.png`}
                  width={450}
                  height={640}
                  startFrame={0}
                  rotateDeg={-1.1}
                  motion="breathe"
                  seed={21}
                  style={{ marginTop: 20 }}
                />
              </PaperRipReveal>

              <div style={{ position: 'absolute', right: -2, top: 205 }}>
                <PaperStripLabel
                  text="LÝ THƯỜNG KIỆT"
                  fontFamily={FONTS.serif}
                  fontSize={38}
                  fontWeight={800}
                  bgColor={THEME.chapter.paperCream}
                  textColor={THEME.archive.archiveCrimson}
                  startFrame={fName}
                  rotateDeg={3.5}
                  padding="10px 24px"
                />
              </div>

              <div style={{ marginTop: 26 }}>
                <PaperStripLabel
                  text="VẪN CẦM QUÂN RA TRẬN"
                  fontFamily={FONTS.display}
                  fontSize={40}
                  bgColor={THEME.archive.archiveInk}
                  textColor={THEME.vox.highlighter}
                  startFrame={fName + 10}
                  rotateDeg={-1.6}
                  padding="10px 30px"
                />
              </div>
            </div>
          ) : (
            <PaperRipReveal
              direction="left"
              startFrame={fBeatB}
              ripDuration={12}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div style={{ marginTop: 24 }}>
                <PaperStripLabel
                  text="VÀ TRƯỚC ĐÓ · NĂM 1075"
                  fontFamily={FONTS.mono}
                  fontSize={24}
                  bgColor={THEME.archive.archiveInk}
                  textColor={THEME.vox.highlighter}
                  startFrame={fBeatB}
                  rotateDeg={-1.2}
                  padding="7px 22px"
                />
              </div>

              <div style={{ position: 'relative', marginTop: 22 }}>
                <PolaroidCard
                  imageSrc={`${IMG}/scene1_vintage_map_north.jpg`}
                  caption="Chủ động đánh sang đất Tống · 1075"
                  captionFontFamily={FONTS.mono}
                  width={755}
                  imageHeight={430}
                  rotateDeg={-1.4}
                  startFrame={fBeatB}
                  showPaperclip={false}
                  seed={33}
                />
                <HalftoneTape
                  width={120}
                  height={28}
                  rotateDeg={-20}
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

                <VoxAnnotation
                  variant="arrow"
                  width={195}
                  height={128}
                  startFrame={fArrow}
                  color={THEME.archive.archiveCrimson}
                  strokeWidth={9}
                  style={{
                    position: 'absolute',
                    left: 270,
                    top: 120,
                    transform: 'rotate(-140deg)',
                  }}
                />

                <div style={{ position: 'absolute', left: -12, top: 28 }}>
                  <PaperStripLabel
                    text="ĐÁNH SANG ĐẤT TỐNG"
                    fontFamily={FONTS.display}
                    fontSize={32}
                    bgColor={THEME.archive.archiveCrimson}
                    textColor={THEME.vox.stickerWhite}
                    startFrame={fArrow + 4}
                    rotateDeg={-3.5}
                    padding="7px 18px"
                  />
                </div>
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: 775, marginTop: 46 }}>
                <PaperRipReveal direction="up" startFrame={fTwist} ripDuration={12}>
                  <TornPaperSheet
                    variant="yellow"
                    seed={1}
                    rotateDeg={0.9}
                    padding="22px 30px 56px 30px"
                  >
                    <div
                      style={{
                        fontFamily: FONTS.ui,
                        fontSize: 31,
                        fontWeight: 700,
                        color: THEME.archive.archiveInk,
                        textAlign: 'center',
                        lineHeight: 1.28,
                      }}
                    >
                      Nhưng con đường của ông lại bắt đầu từ...
                    </div>
                  </TornPaperSheet>
                </PaperRipReveal>

                <div
                  style={{
                    position: 'absolute',
                    right: 16,
                    bottom: -44,
                    zIndex: 10,
                  }}
                >
                  <RedStamp
                    text="THÂN PHẬN HOẠN QUAN"
                    fontFamily={FONTS.display}
                    fontSize={38}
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
