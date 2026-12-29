import { z } from 'zod';

import { GUNGHAP_BONDS, GUNGHAP_GIVES } from '../gunghap-facts';
import { defineRowSchema } from '../table';

/** 두 사람 사이를 부르는 한 줄 (gunghap-lines, T18.7) */
export const gunghapLineRowSchema = defineRowSchema({
  bond: z.enum(GUNGHAP_BONDS),
  give: z.enum(GUNGHAP_GIVES),
  headline: z.string().min(1),
});

/** 만나는 모습마다 함께 해 볼 일 (gunghap-bonds, T18.7) */
export const gunghapBondRowSchema = defineRowSchema({
  bond: z.enum(GUNGHAP_BONDS),
  tip: z.string().min(1),
});
