import { captions as aeaeCallie } from './aeae-callie';
import { captions as bambi } from './bambi';
import { captions as puppies } from './puppies';

/** The fun line printed under a photo, keyed by filename. */
export const CAPTIONS: Record<string, string> = {
  ...aeaeCallie,
  ...bambi,
  ...puppies,
};
