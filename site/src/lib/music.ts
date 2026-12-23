export const MUSIC_PLAY_EVENT = "zainab-music-play";
export const MUSIC_STATE_EVENT = "zainab-music-state";

export function requestMusicPlay() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(MUSIC_PLAY_EVENT));
}

export function onMusicStateChange(callback: (playing: boolean) => void) {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => {
    callback(Boolean((e as CustomEvent<boolean>).detail));
  };
  window.addEventListener(MUSIC_STATE_EVENT, handler as EventListener);
  return () =>
    window.removeEventListener(MUSIC_STATE_EVENT, handler as EventListener);
}

export function broadcastMusicState(playing: boolean) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(MUSIC_STATE_EVENT, { detail: playing }));
}
