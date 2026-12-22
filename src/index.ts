export * from "./board.js";
export * from "./challenges.js";
export * from "./game.js";
export * from "./generate.js";
export * from "./solve.js";
/** Current package API version.
 *
 * @example
 * ```ts
 * import { VERSION } from "@johnmorrisdotca/tobiishi";
 *
 * console.log(VERSION);
 * ```
 */

export const VERSION = "0.4.0";

export { TAGS, type TobiishiTag, type TobiishiTagId } from "./tags.data.js";
