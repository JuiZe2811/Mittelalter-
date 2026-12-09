import type { Game } from '../game/Game';
import { HUD } from './HUD';
import { Screens } from './Screens';
import { MobileControls } from './MobileControls';

/** Baut Oberfläche und Touch-Steuerung auf und verbindet sie mit dem Spiel. */
export function initUI(game: Game): { hud: HUD; screens: Screens } {
  const hud = new HUD(game);
  const screens = new Screens(game);
  game.mobile = new MobileControls(game);
  game.mobile.onEditDone = () => screens.show('settings');
  return { hud, screens };
}
