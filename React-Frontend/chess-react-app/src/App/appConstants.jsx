import { createPosition } from "../Board/Bits/helper/helper";

export const initGameState = {
    position: [{ currentPosition: createPosition() }],
    turn: 'w'
}