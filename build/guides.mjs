import { index } from './guide-parts.mjs';
import { main } from './guide-main.mjs';
import { alts } from './guide-alts.mjs';

export const guides = {
  '/guides/': index(),
  '/guides/best-mac-cleaner-software/': main,
  '/guides/best-cleanmymac-alternatives/': alts.cmm,
  '/guides/best-mackeeper-alternatives/': alts.mk,
  '/guides/best-ccleaner-for-mac-alternatives/': alts.cc,
  '/guides/best-daisydisk-alternatives/': alts.dd,
  '/guides/best-onyx-alternatives/': alts.ox
};
