import TinyQueue from 'tinyqueue'

import {checkWhichEventIsLeft} from './compareEvents.js'
import fillEventQueue from './fillQueue.js'
import runCheck from './runCheck.js'

export {default as SweeplineIntersections} from './SweeplineIntersections.js'

export default function sweeplineIntersections (geojson, ignoreSelfIntersections) {
    const eventQueue = new TinyQueue([], checkWhichEventIsLeft)
    fillEventQueue(geojson, eventQueue)
    return runCheck(eventQueue, ignoreSelfIntersections)
}

