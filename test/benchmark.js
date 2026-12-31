import fs from 'fs'
import path from 'path'
import Benchmark from 'benchmark'
import bentleyOttmann from 'bentley-ottmann-intersections'
import gpsi from 'geojson-polygon-self-intersections'
import isects from '2d-polygon-self-intersections'

import sweepline from '../src/main.js'

const load = name => JSON.parse(fs.readFileSync(path.join('test', 'fixtures', 'notSimple', name), 'utf8'))

const regression = load('example1.geojson')
const switzerland = load('switzerlandKinked.geojson')
const chile = load('chileKinked.geojson')

const options = {
    onStart () { console.log(this.name) },
    onError (event) { console.log(event.target.error) },
    onCycle (event) { console.log(String(event.target)) },
    onComplete () {
        console.log(`- Fastest is ${this.filter('fastest').map('name')}`)
    }
}

// Switzerland (~700 vertices)
// gpsi x 4,557 ops/sec ±0.69% (96 runs sampled)
// bentleyOttmann x 6,600 ops/sec ±0.32% (100 runs sampled)
// sweepline x 4,428 ops/sec ±0.16% (101 runs sampled)
// isects x 64.23 ops/sec ±0.84% (68 runs sampled)
// - Fastest is bentleyOttmann
const suite = new Benchmark.Suite('Switzerland', options)
suite
    .add('gpsi', function () {
        gpsi(switzerland)
    })
    .add('bentleyOttmann', function () {
        bentleyOttmann(switzerland)
    })
    .add('sweepline', function () {
        sweepline(switzerland)
    })
    .add('isects', function () {
        isects(switzerland.geometry.coordinates[0])
    })
    .run()

// Simple Case (6 vertices)
// gpsi x 1,311,032 ops/sec ±0.09% (101 runs sampled)
// bentleyOttmann x 1,281,716 ops/sec ±0.09% (100 runs sampled)
// sweepline x 2,416,477 ops/sec ±0.14% (101 runs sampled)
// - Fastest is sweepline
const suite2 = new Benchmark.Suite('Simple Case', options)
suite2
    .add('gpsi', function () {
        gpsi(regression)
    })
    .add('bentleyOttmann', function () {
        bentleyOttmann(regression)
    })
    .add('sweepline', function () {
        sweepline(regression)
    })
    .run()

// Chile - Vertical geometry (17,000 vertices)
// sweepline x 57.19 ops/sec ±0.19% (75 runs sampled)
const suite3 = new Benchmark.Suite('Chile - Vertical geometry (17,000 vertices)', options)
suite3
    // .add('bentleyOttmann', function () {
    //     bentleyOttmann(chile)
    // })
    .add('sweepline', function () {
        sweepline(chile)
    })
    .run()

