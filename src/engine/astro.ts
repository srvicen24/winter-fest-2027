// Adaptador de Astro. Esta web no usa ClientRouter (una página y el 404, sin transiciones),
// así que solo arranca el motor: los scripts de módulo corren después de analizar el HTML.
import { boot } from './index';

export function start(setup?: () => void) {
  boot(setup);
}
