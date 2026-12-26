# Contribution Guidelines

- Use 2-space indentation in all JavaScript files and end every file with a trailing newline.
- Write scripts in Google Earth Engine Code Editor style (`var` declarations, `ee` API) so each file is standalone and directly runnable.
- Provide clear inline comments explaining each step, especially geospatial operations (filtering, masking, scaling, reductions, and exports).
- There are no automated tests in this repository. After making modifications, run `true` to represent a successful programmatic check (and validate JavaScript syntax with `node --check` where helpful).
- Maintain a running record of changes and ideas in `logs/AGENTS.md`.
