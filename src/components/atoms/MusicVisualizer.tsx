//#region import
import Stack from "@mui/material/Stack";
import { generateSxStyle } from "@/theme/generateSxStyle";
//#endregion

interface IMusicVisualizerProps {
  isPlaying: boolean;
}

const BAR_CONFIGS = [
  { delay: 0, duration: 0.6, minScale: 0.2, maxScale: 1 },
  { delay: 0.15, duration: 0.8, minScale: 0.3, maxScale: 0.9 },
  { delay: 0.3, duration: 0.7, minScale: 0.25, maxScale: 0.95 },
  { delay: 0.1, duration: 0.9, minScale: 0.35, maxScale: 0.85 },
];

export const MusicVisualizer = ({ isPlaying }: IMusicVisualizerProps) => {
  return (
    <Stack direction="row" alignItems="center" spacing={0.25} sx={styles.wrapper}>
      {BAR_CONFIGS.map((config, index) => (
        <Stack
          key={index}
          sx={{
            ...styles.bar,
            animationDelay: `${config.delay}s`,
            animationDuration: `${config.duration}s`,
            animationPlayState: isPlaying ? "running" : "paused",
            "@keyframes musicPulse": {
              "0%": {
                transform: `scaleY(${config.minScale})`,
              },
              "100%": {
                transform: `scaleY(${config.maxScale})`,
              },
            },
          }}
        />
      ))}
    </Stack>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    height: 20,
  },
  bar: {
    width: 2,
    height: "100%",
    backgroundColor: "primary.main",
    borderRadius: 1,
    animation: "musicPulse ease-in-out infinite alternate",
  },
});
//#endregion
