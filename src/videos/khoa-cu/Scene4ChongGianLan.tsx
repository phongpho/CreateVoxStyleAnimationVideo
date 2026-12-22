import React from 'react';
import { Audio } from '@remotion/media';
import { staticFile, useCurrentFrame } from 'remotion';
import {
  EvidencePinBoard,
  PaperCanvas,
  PaperStripLabel,
  PolaroidCard,
  RedStamp,
  VoxAccentBlob,
  VoxAnnotation,
  VoxCutout,
} from '../../components';
import { FONTS } from '../../style/fonts';
import { boilJitter, paperPopTransform } from '../../style/motion';
import { SAFE_9X16, THEME } from '../../style/theme';

type SceneProps = {
  readonly durationInFrames: number;
};

type EvidenceCardProps = {
  readonly title: string;
  readonly detail: string;
  readonly startFrame: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly rotateDeg: number;
  readonly accent?: string;
  readonly seed: number;
};

const EvidenceCard: React.FC<EvidenceCardProps> = ({
  title,
  detail,
  startFrame,
  left,
  top,
  width,
  rotateDeg,
  accent = THEME.archive.archiveInk,
  seed,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return null;
  }
  const pop = paperPopTransform(frame - startFrame, rotateDeg);
  const jitter = boilJitter(frame, seed, 0.5, 0.25);

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        backgroundColor: THEME.vox.cardCream,
        border: `2px solid ${THEME.archive.parchmentEdge}`,
        borderTop: `8px solid ${accent}`,
        borderRadius: 6,
        padding: '38px 22px 20px 22px',
        boxShadow: '5px 10px 20px rgba(24,16,8,0.24)',
        opacity: pop.opacity,
        scale: `${pop.scaleX} ${pop.scaleY}`,
        translate: `${jitter.x}px ${pop.translateY + jitter.y}px`,
        rotate: `${pop.rotate + jitter.rotate}deg`,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 36,
          fontWeight: 700,
          color: accent,
          lineHeight: 1.08,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 8,
          fontFamily: FONTS.mono,
          fontSize: 22,
          fontWeight: 600,
          color: THEME.archive.archiveInk,
          lineHeight: 1.3,
        }}
      >
        {detail}
      </div>
    </div>
  );
};

export const Scene4ChongGianLan: React.FC<SceneProps> = ({
  durationInFrames,
}) => {
  const at = (ratio: number) => Math.round(durationInFrames * ratio);

  const fPolaroid = 2;
  const fSeal = at(0.11);
  const fCard1 = at(0.20);
  const fCard2 = at(0.38);
  const fCard3 = at(0.56);
  const fCircle = at(0.68);
  const fStamp = at(0.80);

  const pins = [
    { x: 262, y: 392 }, // Polaroid top
    { x: 702, y: 492 }, // Card 1: Áo đơn
    { x: 286, y: 786 }, // Card 2: Rọc phách
    { x: 632, y: 1028 }, // Card 3: Gông 1 tháng · 100 trượng
  ] as const;

  return (
    <PaperCanvas variant="parchment">
      <Audio src={staticFile('sfx/paper-crinkle.wav')} from={0} volume={0.3} />
      <Audio src={staticFile('sfx/paper-rustle-1.wav')} from={fSeal} volume={0.25} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={fCard1} volume={0.25} />
      <Audio src={staticFile('sfx/paper-rustle-3.wav')} from={fCard2} volume={0.25} />
      <Audio src={staticFile('sfx/paper-rustle-2.wav')} from={fCard3} volume={0.28} />
      <Audio src={staticFile('sfx/marker-scribble.wav')} from={fCircle} volume={0.26} />
      <Audio src={staticFile('sfx/paper-slap.wav')} from={fStamp} volume={0.34} />
      <Audio src={staticFile('sfx/dramatic-boomer.wav')} from={fStamp} volume={0.22} />

      {/* Subtle kraft dossier sheet resting on the unified parchment background */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          right: 110,
          top: 344,
          bottom: 515,
          backgroundColor: THEME.vox.folderKraft,
          border: `2px solid ${THEME.archive.parchmentEdge}`,
          borderRadius: 10,
          rotate: '-0.8deg',
          boxShadow: '6px 12px 24px rgba(24, 16, 8, 0.16)',
        }}
      />

      {/* Yellow Vox disc behind imperial seal */}
      <VoxAccentBlob
        size={210}
        startFrame={fSeal}
        showTicks={false}
        seed={58}
        style={{ position: 'absolute', left: 625, top: 325 }}
      />

      {/* Header strip */}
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

      {/* Archival Polaroid (left-top) */}
      <div style={{ position: 'absolute', left: 68, top: 382 }}>
        <PolaroidCard
          imageSrc="images/scene4_roc_phach.jpg"
          caption="Đóng dấu Nhật trung"
          captionFontFamily={FONTS.mono}
          width={388}
          imageHeight={250}
          rotateDeg={-3.0}
          startFrame={fPolaroid}
          showPaperclip={false}
          seed={52}
        />
      </div>

      {/* Imperial wooden seal prop cutout (top-right, clear of subtitle) */}
      <VoxCutout
        src="images/cutout_red_seal.png"
        width={205}
        height={138}
        startFrame={fSeal}
        rotateDeg={6}
        seed={59}
        style={{ position: 'absolute', left: 650, top: 356 }}
      />

      {/* Evidence Cards */}
      <EvidenceCard
        title="CHỈ MẶC ÁO ĐƠN"
        detail="Cấm áo kép chống giấu phao (hoài hiệp)"
        startFrame={fCard1}
        left={488}
        top={482}
        width={420}
        rotateDeg={2.1}
        accent={THEME.archive.woodcutOchre}
        seed={61}
      />

      <EvidenceCard
        title="RỌC PHÁCH CHE TÊN"
        detail="Cắt rời họ tên, niêm phong trước khi chấm"
        startFrame={fCard2}
        left={74}
        top={774}
        width={426}
        rotateDeg={-1.8}
        accent={THEME.archive.archiveInk}
        seed={73}
      />

      <EvidenceCard
        title="GÔNG 1 THÁNG · 100 TRƯỢNG"
        detail="Tước học vị nếu phát hiện mang tài liệu"
        startFrame={fCard3}
        left={356}
        top={1016}
        width={550}
        rotateDeg={1.4}
        accent={THEME.archive.archiveCrimson}
        seed={85}
      />

      {/* Red strings & pushpins */}
      <EvidencePinBoard
        pins={pins}
        stringStartFrames={[fCard1 - 4, fCard2 - 4, fCard3 - 4]}
        stringDrawDuration={18}
      />

      {/* Red marker circle emphasizing 100 trượng */}
      <VoxAnnotation
        variant="circle"
        width={246}
        height={78}
        startFrame={fCircle}
        strokeWidth={5}
        style={{ position: 'absolute', left: 624, top: 1034 }}
      />

      {/* Dramatic finale stamp */}
      <div
        style={{
          position: 'absolute',
          left: SAFE_9X16.left,
          right: SAFE_9X16.right,
          top: 1246,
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
    </PaperCanvas>
  );
};
