// The app: a header with the current profile, and three tabs (src/ui/app.ts).
import "./ui/theme.css";
import { startApp } from "./ui/app";
import { startSounds } from "./ui/sound";

startSounds();
startApp(document.querySelector<HTMLElement>("#app")!);
