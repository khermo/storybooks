import React from 'react';
import CoverChristmas from './art/covers/CoverChristmas.jsx';
import CoverDinosaur from './art/covers/CoverDinosaur.jsx';
import CoverSea from './art/covers/CoverSea.jsx';
import CoverFarm from './art/covers/CoverFarm.jsx';
import CoverSafari from './art/covers/CoverSafari.jsx';
import CoverBedtime from './art/covers/CoverBedtime.jsx';

const COVERS = {
  'christmas-adventure': CoverChristmas,
  'dinosaur-adventure': CoverDinosaur,
  'under-the-sea': CoverSea,
  'farm-friends': CoverFarm,
  'safari-adventure': CoverSafari,
  'bedtime-stories': CoverBedtime,
};

export default function BookCoverIllustration({ storyId }) {
  const Cover = COVERS[storyId] || CoverChristmas;
  return <Cover />;
}
