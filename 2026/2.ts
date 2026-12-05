import * as fs from "fs";

async function main() {
  const program = fs.readFileSync("./2.txt", "utf-8");

  const waypoints = ["r", "o", "y", "g", "b", "v"];
  let current = 0;
  let totalPart1 = 0;
  const end = program.length;

  program.forEach((char: string, index: number) => {
    if (char == waypoints[current]) { totalPart1 += (current + 1) }
    if 
  })

  console.log("Day 1, Part 1:", totalPart1);
}

main().catch(console.error);