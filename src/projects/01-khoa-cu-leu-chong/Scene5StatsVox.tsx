import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  KineticNumber,
  PaperCanvas,
  PaperRipReveal,
  ParallaxLayer,
  TapeBadge,
  TornPaperSheet,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCameraStage,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { paperPopTransform } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/01-khoa-cu-leu-chong/images';
const SFX = 'shared/sfx';

export const Scene5StatsVox: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fCol1 = at(0.22);
  const fCol2 = at(0.42);
  const fHero46 = at(0.64);
  const fHat = at(0.71);
  const fCircle = at(0.77);
  const heroPop = paperPopTransform(frame, 0);

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile(`${SFX}/paper-crinkle.wav`)} from={0} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fCol1} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fCol2} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fHero46} volume={0.34} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fHero46} volume={0.22} />
      <Audio src={staticFile(`${SFX}/paper-rustle-3.wav`)} from={fHat} volume={0.24} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fCircle} volume={0.24} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.06}
        panX={[6, -8]}
        panY={[6, -12]}
      >
        <ParallaxLayer depth={0.4}>
          <VoxAccentBlob
            size={280}
            startFrame={0}
            showTicks={true}
            seed={66}
            style={{ position: 'absolute', left: 360, top: 238 }}
          />
        </ParallaxLayer>

        {/* Tape badge */}
        <div
          style={{
            position: 'absolute',
            top: SAFE_9X16.top,
            right: SAFE_9X16.right,
          }}
        >
          <TapeBadge
            text="THỐNG KÊ · 844 NĂM"
            fontFamily={FONTS.display}
            startFrame={0}
            color="rgba(24,21,18,0.88)"
            textColor={THEME.archive.creamOnWood}
          />
        </div>

        {/* Immediate Header */}
        <div
          style={{
            position: 'absolute',
            top: 268,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            textAlign: 'center',
            opacity: heroPop.opacity,
            scale: `${heroPop.scaleX} ${heroPop.scaleY}`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 72,
              fontWeight: 700,
              color: THEME.archive.archiveInk,
              lineHeight: 1.04,
            }}
          >
            GẦN 9 THẾ KỶ
          </div>
          <div
            style={{
              position: 'relative',
              display: 'inline-block',
              marginTop: 8,
              backgroundColor: THEME.vox.highlighter,
              padding: '4px 22px 8px 22px',
              rotate: '-1deg',
              fontFamily: FONTS.serif,
              fontSize: 44,
              fontStyle: 'italic',
              fontWeight: 800,
              color: THEME.archive.archiveInk,
            }}
          >
            Toàn bộ nền khoa bảng
            <VoxAnnotation
              variant="dashed-underline"
              width={410}
              height={24}
              startFrame={8}
              color={THEME.archive.archiveCrimson}
              strokeWidth={6}
              style={{ position: 'absolute', left: 12, bottom: -14 }}
            />
          </div>
        </div>

        {/* Side-by-side torn paper comparison columns (Vox data collage, NOT stacked web cards!) */}
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 632,
            width: 380,
          }}
        >
          <PaperRipReveal direction="up" startFrame={fCol1} ripDuration={12}>
            <TornPaperSheet
              variant="cream"
              seed={0}
              rotateDeg={-2.2}
              showTape={true}
              padding="26px 24px 32px 24px"
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#5C5142',
                  letterSpacing: '0.06em',
                }}
              >
                TỔNG SỐ KỲ THI
              </div>
              <div style={{ marginTop: 10 }}>
                <KineticNumber
                  from={0}
                  to={185}
                  startFrame={fCol1}
                  countDurationFrames={22}
                  fontFamily={FONTS.display}
                  fontSize={126}
                  color={THEME.archive.archiveInk}
                />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONTS.display,
                  fontSize: 36,
                  fontWeight: 700,
                  color: THEME.archive.archiveInk,
                }}
              >
                KHOA ĐẠI KHOA
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONTS.ui,
                  fontSize: 23,
                  fontWeight: 600,
                  color: '#463C31',
                }}
              >
                Từ 1075 (Lý) đến 1919 (Nguyễn)
              </div>
            </TornPaperSheet>
          </PaperRipReveal>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 468,
            top: 520,
            width: 465,
          }}
        >
          <PaperRipReveal direction="up" startFrame={fCol2} ripDuration={12}>
            <TornPaperSheet
              variant="cream"
              seed={1}
              rotateDeg={1.9}
              showTape={true}
              padding="28px 28px 46px 28px"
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
                ĐỖ ĐẠI KHOA (1075–1919)
              </div>
              <div style={{ marginTop: 12 }}>
                <KineticNumber
                  from={0}
                  to={2898}
                  startFrame={fCol2}
                  countDurationFrames={26}
                  fontFamily={FONTS.display}
                  fontSize={132}
                  color={THEME.vox.tealOnPaper}
                />
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: FONTS.display,
                  fontSize: 40,
                  fontWeight: 700,
                  color: THEME.archive.archiveInk,
                }}
              >
                VỊ ĐẠI KHOA
              </div>
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 12,
                  borderTop: `2px dashed ${THEME.archive.parchmentEdge}`,
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#3F352A',
                  lineHeight: 1.45,
                }}
              >
                Bảng nhãn: 48 · Thám hoa: 76
                <br />
                Tiến sĩ: 2.462 · Phó bảng: 266
              </div>
            </TornPaperSheet>
          </PaperRipReveal>
        </div>

        {/* Dramatic crimson torn rip banner highlighting 46 Trạng nguyên */}
        <div
          style={{
            position: 'absolute',
            left: 56,
            right: 126,
            top: 1054,
          }}
        >
          <PaperRipReveal direction="right" startFrame={fHero46} ripDuration={12}>
            <TornPaperSheet
              variant="crimson"
              seed={2}
              rotateDeg={-1.2}
              showTape={true}
              padding="26px 34px"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: THEME.vox.highlighter,
                      letterSpacing: '0.08em',
                    }}
                  >
                    VỎN VẸN TRONG 844 NĂM
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 54,
                      fontWeight: 700,
                      color: THEME.vox.stickerWhite,
                      lineHeight: 1.05,
                    }}
                  >
                    TRẠNG NGUYÊN
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: FONTS.ui,
                      fontSize: 23,
                      fontWeight: 600,
                      color: 'rgba(250,247,240,0.9)',
                    }}
                  >
                    Vị cuối cùng: Trịnh Tuệ (1736)
                  </div>
                </div>

                <div style={{ position: 'relative', paddingRight: 18 }}>
                  <KineticNumber
                    from={0}
                    to={46}
                    startFrame={fHero46}
                    countDurationFrames={20}
                    fontFamily={FONTS.display}
                    fontSize={138}
                    color={THEME.vox.highlighter}
                  />
                  <VoxAnnotation
                    variant="circle"
                    width={176}
                    height={146}
                    startFrame={fCircle}
                    color={THEME.vox.stickerWhite}
                    strokeWidth={7}
                    style={{ position: 'absolute', right: 0, top: -6 }}
                  />
                </div>
              </div>
            </TornPaperSheet>
          </PaperRipReveal>

          <VoxCutout
            src={`${IMG}/cutout_imperial_hat.png`}
            width={195}
            height={106}
            startFrame={fHat}
            rotateDeg={-8}
            seed={77}
            style={{ position: 'absolute', right: 170, top: -68 }}
          />
        </div>

        {/* Fixed source line safely above captions */}
        <div
          style={{
            position: 'absolute',
            bottom: 492,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            fontFamily: FONTS.mono,
            fontSize: 22,
            fontWeight: 700,
            color: '#4F4437',
            textAlign: 'center',
          }}
        >
          Nguồn: Các nhà khoa bảng Việt Nam (1075–1919) · Viện Hán Nôm
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
