/** The work a game must undo when the player leaves it. */
export type StopGame = () => void;

/** The information and lifecycle that the launcher needs from every game. */
export interface CarnivalGame {
  id: string;
  name: string;
  description: string;
  start(canvas: HTMLCanvasElement): StopGame;
}
