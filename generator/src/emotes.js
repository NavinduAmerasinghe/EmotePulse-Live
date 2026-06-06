export const EMOTES = ["😀", "😡", "😮", "😂", "👍"];

export function pickEmote() {
  return EMOTES[Math.floor(Math.random() * EMOTES.length)];
}
