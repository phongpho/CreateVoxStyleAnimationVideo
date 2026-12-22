import './index.css';
import { Composition, Folder } from 'remotion';
import { KhoaCuVideo } from './videos/khoa-cu/KhoaCuVideo';
import { TIMINGS } from './videos/khoa-cu/timings';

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
