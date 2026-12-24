import { classicEnglish } from "@johnmorrisdotca/tobiishi";
import { draw } from "@johnmorrisdotca/tobiishi/draw";

console.log(draw(classicEnglish().game).startsWith("<svg"));
