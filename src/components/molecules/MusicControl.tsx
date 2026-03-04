"use client";

//#region import
import { useEffect, useRef, useState } from "react";
import Stack from "@mui/material/Stack";
import IconButton from "@mui/material/IconButton";
import { VolumeHigh, VolumeMute } from "iconsax-react";
import { motion } from "framer-motion";
import { Howl } from "howler";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { MusicVisualizer } from "@/components/atoms/MusicVisualizer";
//#endregion

interface IMusicControlProps {
  autoPlay?: boolean;
  musicUrl: string;
}

export const MusicControl = ({ autoPlay = false, musicUrl }: IMusicControlProps) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const soundRef = useRef<Howl | null>(null);

  useEffect(() => {
    soundRef.current = new Howl({
      src: [musicUrl],
      loop: true,
      volume: 0.5,
      onplay: () => setIsPlaying(true),
      onpause: () => setIsPlaying(false),
      onstop: () => setIsPlaying(false),
    });

    if (autoPlay) {
      soundRef.current.play();
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [musicUrl, autoPlay]);

  const handleToggleMute = () => {
    if (soundRef.current) {
      if (isMuted) {
        soundRef.current.volume(0.5);
        if (!isPlaying) {
          soundRef.current.play();
        }
      } else {
        soundRef.current.volume(0);
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
    >
    <Stack direction="row" alignItems="center" spacing={1} sx={styles.wrapper}>
      <MusicVisualizer isPlaying={isPlaying && !isMuted} />
      <IconButton onClick={handleToggleMute} sx={styles.button} size="small">
        {isMuted ? (
          <VolumeMute size={20} color="#c09420" variant="Outline" />
        ) : (
          <VolumeHigh size={20} color="#c09420" variant="Outline" />
        )}
      </IconButton>
    </Stack>
    </motion.div>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    position: "fixed",
    top: 16,
    right: 16,
    zIndex: 1100,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(10px)",
    borderRadius: 3,
    py: 1,
    px: 2,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },
  button: {
    padding: 0.5,
  },
});
//#endregion
