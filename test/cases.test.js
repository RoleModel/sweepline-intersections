import {test, expect} from 'vitest'
import fs from 'fs'
import path from 'path'

import sweepline, {SweeplineIntersections} from '../src/main'

const load = filepath => JSON.parse(fs.readFileSync(filepath, 'utf8'))

const listFixtures = (folder) => {
    const dir = path.join(__dirname, 'fixtures', folder)
    return fs.readdirSync(dir).filter(name => name.endsWith('.geojson')).map(name => path.join(dir, name))
}

const trueFixtures = listFixtures('simple')
const falseFixtures = listFixtures('notSimple')

test('simple fixtures', () => {
    for (const filepath of trueFixtures) {
        const geojson = load(filepath)
        const ips = sweepline(geojson)
        expect(ips.length).toBe(0)
    }
})


test('complex fixtures', () => {
    for (const filepath of falseFixtures) {
        const geojson = load(filepath)
        const ips = sweepline(geojson)
        expect(ips.length).toBe(geojson.properties.expectedIntersections)
    }
})

test('input data is not modified', () => {
    const geojson = load(path.join(__dirname, 'fixtures', 'notSimple', 'example.geojson'))
    const clonedData = JSON.parse(JSON.stringify(geojson))
    sweepline(geojson)
    expect(geojson).toEqual(clonedData)
})

test('ignoreSelfIntersections param works', () => {
    const geojson = load(path.join(__dirname, 'fixtures', 'notSimple', 'example.geojson'))
    const selfIntersectionsIgnored = sweepline(geojson, true)
    expect(selfIntersectionsIgnored.length).toBe(0)

    const intersections = sweepline(geojson, false)
    expect(intersections.length).toBe(3)
    expect(intersections[0]).toEqual([19.88085507071179, -9.98118374351003])
})

test('SweeplineIntersections checks several features against a cloned queue', () => {
    const line = coordinates => ({type: 'LineString', coordinates})
    const sl = new SweeplineIntersections()
    sl.addData(line([[0, 0], [2, 2]]))
    const origQueue = sl.cloneEventQueue()

    sl.addData(line([[0, 2], [2, 0]]), origQueue)
    expect(sl.getIntersections(true)).toEqual([[1, 1]])

    sl.addData(line([[5, 5], [6, 5]]), origQueue)
    expect(sl.getIntersections(true)).toEqual([])
})
