import React from 'react';
import Scene01 from './art/scenes/Scene01.jsx';
import Scene02 from './art/scenes/Scene02.jsx';
import Scene03 from './art/scenes/Scene03.jsx';
import Scene04 from './art/scenes/Scene04.jsx';
import Scene05 from './art/scenes/Scene05.jsx';
import Scene06 from './art/scenes/Scene06.jsx';
import Scene07 from './art/scenes/Scene07.jsx';
import Scene08 from './art/scenes/Scene08.jsx';
import Scene09 from './art/scenes/Scene09.jsx';
import Scene10 from './art/scenes/Scene10.jsx';

const SCENES = {
  1: Scene01,
  2: Scene02,
  3: Scene03,
  4: Scene04,
  5: Scene05,
  6: Scene06,
  7: Scene07,
  8: Scene08,
  9: Scene09,
  10: Scene10,
};

export default function SceneIllustration({ sceneNumber }) {
  const Scene = SCENES[sceneNumber] || Scene01;
  return <Scene />;
}
