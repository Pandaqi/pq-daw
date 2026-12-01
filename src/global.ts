// Side-effect entry for a plain <script> tag: puts the whole library on `globalThis.PQ_DAW`
// and initializes the DAW interfaces on the page.
import * as PQ from "./index";
import "./auto";

const root = globalThis as any;
root.PQ_DAW = Object.assign(root.PQ_DAW ?? {}, PQ);

export {};
