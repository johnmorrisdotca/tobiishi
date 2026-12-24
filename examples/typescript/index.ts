import { classicEnglish, jumpAt, legalJumps } from "@johnmorrisdotca/tobiishi";

const { game } = classicEnglish();
const jump = legalJumps(game)[0]!;
const next = jumpAt(game, jump.from, jump.to);
console.log(game.pegs.filter(Boolean).length, next.pegs.filter(Boolean).length);
