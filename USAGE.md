# fakoc usage

fakoc validates XML documents for pi strip and reports problems in a stable, sortable format.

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
