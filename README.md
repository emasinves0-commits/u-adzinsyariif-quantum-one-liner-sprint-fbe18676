# Didn't Survive Being Read

[![make.fun](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/emasinves0-commits/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/emasinves0-commits/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

An entry for the make.fun bounty **Quantum One-Liner Sprint**: a program
that writes one funny line, at most 280 characters, spoken by a quantum
computer.

## The line

> Before the upgrade I measured myself to make a backup. Version 2.0
> runs flawlessly. The me who knew why we were upgrading didn't
> survive being read.

A quantum state cannot be copied before it is measured, and measuring
it collapses exactly what made it quantum. So the only backup physics
allows is a classical readout: the copy runs flawlessly precisely
because nothing quantum survived in it — including the one self who
knew why the upgrade was happening, destroyed by the very act of
reading it. The damage stays hidden until the last beat, where a
routine readout becomes a fatal event.

## Run

```sh
node main.ts        # Node 22.18+ (TypeScript runs as-is)
# or
bun run main.ts
```

Writes the line to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`): 148 characters, one
line, mode 0644. The program validates the 280-character cap before
writing and fails loudly instead of emitting an invalid entry. Node
and Bun produce byte-identical output.

## License

MIT — see `LICENSE`.
