import { REVIEW_PADDING } from "./review";

export type Preview = {
  camera: string;
  src: string;
  type: string;
  start: number;
  end: number;
};

export const PREVIEW_FPS = 7;
export const PREVIEW_PADDING = REVIEW_PADDING * PREVIEW_FPS;
