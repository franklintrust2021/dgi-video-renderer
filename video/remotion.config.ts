import { Config } from "@remotion/cli/config";

// MP4 H.264 listo para Reels/TikTok/Estados. El runner de GitHub es modesto,
// así que limitamos la concurrencia para evitar picos de RAM.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency(2);
