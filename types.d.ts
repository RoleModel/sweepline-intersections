import { FeatureCollection, Feature, GeometryObject } from "geojson";

declare namespace sweeplineIntersections {
  export type Intersection = [number, number];
}

declare function sweeplineIntersections(
  geojson: FeatureCollection<GeometryObject> | Feature<GeometryObject>,
  ignoreSelfIntersections: boolean
): [number, number][];

export default sweeplineIntersections;

export interface EventQueue {
  readonly length: number;
}

export class SweeplineIntersections {
  addData(
    geojson: FeatureCollection<GeometryObject> | Feature<GeometryObject> | GeometryObject,
    alternateEventQueue?: EventQueue
  ): void;
  cloneEventQueue(): EventQueue;
  getIntersections(ignoreSelfIntersections?: boolean): [number, number][];
}
