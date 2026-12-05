import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { RouterProvider } from 'react-router/dom';
import { router } from './routes';
import { useSettings } from './store/settings';

export default function App() {
  const motion = useSettings((s) => s.motion);
  return (
    <MotionConfig reducedMotion={motion === 'reduce' ? 'always' : 'user'}>
      <LazyMotion features={domAnimation} strict>
        <RouterProvider router={router} />
      </LazyMotion>
    </MotionConfig>
  );
}
