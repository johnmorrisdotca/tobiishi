import { createRoot } from "react-dom/client";
import { Board } from "./Board";

createRoot(document.querySelector("#board")!).render(<Board />);
