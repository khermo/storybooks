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
import DinoScene01 from './art/dino/scenes/DinoScene01.jsx';
import DinoScene02 from './art/dino/scenes/DinoScene02.jsx';
import DinoScene03 from './art/dino/scenes/DinoScene03.jsx';
import DinoScene04 from './art/dino/scenes/DinoScene04.jsx';
import DinoScene05 from './art/dino/scenes/DinoScene05.jsx';
import DinoScene06 from './art/dino/scenes/DinoScene06.jsx';
import DinoScene07 from './art/dino/scenes/DinoScene07.jsx';
import DinoScene08 from './art/dino/scenes/DinoScene08.jsx';

const SCENES = {
  'christmas-adventure': {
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
  },
  'dinosaur-adventure': {
    1: DinoScene01,
    2: DinoScene02,
    3: DinoScene03,
    4: DinoScene04,
    5: DinoScene05,
    6: DinoScene06,
    7: DinoScene07,
    8: DinoScene08,
  },
};

export default function SceneIllustration({ storyId = 'christmas-adventure', sceneNumber }) {
  const scenes = SCENES[storyId] || SCENES['christmas-adventure'];
  const Scene = scenes[sceneNumber] || SCENES['christmas-adventure'][sceneNumber] || Scene01;
  return <Scene />;
}
