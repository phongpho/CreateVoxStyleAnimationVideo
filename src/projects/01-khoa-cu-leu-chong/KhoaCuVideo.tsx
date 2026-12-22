import React from 'react';
import { Audio } from '@remotion/media';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { AbsoluteFill, staticFile } from 'remotion';
import { paperTearTransition, TikTokCaptions } from '../../components';
import { FONTS } from '../../style/fonts';
import { Scene1Hook } from './Scene1Hook';
import { Scene2Timeline } from './Scene2Timeline';
import { Scene3LeuChong } from './Scene3LeuChong';
import { Scene4ChongGianLan } from './Scene4ChongGianLan';
import { Scene5StatsVox } from './Scene5StatsVox';
import { Scene6BiaTienSi } from './Scene6BiaTienSi';
import { TIMINGS } from './timings';

const TRANSITION = linearTiming({ durationInFrames: TIMINGS.transitionFrames });
const RIP_SFX = 'shared/sfx/paper-rip.wav';

export const KhoaCuVideo: React.FC = () => {
  const [s1, s2, s3, s4, s5, s6] = TIMINGS.scenes;

  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="Scene1-Hook-1897"
          durationInFrames={s1.durationInFrames}
        >
          <Scene1Hook durationInFrames={s1.durationInFrames} />
          <Audio
            src={staticFile(s1.audioFile)}
            from={s1.leadInFrames}
            volume={1}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-right' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence
          name="Scene2-Timeline-844"
          durationInFrames={s2.durationInFrames}
        >
          <Scene2Timeline durationInFrames={s2.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio
            src={staticFile(s2.audioFile)}
            from={s2.leadInFrames}
            volume={1}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-bottom' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence
          name="Scene3-LeuChong"
          durationInFrames={s3.durationInFrames}
        >
          <Scene3LeuChong durationInFrames={s3.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio
            src={staticFile(s3.audioFile)}
            from={s3.leadInFrames}
            volume={1}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-left' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence
          name="Scene4-ChongGianLan"
          durationInFrames={s4.durationInFrames}
        >
          <Scene4ChongGianLan durationInFrames={s4.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio
            src={staticFile(s4.audioFile)}
            from={s4.leadInFrames}
            volume={1}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-right' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence
          name="Scene5-Stats-Vox"
          durationInFrames={s5.durationInFrames}
        >
          <Scene5StatsVox durationInFrames={s5.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio
            src={staticFile(s5.audioFile)}
            from={s5.leadInFrames}
            volume={1}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={paperTearTransition({ direction: 'from-bottom' })}
          timing={TRANSITION}
        />

        <TransitionSeries.Sequence
          name="Scene6-BiaVanMieu"
          durationInFrames={s6.durationInFrames}
        >
          <Scene6BiaTienSi durationInFrames={s6.durationInFrames} />
          <Audio src={staticFile(RIP_SFX)} from={0} volume={0.3} />
          <Audio
            src={staticFile(s6.audioFile)}
            from={s6.leadInFrames}
            volume={1}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TikTokCaptions captions={TIMINGS.captions} fontFamily={FONTS.ui} />
    </AbsoluteFill>
  );
};
