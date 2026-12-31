# sweepline-intersections
A small and fast module using a sweepline algorithm to detect intersections between polygons and/or polylines.

## Documentation

### Install
````
npm install @rolemodel/sweepline-intersections
````

### Basic Use
Valid inputs: Geojson `Feature` or `Geometry` including `Polygon`, `LineString`, `MultiPolygon`, `MultiLineString`, as well as `FeatureCollection`.

Returns an array of intersection points eg, [[x1, y1], [x2, y2]] 

````js
    import findIntersections from '@rolemodel/sweepline-intersections'

    const box = {type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]]}
    const intersections = findIntersections(box)
    // returns an array of self-intersection points
````

Also accepts an optional boolean argument second which when set to true means the module won't detect self-intersections and will only report intersections between different features. This defaults to false.
eg 
````js
    import findIntersections from '@rolemodel/sweepline-intersections'
    const intersectionsBetweenFeature = findIntersections(featureCollection, true)
    // returns an array of intersection points between features
````

### Complex Use
This library also provide a class-based approach which is helpful if you want to check multiple geometries against a single geometry. This allows you to save the state of the initial event queue with the primary geometry.

````js
    import {SweeplineIntersections} from '@rolemodel/sweepline-intersections'

    // create the base instance
    const sl = new SweeplineIntersections()
    // populate the event queue with your primary geometry
    sl.addData(largeGeoJson)
    // clone the event queue in the original state so you can reuse it
    const origQueue = sl.cloneEventQueue()

    // now you can iterate through some other set of features saving
    // the overhead of having to populate the complete queue multiple times
    someOtherFeatureCollection.features.forEach(feature => {
        // add another feature to test against your original data
        sl.addData(feature, origQueue)
        // check if those two features intersect
        // add an optional boolean argument to ignore self-intersections 
        const intersectionPoints = sl.getIntersections(true)
    })
````

#### API
`new SweeplineIntersections()` - creates a new instance

`.addData(geojson, existingQueue)` - add geojson to the event queue. The second argument for an `existingQueue` is optional, and takes a queue generated from `.cloneEventQueue()`

`.cloneEventQueue()` - clones the state of the existing event queue that's been populated with geojson. Returns a queue that you can pass to the `addData` method

`.getIntersections(ignoreSelfIntersections)` - Checks for segment intersections. Accepts an optional boolean argument to ignore self intersections are only report intersections between features.


## Benchmarks
Tested against 
- bentley-ottmann-intersections - https://www.npmjs.com/package/bentley-ottmann-intersections
- gpsi - https://www.npmjs.com/package/geojson-polygon-self-intersections
- isects - https://www.npmjs.com/package/2d-polygon-self-intersections
````
// Switzerland (~700 vertices)
// gpsi x 4,557 ops/sec ±0.69% (96 runs sampled)
// bentleyOttmann x 6,600 ops/sec ±0.32% (100 runs sampled)
// sweepline x 4,428 ops/sec ±0.16% (101 runs sampled)
// isects x 64.23 ops/sec ±0.84% (68 runs sampled)
// - Fastest is bentleyOttmann

// Simple Case (6 vertices)
// gpsi x 1,311,032 ops/sec ±0.09% (101 runs sampled)
// bentleyOttmann x 1,281,716 ops/sec ±0.09% (100 runs sampled)
// sweepline x 2,416,477 ops/sec ±0.14% (101 runs sampled)
// - Fastest is sweepline (this library)

// Chile - Vertical geometry (17,000 vertices)
// sweepline x 57.19 ops/sec ±0.19% (75 runs sampled)
````

## Contributing
- For a live dev server run `npm run debug`. 
  - The geometry being tested can be modified in `debug/src/App.vue`
- There are a couple of test suites
  - `npm run test` runs all tests
  - `npm run test:e2e` does a general test that the correct number of self-intersections are found in the `test/fixtures` folder
  - `npm run test:unit` is unit style tests to make sure functions & methods do the right thing
    - these need some love


## Algorithm notes
The basic concept of this algorithm is based on a sweepline. Where this algorithm differs from the [bentley-ottmann algorithm](https://en.wikipedia.org/wiki/Bentley%E2%80%93Ottmann_algorithm) is that there is no use of a tree data structure to store the segments. The reason for the modification is because if you are dealing with polygons or polylines (rather than a random group of line segments) there is a reasonable assumption that there are going to be very few segments that lie on the same x plane.

Removing the tree structure greatly simplifies the code. The tree structure is replaced with a priority queue of segments which is sorted by the x vertex of the right endpoint of the segments. A priority queue is already used to sort the vertices which means only 1 data structure is required.

Bundled and minified, this module is about 6kb compared to about 14kb for the [bentley-ottmann-intersections](https://www.npmjs.com/package/bentley-ottmann-intersections) library. It is nearly twice as fast as bentley-ottmann on very small geometries.

Bentley-ottmann outperforms this library on larger geometries, such as the ~700 vertex benchmark above. However, the original author of both libraries was less confident in the results of bentley-ottmann-intersections, as it occasionally misses intersections and is much harder to write tests for due to the more complex logic.


### Algorithm Steps
- Vertices are entered into a priority queue sorted from left to right
- An empty priority queue is created to store segments encountered
- An item is removed from the priority queue
    - If the vertex is the left endpoint of a segment, we test it against every other segment in the segment queue for intersections with any intersection recorded. We then add the vertex (and it's associated right endpoint) to the segment queue.
    - When we encounter a right endpoint we remove the first item from the segment queue.

Each pair of segments are only tested once. And only segments that overlap on the x plane are tested against each other.
