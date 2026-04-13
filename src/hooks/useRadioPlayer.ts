import { useEffect, useMemo, useRef } from 'react';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import {
  RADIO_ALBUM,
  RADIO_ARTIST,
  RADIO_ARTWORK,
  RADIO_STREAM_URL,
  RADIO_TITLE,
} from '../config/radio';

export function useRadioPlayer() {
  const player = useAudioPlayer(RADIO_STREAM_URL);
  const status = useAudioPlayerStatus(player);
  const initialized = useRef(false);

  useEffect(() => {
    const init = async () => {
      if (initialized.current) return;
      initialized.current = true;

      await setAudioModeAsync({
        playsInSilentMode: true,
        shouldPlayInBackground: true,
        interruptionMode: 'doNotMix',
      });

      if (typeof player.setActiveForLockScreen === 'function') {
        player.setActiveForLockScreen(true, {
          title: RADIO_TITLE,
          artist: RADIO_ARTIST,
          albumTitle: RADIO_ALBUM,
          artworkUrl: RADIO_ARTWORK,
        });
      }

      player.play();
    };

    init();
  }, [player]);

  const isPlaying = useMemo(() => !!status.playing, [status.playing]);

  const toggleRadio = () => {
    if (isPlaying) {
      player.pause();
      if (typeof player.setActiveForLockScreen === 'function') {
        player.setActiveForLockScreen(false);
      }
    } else {
      if (typeof player.setActiveForLockScreen === 'function') {
        player.setActiveForLockScreen(true, {
          title: RADIO_TITLE,
          artist: RADIO_ARTIST,
          albumTitle: RADIO_ALBUM,
          artworkUrl: RADIO_ARTWORK,
        });
      }
      player.play();
    }
  };

  return {
    isPlaying,
    toggleRadio,
  };
}