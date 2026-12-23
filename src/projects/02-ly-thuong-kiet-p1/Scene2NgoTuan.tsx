import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  CutoutPuppet,
  HalftoneTape,
  ImperialTitlePlaque,
  KineticNumber,
  NewspaperClipping,
  PaperCanvas,
  PaperRipReveal,
  ParallaxLayer,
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

export const Scene2NgoTuan: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const fBeatB = 178;
  const fScroll = 275;
  const fGrant = 365;
  const fStamp = 415;

  return (
    <PaperCanvas variant="crimson">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={45} volume={0.25} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fBeatB} volume={0.34} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={fScroll} volume={0.26} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fGrant} volume={0.25} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.34} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.05}
        panX={[-6, 10]}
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
            title="NGÔ TUẤN"
            subtitle="THĂNG LONG · SINH NĂM 1019"
            sealText="NHÀ LÝ"
            titleFontSize={62}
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
                marginTop: 58,
              }}
            >
              <CutoutPuppet
                src={`${IMG}/cutout_thang_long_palace.png`}
                width={880}
                height={265}
                motion="none"
                shadow={false}
                seed={22}
                startFrame={0}
              />

              <div style={{ position: 'relative', marginTop: 44 }}>
                <TornPaperSheet
                  variant="cream"
                  seed={0}
                  rotateDeg={-1.8}
                  padding="28px 46px 32px 46px"
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 23,
                      fontWeight: 700,
                      color: '#5C5142',
                      textAlign: 'center',
                    }}
                  >
                    NĂM SINH · CON NHÀ VÕ QUAN
                  </div>
                  <div style={{ textAlign: 'center', marginTop: 8 }}>
                    <KineticNumber
                      from={980}
                      to={1019}
                      useDots={false}
                      startFrame={0}
                      countDurationFrames={14}
                      fontFamily={FONTS.display}
                      fontSize={140}
                      color={THEME.archive.archiveInk}
                    />
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.ui,
                      fontSize: 26,
                      fontWeight: 700,
                      color: THEME.archive.archiveCrimson,
                      textAlign: 'center',
                      marginTop: 10,
                    }}
                  >
                    Phường Thái Hòa · Kinh thành Thăng Long
                  </div>
                </TornPaperSheet>
                <HalftoneTape
                  width={116}
                  height={28}
                  rotateDeg={-16}
                  variant="dots"
                  style={{ position: 'absolute', top: -12, left: 22 }}
                />
                <HalftoneTape
                  width={108}
                  height={26}
                  rotateDeg={18}
                  variant="crosshatch"
                  style={{ position: 'absolute', top: -10, right: 20 }}
                />
              </div>
            </div>
          ) : (
            <PaperRipReveal
              direction="right"
              startFrame={fBeatB}
              ripDuration={12}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div style={{ marginTop: 26 }}>
                <TornPaperSheet
                  variant="yellow"
                  seed={2}
                  rotateDeg={2}
                  padding="12px 34px"
                >
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 44,
                      fontWeight: 700,
                      color: THEME.archive.archiveCrimson,
                      letterSpacing: '0.03em',
                    }}
                  >
                    BƯỚC NGOẶT · 22 TUỔI
                  </div>
                </TornPaperSheet>
              </div>

              <div style={{ width: '100%', maxWidth: 810, marginTop: 30, position: 'relative' }}>
                <NewspaperClipping
                  masthead="SỬ CŨ CHÉP · NĂM 1041"
                  headline="TỰ TỊNH THÂN VÀO CUNG"
                  body="Hầu cận vua Lý Thái Tông, giữ chức Hoàng môn chi hậu và từng bước nắm trọng trách triều đình."
                  accentColor={THEME.archive.archiveCrimson}
                  variant="cream"
                  seed={1}
                  rotateDeg={-0.8}
                />
                <HalftoneTape
                  width={116}
                  height={28}
                  rotateDeg={14}
                  variant="crosshatch"
                  style={{ position: 'absolute', top: -12, right: 24 }}
                />
              </div>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 330,
                  marginTop: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CutoutPuppet
                  src={`${IMG}/cutout_official_seal_scroll.png`}
                  width={460}
                  height={325}
                  startFrame={fScroll}
                  rotateDeg={-2}
                  motion="float"
                  seed={45}
                />
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: 790, marginTop: 14 }}>
                <PaperRipReveal direction="left" startFrame={fGrant} ripDuration={12}>
                  <TornPaperSheet
                    variant="cream"
                    seed={2}
                    rotateDeg={1.2}
                    padding="18px 30px 44px 30px"
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 24,
                        fontFamily: FONTS.display,
                        fontSize: 46,
                        fontWeight: 700,
                        color: THEME.archive.archiveInk,
                      }}
                    >
                      <span>NGÔ TUẤN</span>
                      <span style={{ color: THEME.archive.archiveCrimson }}>→</span>
                      <span style={{ color: THEME.archive.archiveCrimson }}>HỌ LÝ</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}>
                      <VoxAnnotation
                        variant="dashed-underline"
                        width={420}
                        height={24}
                        startFrame={fGrant + 8}
                        color={THEME.archive.archiveCrimson}
                        strokeWidth={6}
                      />
                    </div>
                  </TornPaperSheet>
                </PaperRipReveal>

                <div style={{ position: 'absolute', right: 12, bottom: -46 }}>
                  <RedStamp
                    text="BAN QUỐC TÍNH HỌ LÝ"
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
