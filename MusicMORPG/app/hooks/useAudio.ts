import { useEffect, useState, useCallback } from 'react';
import { Audio } from 'expo-av';

export interface AudioTrack {
  id: string;
  name: string;
  artist: string;
  duration: number;
}

export const useAudio = () => {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const availableTracks: AudioTrack[] = [
    {
      id: 'epic_battle',
      name: 'Epic Battle Theme',
      artist: 'Game Music Composer',
      duration: 240,
    },
    {
      id: 'forest_walk',
      name: 'Forest Walk',
      artist: 'Nature Soundscape',
      duration: 180,
    },
    {
      id: 'boss_fight',
      name: 'Boss Fight',
      artist: 'Epic Composer',
      duration: 300,
    },
    {
      id: 'victory',
      name: 'Victory Theme',
      artist: 'Triumph Music',
      duration: 120,
    },
    {
      id: 'boss_defeated',
      name: 'Boss Defeated',
      artist: 'Triumph Music',
      duration: 90,
    },
  ];

  const loadTrack = useCallback(async (trackId: string) => {
    try {
      if (sound) {
        await sound.unloadAsync();
      }

      // For now, we'll create a dummy sound
      // In production, you'd load actual audio files
      const { sound: newSound } = await Audio.Sound.createAsync(
        require('../../assets/placeholder-audio.mp3'),
        { shouldPlay: false }
      );

      setSound(newSound);
      const status = await newSound.getStatusAsync();
      if (status.isLoaded) {
        setDuration(status.durationMillis || 0);
      }
    } catch (error) {
      console.log('Error loading track:', error);
    }
  }, [sound]);

  const play = useCallback(async () => {
    if (sound) {
      await sound.playAsync();
      setIsPlaying(true);
    }
  }, [sound]);

  const pause = useCallback(async () => {
    if (sound) {
      await sound.pauseAsync();
      setIsPlaying(false);
    }
  }, [sound]);

  const stop = useCallback(async () => {
    if (sound) {
      await sound.stopAsync();
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [sound]);

  const seek = useCallback(
    async (milliseconds: number) => {
      if (sound) {
        await sound.setPositionAsync(milliseconds);
        setCurrentTime(milliseconds);
      }
    },
    [sound]
  );

  const setVolume = useCallback(
    async (volume: number) => {
      if (sound) {
        await sound.setVolumeAsync(Math.min(1, Math.max(0, volume)));
      }
    },
    [sound]
  );

  useEffect(() => {
    const interval = setInterval(async () => {
      if (sound && isPlaying) {
        const status = await sound.getStatusAsync();
        if (status.isLoaded) {
          setCurrentTime(status.positionMillis || 0);
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, [sound, isPlaying]);

  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, [sound]);

  return {
    sound,
    isPlaying,
    currentTime,
    duration,
    availableTracks,
    loadTrack,
    play,
    pause,
    stop,
    seek,
    setVolume,
  };
};
