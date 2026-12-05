// Types for the generated MyCredo component bundle (lib/mycredo.js).
import type * as T from './mycredo.types';
export type * from './mycredo.types';

type Components = Omit<typeof T, 'Icon'> & { Icon: typeof T.Icon & { names: T.IconName[] } };
declare const MyCredo: Components;
export default MyCredo;
