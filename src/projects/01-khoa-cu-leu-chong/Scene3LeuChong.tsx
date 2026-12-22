import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  PaperCanvas,
  PaperRipReveal,
  PaperStripLabel,
  ParallaxLayer,
  TornPaperSheet,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCameraStage,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { posterizeFrame } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/01-khoa-cu-leu-chong/images';
const SFX = 'shared/sfx';

const PROP_TAGS = [
  { text: 'Lều tre', ratio: 0.14, left: 16, top: 76, rot: -6 },
  { text: 'Chõng ngồi', ratio: 0.25, right: 10, top: 96, rot: 5 },
  { text: 'Cơm nắm', ratio: 0.36, right: 18, top: 266, rot: -4 },
] as const;

export const Scene3LeuChong: React.FC<SceneProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const walkStep = posterizeFrame(frame, 30, 8);
  const walkBobY = Math.sin(walkStep * 0.5) * 4;

  const fG1 = at(0.49);
  const fG2 = at(0.64);
  const fG3 = at(0.77);

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile(`${SFX}/paper-crinkle.wav`)} from={0} volume={0.3} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={at(0.14)} volume={0.22} />
      <Audio src={staticFile(`${SFX}/paper-rustle-2.wav`)} from={at(0.25)} volume={0.22} />
      <Audio src={staticFile(`${SFX}/paper-rustle-3.wav`)} from={at(0.36)} volume={0.22} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fG1} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fG2} volume={0.28} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fG3} volume={0.32} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={at(0.58)} volume={0.22} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.055}
        panX={[4, -10]}
        panY={[8, -14]}
      >
        <ParallaxLayer depth={0.4}>
          <VoxAccentBlob
            size={430}
            startFrame={0}
            showTicks={true}
            seed={31}
            style={{ position: 'absolute', left: 280, top: 300 }}
          />
        </ParallaxLayer>

        {/* Title strip */}
        <div
          style={{
            position: 'absolute',
            top: SAFE_9X16.top,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <PaperStripLabel
            text="HÀNH TRANG LỀU CHÕNG"
            fontFamily={FONTS.display}
            fontSize={52}
            bgColor={THEME.archive.archiveInk}
            textColor={THEME.archive.creamOnWood}
            startFrame={0}
            rotateDeg={-1.4}
            padding="10px 34px"
          />
        </div>

        {/* Scholar stage */}
        <div
          style={{
            position: 'absolute',
            top: 296,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            height: 465,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <VoxCutout
            src={`${IMG}/scene3_leu_chong.png`}
            width={445}
            height={445}
            startFrame={0}
            seed={33}
            style={{ transform: `translateY(${walkBobY}px)` }}
          />

          <VoxCutout
            src={`${IMG}/cutout_bamboo_tent.png`}
            width={185}
            height={136}
            startFrame={at(0.18)}
            rotateDeg={-8}
            seed={48}
            style={{ position: 'absolute', left: 0, bottom: 20 }}
          />

          {PROP_TAGS.map((tag) => (
            <div
              key={tag.text}
              style={{
                position: 'absolute',
                top: tag.top,
                left: 'left' in tag ? tag.left : undefined,
                right: 'right' in tag ? tag.right : undefined,
              }}
            >
              <PaperStripLabel
                text={tag.text}
                fontFamily={FONTS.mono}
                fontSize={27}
                bgColor={THEME.vox.highlighter}
                textColor={THEME.archive.archiveInk}
                startFrame={at(tag.ratio)}
                rotateDeg={tag.rot}
                padding="8px 18px"
              />
            </div>
          ))}
        </div>

        {/* Diagonal climbing torn-paper staircase (01 bottom-left -> 02 center -> 03 top-right summit!) */}
        <div style={{ position: 'absolute', left: 54, top: 1188, width: 410 }}>
          <PaperRipReveal direction="right" startFrame={fG1} ripDuration={12}>
            <TornPaperSheet
              variant="cream"
              seed={0}
              rotateDeg={-3.2}
              padding="18px 24px"
            >
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 44,
                  fontWeight: 800,
                  color: '#6C5840',
                  lineHeight: 1,
                }}
              >
                01
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 42,
                  fontWeight: 700,
                  color: THEME.archive.archiveInk,
                  marginTop: 2,
                }}
              >
                THI HƯƠNG
              </div>
              <div
                style={{
                  fontFamily: FONTS.ui,
                  fontSize: 23,
                  fontWeight: 600,
                  color: '#463C31',
                  marginTop: 4,
                }}
              >
                Cấp vùng · Tú tài, Cử nhân
              </div>
            </TornPaperSheet>
          </PaperRipReveal>
        </div>

        {/* Climbing arrow 1 -> 2 */}
        <VoxAnnotation
          variant="arrow"
          width={120}
          height={92}
          startFrame={fG2 - 4}
          strokeWidth={6}
          style={{
            position: 'absolute',
            left: 196,
            top: 1094,
            transform: 'rotate(-72deg)',
          }}
        />

        <div style={{ position: 'absolute', left: 266, top: 1002, width: 425 }}>
          <PaperRipReveal direction="right" startFrame={fG2} ripDuration={12}>
            <TornPaperSheet
              variant="yellow"
              seed={1}
              rotateDeg={1.8}
              showTape={true}
              padding="18px 24px"
            >
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 44,
                  fontWeight: 800,
                  color: THEME.archive.archiveInk,
                  lineHeight: 1,
                }}
              >
                02
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 42,
                  fontWeight: 700,
                  color: THEME.archive.archiveInk,
                  marginTop: 2,
                }}
              >
                THI HỘI
              </div>
              <div
                style={{
                  fontFamily: FONTS.ui,
                  fontSize: 23,
                  fontWeight: 600,
                  color: '#3D311E',
                  marginTop: 4,
                }}
              >
                Kinh đô · Chọn vào cung
              </div>
            </TornPaperSheet>
          </PaperRipReveal>
        </div>

        {/* Climbing arrow 2 -> 3 */}
        <VoxAnnotation
          variant="arrow"
          width={118}
          height={92}
          startFrame={fG3 - 4}
          strokeWidth={6}
          style={{
            position: 'absolute',
            left: 472,
            top: 902,
            transform: 'rotate(-68deg)',
          }}
        />

        <div style={{ position: 'absolute', left: 486, top: 816, width: 445 }}>
          <PaperRipReveal direction="up" startFrame={fG3} ripDuration={12}>
            <TornPaperSheet
              variant="crimson"
              seed={2}
              rotateDeg={-1.8}
              padding="18px 26px"
            >
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 44,
                  fontWeight: 800,
                  color: THEME.vox.highlighter,
                  lineHeight: 1,
                }}
              >
                03 ★
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 44,
                  fontWeight: 700,
                  color: THEME.vox.stickerWhite,
                  marginTop: 2,
                }}
              >
                THI ĐÌNH
              </div>
              <div
                style={{
                  fontFamily: FONTS.ui,
                  fontSize: 23,
                  fontWeight: 600,
                  color: 'rgba(250,247,240,0.92)',
                  marginTop: 4,
                }}
              >
                Vua ra đề · Xếp Tiến sĩ
              </div>
            </TornPaperSheet>
          </PaperRipReveal>

          {/* Crown hat popping at the summit */}
          <VoxCutout
            src={`${IMG}/cutout_imperial_hat.png`}
            width={168}
            height={92}
            startFrame={fG3 + 8}
            rotateDeg={11}
            seed={79}
            style={{ position: 'absolute', right: -14, top: -64 }}
          />
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
