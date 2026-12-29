const blur = (px: number, max: number) => ({ filter: `blur(${Math.max(0, Math.min(max, px)).toFixed(2)}px)` });

/** Blur for the teapot scene, given the change in depth score since the projector. */
export const sceneBlur = (depthChange: number) => blur(1 - depthChange * 0.42, 12);

/** Blur for the word, given the change in naming score since the projector. */
export const wordBlur = (namingChange: number) => blur(6 - namingChange * 0.28, 13);
