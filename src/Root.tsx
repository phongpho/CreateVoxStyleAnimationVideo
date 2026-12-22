import './index.css';
import { Composition, Folder } from 'remotion';
import { KhoaCuVideo } from './projects/01-khoa-cu-leu-chong/KhoaCuVideo';
import { TIMINGS } from './projects/01-khoa-cu-leu-chong/timings';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="TikTok-9x16">
        <Composition
          id="KhoaCuLeuChong"
          component={KhoaCuVideo}
          durationInFrames={TIMINGS.totalDurationInFrames}
          fps={TIMINGS.fps}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
