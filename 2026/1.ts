import * as fs from "fs";
import * as readline from "readline";

interface IdObject {
  id: number;
  count: number;
}

async function main() {
  const idArray: IdObject[] = [];
  const rl = readline.createInterface({
    input: fs.createReadStream("./1.txt"),
    crlfDelay: Infinity,
  });

  for await (const raw of rl) {
    const id = Number(raw.trim());

    if (!Number.isNaN(id)) {
      const item = idArray.find(item => item.id === id);

      if (item) item.count++;
      else idArray.push({ id, count: 1 });
    }
  }

  const topThree = [...idArray]
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const bottomThree = [...idArray]
    .sort((a, b) => a.count - b.count)
    .slice(0, 3);

  const totalPart1 = topThree.reduce(
    (total, item) => total * item.id, 1
  );

  const totalPart2 = bottomThree.reduce(
    (total, item) => total * item.id, 1
  );

  console.log("Day 1, Part 1:", totalPart1);
  console.log("Day 1, Part 2:", totalPart2);
}

main().catch(console.error);