/* Açılış perdesi bitene kadar ilk ekrandaki animasyonlar bekler. */
export const INTRO_SECONDS = 2.1;
let done = false;
export const introDone = () => done;
export const finishIntro = () => {
  done = true;
};
