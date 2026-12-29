import React from 'react';
import {Composition} from 'remotion';
import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/700.css';
import '@fontsource/vazirmatn/900.css';
import {DellAavaaSample} from './DellAavaaSample';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DellAavaaSample"
      component={DellAavaaSample}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        title: 'قلبِ پاره هم\nترمیم می‌شود',
        subtitle: 'گاهی شفا، از یک نخِ طلاییِ کوچک شروع می‌شود…',
      }}
    />
  );
};
