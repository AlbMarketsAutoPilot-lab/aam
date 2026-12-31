// The app: a header with the current profile, and three tabs (src/ui/app.ts).
import "./ui/theme.css";
import { startApp } from "./ui/app";

startApp(document.querySelector<HTMLElement>("#app")!);
