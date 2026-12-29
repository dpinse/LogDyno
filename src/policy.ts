// The policy pages are plain HTML. This only applies the font and the theme chosen in the app.
import '@fontsource-variable/geist';
import { saved } from './lib/state.svelte';

document.documentElement.dataset.theme = saved.settings.theme;
