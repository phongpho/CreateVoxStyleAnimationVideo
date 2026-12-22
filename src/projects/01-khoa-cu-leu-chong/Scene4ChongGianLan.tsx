import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  EvidencePinBoard,
  PaperCanvas,
  PaperRipReveal,
  PaperStripLabel,
  ParallaxLayer,
  PolaroidCard,
  RedStamp,
  TornPaperSheet,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCameraStage,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { boilJitter } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

const IMG = 'projects/01-khoa-cu-leu-chong/images';
const SFX = 'shared/sfx';

type TornEvidenceProps = {
  readonly title: string;
  readonly detail: string;
  readonly startFrame: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly rotateDeg: number;
  readonly accent: string;
  readonly seed: number;
  readonly ripDir: 'left' | 'right' | 'down' | 'up';
};

const TornEvidence: React.FC<TornEvidenceProps> = ({
  title,
  detail,
  startFrame,
  left,
  top,
  width,
  rotateDeg,
  accent,
  seed,
  ripDir,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return null;
  }
  const jitter = boilJitter(frame, seed, 0.45, 0.25);

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        translate: `${jitter.x}px ${jitter.y}px`,
      }}
    >
      <PaperRipReveal direction={ripDir} startFrame={startFrame} ripDuration={12}>
        <TornPaperSheet
          variant="cream"
          seed={seed}
          rotateDeg={rotateDeg + jitter.rotate}
          padding="36px 24px 20px 24px"
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 36,
              fontWeight: 700,
              color: accent,
              lineHeight: 1.06,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 7,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 600,
              color: THEME.archive.archiveInk,
              lineHeight: 1.28,
            }}
          >
            {detail}
          </div>
        </TornPaperSheet>
      </PaperRipReveal>
    </div>
  );
};

export const Scene4ChongGianLan: React.FC<SceneProps> = ({
  durationInFrames,
}) => {
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fSeal = at(0.11);
  const fCard1 = at(0.20);
  const fCard2 = at(0.38);
  const fCard3 = at(0.56);
  const fCircle = at(0.68);
  const fStamp = at(0.80);

  const pins = [
    { x: 262, y: 392 },
    { x: 700, y: 492 },
    { x: 288, y: 786 },
    { x: 634, y: 1028 },
  ] as const;

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={0} volume={0.32} />
      <Audio src={staticFile(`${SFX}/paper-rustle-1.wav`)} from={fSeal} volume={0.25} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fCard1} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fCard2} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-rip.wav`)} from={fCard3} volume={0.28} />
      <Audio src={staticFile(`${SFX}/marker-scribble.wav`)} from={fCircle} volume={0.26} />
      <Audio src={staticFile(`${SFX}/paper-slap.wav`)} from={fStamp} volume={0.34} />
      <Audio src={staticFile(`${SFX}/dramatic-boomer.wav`)} from={fStamp} volume={0.22} />

      <VoxCameraStage
        durationInFrames={durationInFrames}
        fromScale={1.0}
        toScale={1.06}
        panX={[-6, 8]}
        panY={[4, -14]}
      >
        {/* Torn Kraft dossier sheet backing */}
        <ParallaxLayer depth={0.55}>
          <div
            style={{
              position: 'absolute',
              left: 44,
              right: 108,
              top: 344,
              bottom: 512,
            }}
          >
            <TornPaperSheet
              variant="kraft"
              seed={2}
              rotateDeg={-0.8}
              showWhiteRim={false}
              style={{ width: '100%', height: '100%' }}
              padding="0px"
            >
              <div style={{ width: '100%', height: 1020 }} />
            </TornPaperSheet>
          </div>
        </ParallaxLayer>

        <VoxAccentBlob
          size={210}
          startFrame={fSeal}
          showTicks={false}
          seed={58}
          style={{ position: 'absolute', left: 626, top: 324 }}
        />

        {/* Header */}
        <div
          style={{
            position: 'absolute',
            top: SAFE_9X16.top,
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <PaperStripLabel
            text="LUẬT CHỐNG GIAN LẬN"
            fontFamily={FONTS.display}
            fontSize={52}
            bgColor={THEME.archive.archiveInk}
            textColor={THEME.archive.creamOnWood}
            startFrame={0}
            rotateDeg={1.2}
            padding="10px 32px"
          />
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 23,
              fontWeight: 700,
              color: THEME.archive.archiveInk,
            }}
          >
            Đại Nam hội điển sự lệ
          </div>
        </div>

        {/* Archival Polaroid ripping open downward */}
        <div style={{ position: 'absolute', left: 68, top: 382 }}>
          <PaperRipReveal direction="down" startFrame={2} ripDuration={12}>
            <PolaroidCard
              imageSrc={`${IMG}/scene4_roc_phach.jpg`}
              caption="Đóng dấu Nhật trung"
              captionFontFamily={FONTS.mono}
              width={388}
              imageHeight={250}
              rotateDeg={-3.0}
              startFrame={0}
              showPaperclip={false}
              seed={52}
            />
          </PaperRipReveal>
        </div>

        <VoxCutout
          src={`${IMG}/cutout_red_seal.png`}
          width={205}
          height={138}
          startFrame={fSeal}
          rotateDeg={6}
          seed={59}
          style={{ position: 'absolute', left: 650, top: 356 }}
        />

        {/* Torn-edge evidence clippings */}
        <TornEvidence
          title="CHỈ MẶC ÁO ĐƠN"
          detail="Cấm áo kép chống giấu phao (hoài hiệp)"
          startFrame={fCard1}
          left={486}
          top={482}
          width={422}
          rotateDeg={2.1}
          accent={THEME.archive.woodcutOchre}
          seed={0}
          ripDir="right"
        />

        <TornEvidence
          title="RỌC PHÁCH CHE TÊN"
          detail="Cắt rời họ tên, niêm phong trước khi chấm"
          startFrame={fCard2}
          left={74}
          top={774}
          width={426}
          rotateDeg={-1.8}
          accent={THEME.archive.archiveInk}
          seed={1}
          ripDir="left"
        />

        <TornEvidence
          title="GÔNG 1 THÁNG · 100 TRƯỢNG"
          detail="Tước học vị nếu phát hiện mang tài liệu"
          startFrame={fCard3}
          left={354}
          top={1016}
          width={554}
          rotateDeg={1.4}
          accent={THEME.archive.archiveCrimson}
          seed={2}
          ripDir="up"
        />

        <EvidencePinBoard
          pins={pins}
          stringStartFrames={[fCard1 - 4, fCard2 - 4, fCard3 - 4]}
          stringDrawDuration={18}
        />

        <VoxAnnotation
          variant="circle"
          width={246}
          height={78}
          startFrame={fCircle}
          strokeWidth={5}
          style={{ position: 'absolute', left: 626, top: 1034 }}
        />

        <div
          style={{
            position: 'absolute',
            left: SAFE_9X16.left,
            right: SAFE_9X16.right,
            top: 1248,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <RedStamp
            text="CẤM THI VĨNH VIỄN"
            fontFamily={FONTS.display}
            fontSize={46}
            startFrame={fStamp}
            rotateDeg={-5.0}
          />
        </div>
      </VoxCameraStage>
    </PaperCanvas>
  );
};
