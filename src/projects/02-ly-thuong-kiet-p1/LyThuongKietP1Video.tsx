import React from 'react';
import { Audio } from '@remotion/media';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { AbsoluteFill, staticFile } from 'remotion';
import { paperTearTransition, TikTokCaptions } from '../../components';
import { FONTS } from '../../style/fonts';
import { Scene1Hook } from './Scene1Hook';
import { Scene2NgoTuan } from './Scene2NgoTuan';
import { Scene3BinhChiem } from './Scene3BinhChiem';
import { Scene4ThanhHoa } from './Scene4ThanhHoa';
import { Scene5Tuoi85 } from './Scene5Tuoi85';
import { Scene6BanLe1072 } from './Scene6BanLe1072';
import { Scene7CauNoiP2 } from './Scene7CauNoiP2';
import { TIMINGS } from './timings';

const TRANSITION = linearTiming({ durationInFrames: TIMINGS.transitionFrames });
const RIP_SFX = 'shared/sfx/paper-rip.wav';

export const LyThuongKietP1Video: React.FC = () => {
  const [s1, s2, s3, s4, s5, s6, s7] = TIMINGS.scenes;

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Scene1-Hook-85Tuoi" durationInFrames={s1.durationInFrames}>
          <Scene1Hook durationInFrames={s1.durationInFrames} />
          <Audio src={staticFile(s1.audioFile)} from={s1.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-right' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence name="Scene2-NgoTuan-1041" durationInFrames={s2.durationInFrames}>
          <Scene2NgoTuan durationInFrames={s2.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio src={staticFile(s2.audioFile)} from={s2.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-bottom' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence name="Scene3-BinhChiem-1069" durationInFrames={s3.durationInFrames}>
          <Scene3BinhChiem durationInFrames={s3.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio src={staticFile(s3.audioFile)} from={s3.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-left' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence name="Scene4-ThanhHoa-19Nam" durationInFrames={s4.durationInFrames}>
          <Scene4ThanhHoa durationInFrames={s4.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio src={staticFile(s4.audioFile)} from={s4.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-right' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence name="Scene5-Tuoi85-1103-1105" durationInFrames={s5.durationInFrames}>
          <Scene5Tuoi85 durationInFrames={s5.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio src={staticFile(s5.audioFile)} from={s5.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-bottom' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence name="Scene6-BanLe-1072" durationInFrames={s6.durationInFrames}>
          <Scene6BanLe1072 durationInFrames={s6.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio src={staticFile(s6.audioFile)} from={s6.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-left' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence name="Scene7-CauNoi-P2" durationInFrames={s7.durationInFrames}>
          <Scene7CauNoiP2 durationInFrames={s7.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio src={staticFile(s7.audioFile)} from={s7.leadInFrames} volume={1} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TikTokCaptions
        captions={TIMINGS.captions}
        fontFamily={FONTS.ui}
        variant="editorial-stroke"
        aspect="9:16"
      />
    </AbsoluteFill>
  );
};
