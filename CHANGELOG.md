## [v3.0.0] Dec 31, 2026

- **Breaking:** Ship as ES modules only; `require` builds are gone
- **Breaking:** Export the class as `SweeplineIntersections` from the main entry point, replacing `sweepline-intersections/dist/SweeplineIntersectionsClass`
- **Breaking:** Remove the bundled and minified `dist/` files, including the one for script tags; the package now ships its source
- Add TypeScript types for the `SweeplineIntersections` class
- Install `@types/geojson` with the package, so TypeScript users no longer need to add it
- Stop installing development tools (`ava`, `vitest`, and a Rollup plugin) as dependencies
- Update `robust-predicates` and `tinyqueue` to version 3

## 2.0.0
- More robust detection of intersections (inc on endpoints)
- Remove webpack and ava as dev dependencies, and move to vite & vitest

## 1.5.0
- Add buble to rollup build

## 1.4.0
- Add typsecript definitions

## 1.3.1
- Bug fix for unintended output.

## 1.3.0
- Add a second argument, `ignoreSelfIntersections` which only checks for intersections between different features.

## 1.2.2
- Fix the missing dist files for the class-based approach 

## 1.2.1
- Fix the missing dist folder from the package 

## 1.2.0
- Improve handling of detecting intersections across multiple rings  

## 1.1.2
- Fixed up some typos in the documentation.

## 1.1.1
- Add a class-based approach for advanced use.
- Fixed a bug with MultiPolygon looping.
