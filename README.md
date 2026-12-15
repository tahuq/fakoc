# fakoc

fakoc validates XML documents for pi strip and reports problems in a stable, sortable format.

Pi strip checks for XML documents (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)
- [Releases](https://github.com/tahuq/fakoc/releases)
- [Wiki](https://github.com/tahuq/fakoc/wiki)

## The problem

What goes wrong in practice: attribute order is not significant, so canonical form needs sorting; and separately, an XML declaration's encoding must match the actual bytes.

## Setup

```sh
npm install github:tahuq/fakoc
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx fakoc sample.xml
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.xml"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N elements |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |

## Checks

- CDATA sections and escaped text are equivalent after parsing.
- Namespace prefixes are arbitrary; only the URI identifies the namespace.
- External entities can read local files if the parser resolves them (XXE).
- Whitespace between elements may or may not be significant.

## Common questions

**Large inputs?**
It reads elements incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Attribute order is not significant, so canonical form needs sorting. An XML declaration's encoding must match the actual bytes. CDATA sections and escaped text are equivalent after parsing. Namespace prefixes are arbitrary; only the URI identifies the namespace. External entities can read local files if the parser resolves them (XXE). Whitespace between elements may or may not be significant.

## Example run

```
[FIXABLE] fakoc element=1 attribute order is not significant, so canonical form needs 
[OK] fakoc element=2 an XML declaration's encoding must match the actual bytes
[FIXABLE] fakoc element=3 CDATA sections and escaped text are equivalent after parsing
[WARN] fakoc element=4 namespace prefixes are arbitrary; only the URI identifies th
[OK] fakoc element=5 external entities can read local files if the parser resolve
[FIXABLE] fakoc element=6 whitespace between elements may or may not be significant
[OK] fakoc element=7 attribute order is not significant, so canonical form needs 
[FIXABLE] fakoc element=8 an XML declaration's encoding must match the actual bytes
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
