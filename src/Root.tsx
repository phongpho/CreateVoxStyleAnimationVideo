import './index.css';
import { Composition, Folder } from 'remotion';
import { KhoaCuVideo } from './projects/01-khoa-cu-leu-chong/KhoaCuVideo';
import { TIMINGS } from './projects/01-khoa-cu-leu-chong/timings';
import { LyThuongKietP1Video } from './projects/02-ly-thuong-kiet-p1/LyThuongKietP1Video';
import { TIMINGS as LTK_P1_TIMINGS } from './projects/02-ly-thuong-kiet-p1/timings';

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
        <Composition
          id="LyThuongKietP1"
          component={LyThuongKietP1Video}
          durationInFrames={LTK_P1_TIMINGS.totalDurationInFrames}
          fps={LTK_P1_TIMINGS.fps}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
