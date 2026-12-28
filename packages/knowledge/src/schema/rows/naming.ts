import { z } from 'zod';

import { FIVE_ELEMENTS, INITIAL_SOUNDS, SOUND_CLASSES } from '../constants';
import { defineRowSchema } from '../table';

/** 첫소리 오행 (initial-sound-elements, T11.1): 된소리는 해례본의 병서처럼 같은 갈래에 둔다 */
export const initialSoundElementRowSchema = defineRowSchema({
  initial: z.enum(INITIAL_SOUNDS),
  soundClass: z.enum(SOUND_CLASSES),
  element: z.enum(FIVE_ELEMENTS),
});

export type InitialSoundElementRow = z.output<typeof initialSoundElementRowSchema>;
