import React from 'react';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import useThemeStore from '../store/themeStore';

const Loader = ({ count = 1, height }) => {
  const { theme } = useThemeStore();

  const baseColor = theme === 'dark' ? '#202020' : '#ebebeb';
  const highlightColor = theme === 'dark' ? '#444' : '#f5f5f5';

  return (
    <SkeletonTheme baseColor={baseColor} highlightColor={highlightColor}>
      <Skeleton count={count} height={height} />
    </SkeletonTheme>
  );
};

export default Loader;
