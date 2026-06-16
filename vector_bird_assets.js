/**
 * Vector bird asset unit
 *
 * Extracted from the canonical Bird Asset Viewer.
 * Include this file before the main game script:
 *
 *   <script src="bird_asset_unit.js"></script>
 *
 * Browser API:
 *
 *   const duck = VectorBirdAssets.createActor('duck', { mode: 'marching' })
 *   duck.setPosition(100, 50)
 *   duck.update(deltaSeconds)
 *   duck.draw(context, { scale: 0.4, lineWidth: 1.5 })
 *
 * The geometry renderers remain private to this unit unless accessed through
 * VectorBirdAssets.renderers for advanced integration work.
 */

(function initialiseVectorBirdAssets(global) {
  'use strict'

class MarchingBird {
  static WIDTH = 340
  static HEIGHT = 200
  static AXIS_X = 170
  static CYCLE_DURATION = 880

  static COLOURS = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  static LEFT_WING_ANCHORS = Object.freeze({
    upper: Object.freeze([145, 80]),
    lower: Object.freeze([137, 104])
  })

  static RIGHT_WING_ANCHORS = Object.freeze({
    upper: Object.freeze([194, 79]),
    lower: Object.freeze([202, 103])
  })

  static MEDIUM_WING = Object.freeze([
    Object.freeze([140.0, 80.0]), Object.freeze([121.57, 79.06]), Object.freeze([110.76, 63.8]),
    Object.freeze([98.55, 55.26]), Object.freeze([86.07, 69.46]), Object.freeze([77.03, 86.21]),
    Object.freeze([71.86, 104.52]), Object.freeze([71.02, 123.53]), Object.freeze([74.1, 142.33]),
    Object.freeze([80.14, 160.4]), Object.freeze([82.83, 147.66]), Object.freeze([88.49, 159.59]),
    Object.freeze([97.11, 176.59]), Object.freeze([103.66, 180.22]), Object.freeze([103.12, 161.16]),
    Object.freeze([102.58, 142.1]), Object.freeze([108.3, 154.58]), Object.freeze([109.56, 144.54]),
    Object.freeze([110.54, 133.22]), Object.freeze([114.87, 139.5]), Object.freeze([114.34, 120.43]),
    Object.freeze([118.32, 116.49]), Object.freeze([127.11, 105.58]), Object.freeze([140.0, 100.0])
  ])

  static SMALL_WING = Object.freeze([
    Object.freeze([140.0, 80.0]), Object.freeze([128.37, 69.19]), Object.freeze([125.35, 50.84]),
    Object.freeze([112.29, 57.93]), Object.freeze([105.31, 75.43]), Object.freeze([100.76, 93.71]),
    Object.freeze([98.91, 112.46]), Object.freeze([99.84, 131.27]), Object.freeze([103.33, 149.79]),
    Object.freeze([109.07, 167.73]), Object.freeze([110.45, 160.6]), Object.freeze([111.46, 155.7]),
    Object.freeze([118.78, 173.05]), Object.freeze([128.91, 188.93]), Object.freeze([134.25, 189.89]),
    Object.freeze([129.97, 171.53]), Object.freeze([125.69, 153.17]), Object.freeze([124.39, 142.64]),
    Object.freeze([133.37, 159.21]), Object.freeze([131.63, 144.86]), Object.freeze([128.41, 126.28]),
    Object.freeze([131.23, 113.64]), Object.freeze([134.74, 109.3]), Object.freeze([140.0, 100.0])
  ])

  static MEDIUM_FEET = Object.freeze([
    Object.freeze([Object.freeze([159, 143]), Object.freeze([157, 151]), Object.freeze([155, 160]), Object.freeze([152, 171])]),
    Object.freeze([Object.freeze([155, 158]), Object.freeze([149, 165]), Object.freeze([144, 173])]),
    Object.freeze([Object.freeze([155, 158]), Object.freeze([161, 165]), Object.freeze([166, 171])])
  ])

  static SMALL_FEET = Object.freeze([
    Object.freeze([Object.freeze([157, 143]), Object.freeze([154, 149]), Object.freeze([149, 157]), Object.freeze([143, 166])]),
    Object.freeze([Object.freeze([149, 155]), Object.freeze([142, 160]), Object.freeze([136, 166])]),
    Object.freeze([Object.freeze([149, 155]), Object.freeze([156, 160]), Object.freeze([162, 166])])
  ])

  static BODY = Object.freeze({
    crop: Object.freeze({ x: 102, y: 158, width: 435, height: 238 }),
    paths: Object.freeze([
      Object.freeze({
        d: 'M1366.04,247.242C1361.922,248.147 1358.351,251.247 1355.116,255.684L1364.882,287.3L1375.972,258.829C1374.607,254.967 1371.378,251.104 1366.04,247.242Z',
        transforms: Object.freeze([Object.freeze([1, 0, 0, 1, -1049.731447, 0.713533])])
      }),
      Object.freeze({
        d: 'M1347.169,331.331C1366.329,338.68 1382.221,335.593 1394.375,320.568C1402.509,305.441 1402.985,283.06 1394.346,252.042',
        transforms: Object.freeze([Object.freeze([1, 0, 0, 1, -1049.731447, 0.713533])])
      }),
      Object.freeze({
        d: 'M1338.641,228.893L1336.628,201.667L1343.514,211.414L1346.904,179.208L1354.214,204.528L1364.808,168.72L1375.72,204.422L1383.347,181.857L1386.737,210.99L1394.683,201.243L1393.305,228.893',
        transforms: Object.freeze([Object.freeze([1, 0, 0, 1, -1049.731447, 0.713533])])
      }),
      Object.freeze({
        d: 'M1336.84,253.471C1324.236,290.034 1333.775,320.559 1347.606,331.674',
        transforms: Object.freeze([Object.freeze([1, 0, 0, 1, -1049.731447, 0.713533])])
      })
    ]),
    eyes: Object.freeze([
      Object.freeze({
        cx: 1351.639,
        cy: 242.938,
        rx: 11.587,
        ry: 12.084,
        transforms: Object.freeze([
          Object.freeze([1, 0, 0, 1, -1049.510441, -0.404124]),
          Object.freeze([1.042857, 0, 0, 1.041096, -63.38987, -10.976941])
        ])
      }),
      Object.freeze({
        cx: 1351.639,
        cy: 242.938,
        rx: 11.587,
        ry: 12.084,
        transforms: Object.freeze([
          Object.freeze([1, 0, 0, 1, -1049.510441, -0.404124]),
          Object.freeze([1.042857, 0, 0, 1.041096, -24.987071, -10.811412])
        ])
      })
    ])
  })

  static preparedBody = null

  static lerp(a, b, amount) {
    return a + (b - a) * amount
  }

  static smoothstep(amount) {
    return amount * amount * (3 - 2 * amount)
  }

  static getAnimationPhase(timeMs) {
    const wrapped = ((timeMs % MarchingBird.CYCLE_DURATION) + MarchingBird.CYCLE_DURATION)
      % MarchingBird.CYCLE_DURATION
    const halfCycle = MarchingBird.CYCLE_DURATION / 2
    const rawPhase = wrapped < halfCycle
      ? wrapped / halfCycle
      : 1 - (wrapped - halfCycle) / halfCycle
    return MarchingBird.smoothstep(rawPhase)
  }

  static prepareBody() {
    if (MarchingBird.preparedBody !== null) {
      return MarchingBird.preparedBody
    }

    const crop = MarchingBird.BODY.crop
    const fitScale = Math.min(
      MarchingBird.WIDTH / crop.width,
      MarchingBird.HEIGHT / crop.height
    )

    MarchingBird.preparedBody = {
      fitScale,
      offsetX: (MarchingBird.WIDTH - crop.width * fitScale) * 0.5,
      offsetY: (MarchingBird.HEIGHT - crop.height * fitScale) * 0.5,
      paths: MarchingBird.BODY.paths.map(definition => ({
        path: new Path2D(definition.d),
        transforms: definition.transforms
      }))
    }

    return MarchingBird.preparedBody
  }

  static tweenPointSets(fromPoints, toPoints, amount) {
    return fromPoints.map((point, index) => [
      MarchingBird.lerp(point[0], toPoints[index][0], amount),
      MarchingBird.lerp(point[1], toPoints[index][1], amount)
    ])
  }

  static mirrorPoints(points) {
    return points.map(([x, y]) => [MarchingBird.AXIS_X * 2 - x, y])
  }

  static anchorWing(points, upperAnchor, lowerAnchor) {
    const start = points[0]
    const end = points[points.length - 1]
    const sourceDx = end[0] - start[0]
    const sourceDy = end[1] - start[1]
    const targetDx = lowerAnchor[0] - upperAnchor[0]
    const targetDy = lowerAnchor[1] - upperAnchor[1]
    const sourceLength = Math.hypot(sourceDx, sourceDy) || 1
    const targetLength = Math.hypot(targetDx, targetDy) || 1
    const scale = targetLength / sourceLength
    const rotation = Math.atan2(targetDy, targetDx) - Math.atan2(sourceDy, sourceDx)
    const cosine = Math.cos(rotation)
    const sine = Math.sin(rotation)

    return points.map(([x, y]) => {
      const localX = (x - start[0]) * scale
      const localY = (y - start[1]) * scale
      return [
        upperAnchor[0] + localX * cosine - localY * sine,
        upperAnchor[1] + localX * sine + localY * cosine
      ]
    })
  }

  static traceSmoothPath(context, points) {
    context.beginPath()
    context.moveTo(points[0][0], points[0][1])

    for (let index = 0; index < points.length - 1; index += 1) {
      const previous = points[Math.max(0, index - 1)]
      const current = points[index]
      const next = points[index + 1]
      const following = points[Math.min(points.length - 1, index + 2)]
      const control1X = current[0] + (next[0] - previous[0]) / 6
      const control1Y = current[1] + (next[1] - previous[1]) / 6
      const control2X = next[0] - (following[0] - current[0]) / 6
      const control2Y = next[1] - (following[1] - current[1]) / 6

      context.bezierCurveTo(
        control1X,
        control1Y,
        control2X,
        control2Y,
        next[0],
        next[1]
      )
    }
  }

  static applyTransforms(context, transforms) {
    for (const transform of transforms) {
      context.transform(...transform)
    }
  }

  static strokePath(context, path, transforms, colour) {
    context.save()
    MarchingBird.applyTransforms(context, transforms)
    context.strokeStyle = colour
    context.stroke(path)
    context.restore()
  }

  static drawEye(context, eye) {
    context.save()
    MarchingBird.applyTransforms(context, eye.transforms)
    context.beginPath()
    context.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2)
    context.fillStyle = MarchingBird.COLOURS.mask
    context.strokeStyle = MarchingBird.COLOURS.eye
    context.fill()
    context.stroke()
    context.restore()
  }

  static drawBodyMask(context) {
    context.beginPath()
    context.moveTo(170, 43)
    context.bezierCurveTo(158, 44, 151, 58, 149, 78)
    context.bezierCurveTo(147, 98, 149, 122, 157, 136)
    context.bezierCurveTo(161, 142, 165, 145, 170, 145)
    context.bezierCurveTo(175, 145, 179, 142, 183, 136)
    context.bezierCurveTo(191, 122, 193, 98, 191, 78)
    context.bezierCurveTo(189, 58, 182, 44, 170, 43)
    context.closePath()
    context.fillStyle = MarchingBird.COLOURS.mask
    context.fill()
  }

  static drawBody(context, localLineWidth) {
    const prepared = MarchingBird.prepareBody()
    const crop = MarchingBird.BODY.crop

    context.save()
    context.translate(prepared.offsetX, prepared.offsetY)
    context.scale(prepared.fitScale, prepared.fitScale)
    context.translate(-crop.x, -crop.y)
    context.lineWidth = localLineWidth / prepared.fitScale
    context.lineCap = 'round'
    context.lineJoin = 'round'

    for (const bodyPath of prepared.paths) {
      MarchingBird.strokePath(
        context,
        bodyPath.path,
        bodyPath.transforms,
        MarchingBird.COLOURS.body
      )
    }

    for (const eye of MarchingBird.BODY.eyes) {
      MarchingBird.drawEye(context, eye)
    }

    context.restore()
  }

  static drawWingPair(context, wingPoints) {
    const leftAnchors = MarchingBird.LEFT_WING_ANCHORS
    const rightAnchors = MarchingBird.RIGHT_WING_ANCHORS
    const anchoredLeftWing = MarchingBird.anchorWing(
      wingPoints,
      leftAnchors.upper,
      leftAnchors.lower
    )
    const mirroredWing = MarchingBird.mirrorPoints(wingPoints)
    const anchoredRightWing = MarchingBird.anchorWing(
      mirroredWing,
      rightAnchors.upper,
      rightAnchors.lower
    )

    context.strokeStyle = MarchingBird.COLOURS.wing
    MarchingBird.traceSmoothPath(context, anchoredLeftWing)
    context.stroke()
    MarchingBird.traceSmoothPath(context, anchoredRightWing)
    context.stroke()
  }

  static drawFeet(context, feet) {
    context.strokeStyle = MarchingBird.COLOURS.body

    for (const foot of feet) {
      context.beginPath()
      context.moveTo(foot[0][0], foot[0][1])
      for (let index = 1; index < foot.length; index += 1) {
        context.lineTo(foot[index][0], foot[index][1])
      }
      context.stroke()

      const mirroredFoot = MarchingBird.mirrorPoints(foot)
      context.beginPath()
      context.moveTo(mirroredFoot[0][0], mirroredFoot[0][1])
      for (let index = 1; index < mirroredFoot.length; index += 1) {
        context.lineTo(mirroredFoot[index][0], mirroredFoot[index][1])
      }
      context.stroke()
    }
  }

  static drawAtPhase(context, x, y, scale, lineWidth, phase) {
    const clampedPhase = Math.max(0, Math.min(1, phase))
    const localLineWidth = lineWidth / Math.max(scale, 0.0001)
    const wings = MarchingBird.tweenPointSets(
      MarchingBird.MEDIUM_WING,
      MarchingBird.SMALL_WING,
      clampedPhase
    )
    const feet = MarchingBird.MEDIUM_FEET.map((foot, index) =>
      MarchingBird.tweenPointSets(foot, MarchingBird.SMALL_FEET[index], clampedPhase)
    )

    context.save()
    context.translate(
      x + MarchingBird.WIDTH * 0.5 * scale,
      y + MarchingBird.HEIGHT * 0.5 * scale
    )
    context.scale(scale, scale)
    context.translate(-MarchingBird.WIDTH * 0.5, -MarchingBird.HEIGHT * 0.5)
    context.lineWidth = localLineWidth
    context.lineCap = 'round'
    context.lineJoin = 'round'

    MarchingBird.drawWingPair(context, wings)
    MarchingBird.drawBodyMask(context)
    MarchingBird.drawBody(context, localLineWidth)
    MarchingBird.drawFeet(context, feet)

    context.restore()
  }

  draw(context, x, y, scale, lineWidth, timeMs) {
    MarchingBird.drawAtPhase(
      context,
      x,
      y,
      scale,
      lineWidth,
      MarchingBird.getAnimationPhase(timeMs)
    )
  }
}

// ============================================================
// MARCHING DUCK ASSET
// ============================================================

class MarchingDuck {
  static WIDTH = 575
  static HEIGHT = 440
  static AXIS_X = 507.12
  static CYCLE_DURATION = 900
  static WING_SAMPLE_COUNT = 180
  static BODY_SAMPLE_COUNT = 240
  static SOURCE_CROP = Object.freeze({ x: 220, y: 40, width: 575, height: 440 })

  static COLOURS = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  static WING_POSES = Object.freeze([
    Object.freeze({ offsetX: 0, offsetY: 0, path: 'M455.523,239.979C419.643,248.461 377.321,236.003 330.406,208.619C315.077,202.419 301.83,203.849 290.64,212.822C247.005,269.901 237.969,320.239 247.447,366.971C257.06,360.901 264.474,347.868 269.949,328.693C270.841,340.634 273.795,349.688 281.587,351.97C284.452,349.177 289.586,338.815 296.589,322.227C301.541,334.239 306.723,340.736 312.366,336.193C318.526,329.793 323.878,318.54 328.66,303.863C364.39,313.837 396.3,314.409 423.063,302.311' }),
    Object.freeze({ offsetX: -694.527, offsetY: -1.983, path: 'M1150.05,241.962C1143.404,238.045 1138.269,237.149 1134.209,238.405C1115.221,234.718 1101.898,243.492 1091.533,258.773C1055.881,318.01 1065.689,364.577 1082.804,409.107C1088.459,402.933 1091.483,388.34 1092.826,368.372C1094.221,380.693 1097.134,390.549 1105.435,391.649C1111.627,390.111 1109.513,367.894 1109.574,362.009C1109.647,354.885 1121.6,369.342 1121.6,369.342L1122.247,356.733L1122.247,349.297' })
  ])

  static BODY_POSES = Object.freeze([
    Object.freeze({ offsetX: 0, offsetY: 0, path: 'M468.199,221.759C456.576,245.052 443.527,266.919 429.145,287.453M429.145,287.453C415.501,312.883 415.544,336.857 434.317,358.838L451.388,389.099L445.18,417.808C423.815,429.214 412.576,441.835 408.453,455.31C425.851,446.68 437.956,447.388 443.628,459.449C453.204,449.744 466.124,449.325 481.907,456.862L461.733,415.48L470.527,388.323C494.334,399.599 519.483,399.807 546.05,388.323L556.654,414.187C543.087,428.192 533.836,442.425 533.376,457.121C550.603,449.819 563.48,449.767 570.362,459.707C579.288,449.932 591.351,449.568 605.795,456.345C609.495,448.786 594.856,434.678 569.586,416.773L563.637,385.219C603.56,343.225 603.289,301.6 568.034,260.296L551.998,220.724' }),
    Object.freeze({ offsetX: -689.577, offsetY: -1.449, path: 'M1157.776,223.208C1132.141,282.516 1128.198,277.717 1123.829,286.251C1106.632,331.066 1123.442,372.752 1150.986,381.947C1158.787,392.39 1162.692,405.128 1161.009,418.157C1147.084,430.232 1136.027,442.829 1131.588,456.63C1149.377,449.63 1160.57,450.051 1164.565,458.569C1176.732,450.159 1186.884,450.815 1195.602,457.923C1197.904,439.166 1189.205,426.46 1174.264,417.187L1174.911,391.323C1188.54,400.324 1204.926,402.584 1226.315,392.616L1226.315,416.864C1214.317,422.628 1204.152,436.641 1195.602,457.923C1212.889,448.92 1226.055,447.526 1232.134,459.216C1247.028,444.818 1257.549,448.601 1266.404,456.63C1268.091,448.888 1258.143,436.028 1238.277,418.804L1243.45,383.564C1279.977,368.024 1290.119,336.384 1275.78,289.807C1260.172,268.401 1248.116,245.441 1239.57,220.945' })
  ])

  static FIXED_BODY_PATHS = Object.freeze([
    new Path2D('M447.709,180.595C447.42,129.789 454.107,85.482 495.234,73.259L494.264,60.327L502.993,63.56L508.489,50.305L515.601,61.297L526.594,58.711L524.007,69.703C560.371,84.257 570.002,126.562 569.269,179.625'),
    new Path2D('M447.709,180.595C464.066,183.566 478.548,181.45 491.043,173.937C501.156,169.088 512.588,168.855 526.011,175.593C541.162,181.691 556.932,183.15 573.187,180.972C590.067,192.618 589.964,203.467 571.532,213.457C559.057,218.225 543.282,219.693 527.459,221.113C513.206,227.727 498.606,226.363 483.801,220.286C468.512,218.285 454.604,216.285 442.626,214.285C427.037,200.546 429.088,189.368 447.709,180.595'),
    new Path2D('M490.215,188.007L491.664,185.731'),
    new Path2D('M523.321,185.524L525.597,189.663'),
    new Path2D('M456.075,202.284C453.368,207.796 458.294,210.548 466.214,212.216C475.843,212.262 485.532,211.891 495.388,210.354C505.468,208.961 515.874,208.659 526.632,209.526C538.145,212.602 548.078,212.741 556.427,209.94C560.86,207.801 561.933,204.745 561.393,201.25')
  ])

  static EYES = Object.freeze([
    Object.freeze({ cx: 419.873, cy: 137.098, rx: 14.953, ry: 19.398, transform: Object.freeze([1.216216, 0, 0, 1.104167, -34.206107, 0.671491]) }),
    Object.freeze({ cx: 419.873, cy: 137.098, rx: 14.953, ry: 19.398, transform: Object.freeze([1.216216, 0, 0, 1.104167, 27.220705, 1.075614]) })
  ])

  static preparedWingFrames = null
  static preparedBodyFrames = null

  static lerp(a, b, amount) { return a + (b - a) * amount }
  static smoothstep(amount) { return amount * amount * (3 - 2 * amount) }

  static getAnimationPhase(timeMs) {
    const wrapped = ((timeMs % MarchingDuck.CYCLE_DURATION) + MarchingDuck.CYCLE_DURATION) % MarchingDuck.CYCLE_DURATION
    const halfCycle = MarchingDuck.CYCLE_DURATION / 2
    const raw = wrapped < halfCycle ? wrapped / halfCycle : 1 - (wrapped - halfCycle) / halfCycle
    return MarchingDuck.smoothstep(raw)
  }

  static cubicPoint(start, control1, control2, end, amount) {
    const inverse = 1 - amount
    const inverseSquared = inverse * inverse
    const amountSquared = amount * amount
    return {
      x: inverseSquared * inverse * start.x + 3 * inverseSquared * amount * control1.x + 3 * inverse * amountSquared * control2.x + amountSquared * amount * end.x,
      y: inverseSquared * inverse * start.y + 3 * inverseSquared * amount * control1.y + 3 * inverse * amountSquared * control2.y + amountSquared * amount * end.y
    }
  }

  static flattenPath(pathData, offsetX = 0, offsetY = 0) {
    const tokens = pathData.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []
    const points = []
    let index = 0
    let command = ''
    let current = { x: 0, y: 0 }
    const readNumber = () => Number(tokens[index++])

    while (index < tokens.length) {
      if (/^[A-Za-z]$/.test(tokens[index])) command = tokens[index++]
      if (command === 'M') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
        command = 'L'
      } else if (command === 'L') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
      } else if (command === 'C') {
        const control1 = { x: readNumber(), y: readNumber() }
        const control2 = { x: readNumber(), y: readNumber() }
        const end = { x: readNumber(), y: readNumber() }
        const start = { ...current }
        for (let step = 1; step <= 28; step += 1) {
          const point = MarchingDuck.cubicPoint(start, control1, control2, end, step / 28)
          points.push({ x: point.x + offsetX, y: point.y + offsetY })
        }
        current = end
      } else {
        throw new Error(`Unsupported marching duck path command: ${command}`)
      }
    }
    return points
  }

  static resample(points, count) {
    const distances = [0]
    let totalLength = 0
    for (let index = 1; index < points.length; index += 1) {
      totalLength += Math.hypot(points[index].x - points[index - 1].x, points[index].y - points[index - 1].y)
      distances.push(totalLength)
    }
    const result = []
    let segmentIndex = 1
    for (let sampleIndex = 0; sampleIndex < count; sampleIndex += 1) {
      const targetDistance = totalLength * sampleIndex / (count - 1)
      while (segmentIndex < distances.length - 1 && distances[segmentIndex] < targetDistance) segmentIndex += 1
      const startDistance = distances[segmentIndex - 1]
      const endDistance = distances[segmentIndex]
      const span = endDistance - startDistance
      const amount = span === 0 ? 0 : (targetDistance - startDistance) / span
      const start = points[segmentIndex - 1]
      const end = points[segmentIndex]
      result.push({ x: MarchingDuck.lerp(start.x, end.x, amount), y: MarchingDuck.lerp(start.y, end.y, amount) })
    }
    return result
  }

  static prepareWingFrames() {
    if (MarchingDuck.preparedWingFrames !== null) return MarchingDuck.preparedWingFrames
    MarchingDuck.preparedWingFrames = MarchingDuck.WING_POSES.map(pose => MarchingDuck.resample(MarchingDuck.flattenPath(pose.path, pose.offsetX, pose.offsetY), MarchingDuck.WING_SAMPLE_COUNT))
    return MarchingDuck.preparedWingFrames
  }

  static prepareBodyFrames() {
    if (MarchingDuck.preparedBodyFrames !== null) return MarchingDuck.preparedBodyFrames
    MarchingDuck.preparedBodyFrames = MarchingDuck.BODY_POSES.map(pose => MarchingDuck.resample(MarchingDuck.flattenPath(pose.path, pose.offsetX, pose.offsetY), MarchingDuck.BODY_SAMPLE_COUNT))
    return MarchingDuck.preparedBodyFrames
  }

  static applyViewTransform(context) {
    const crop = MarchingDuck.SOURCE_CROP
    const fitScale = Math.min(MarchingDuck.WIDTH / crop.width, MarchingDuck.HEIGHT / crop.height)
    const offsetX = (MarchingDuck.WIDTH - crop.width * fitScale) * 0.5
    const offsetY = (MarchingDuck.HEIGHT - crop.height * fitScale) * 0.5
    context.translate(offsetX, offsetY)
    context.scale(fitScale, fitScale)
    context.translate(-crop.x, -crop.y)
    return fitScale
  }

  static traceTweenedPath(context, fromPoints, toPoints, amount, mirror = false) {
    const firstX = MarchingDuck.lerp(fromPoints[0].x, toPoints[0].x, amount)
    const firstY = MarchingDuck.lerp(fromPoints[0].y, toPoints[0].y, amount)
    context.beginPath()
    context.moveTo(mirror ? MarchingDuck.AXIS_X * 2 - firstX : firstX, firstY)
    for (let index = 1; index < fromPoints.length; index += 1) {
      const x = MarchingDuck.lerp(fromPoints[index].x, toPoints[index].x, amount)
      const y = MarchingDuck.lerp(fromPoints[index].y, toPoints[index].y, amount)
      context.lineTo(mirror ? MarchingDuck.AXIS_X * 2 - x : x, y)
    }
  }

  static drawFixedUpperBody(context) {
    context.strokeStyle = MarchingDuck.COLOURS.body
    for (const path of MarchingDuck.FIXED_BODY_PATHS) context.stroke(path)
    for (const eye of MarchingDuck.EYES) {
      context.save()
      context.transform(...eye.transform)
      context.beginPath()
      context.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2)
      context.fillStyle = MarchingDuck.COLOURS.mask
      context.strokeStyle = MarchingDuck.COLOURS.eye
      context.fill()
      context.stroke()
      context.restore()
    }
  }

  static drawAtPhase(context, x, y, scale, lineWidth, phase) {
    const wingFrames = MarchingDuck.prepareWingFrames()
    const bodyFrames = MarchingDuck.prepareBodyFrames()
    context.save()
    context.translate(x, y)
    context.scale(scale, scale)
    const fitScale = MarchingDuck.applyViewTransform(context)
    context.lineWidth = lineWidth / (scale * fitScale)
    context.lineCap = 'round'
    context.lineJoin = 'round'

    context.strokeStyle = MarchingDuck.COLOURS.wing
    MarchingDuck.traceTweenedPath(context, wingFrames[0], wingFrames[1], phase, false)
    context.stroke()
    MarchingDuck.traceTweenedPath(context, wingFrames[0], wingFrames[1], phase, true)
    context.stroke()

    MarchingDuck.traceTweenedPath(context, bodyFrames[0], bodyFrames[1], phase, false)
    context.strokeStyle = MarchingDuck.COLOURS.body
    context.stroke()

    MarchingDuck.drawFixedUpperBody(context)
    context.restore()
  }

  draw(context, x, y, scale, lineWidth, timeMs) {
    MarchingDuck.drawAtPhase(context, x, y, scale, lineWidth, MarchingDuck.getAnimationPhase(timeMs))
  }
}


// ============================================================
// MARCHING VULTURE ASSET
// ============================================================

class MarchingVulture {
  static WIDTH = 430
  static HEIGHT = 270
  static AXIS_X = 355.58
  static CYCLE_DURATION = 880
  static WING_SAMPLE_COUNT = 180
  static BODY_SAMPLE_COUNT = 220
  static SOURCE_CROP = Object.freeze({ x: 100, y: 50, width: 510, height: 310 })

  static COLOURS = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  static WING_POSES = Object.freeze([
    Object.freeze({
      offsetX: 0,
      offsetY: 0,
      path: 'M307.863,140.629C283.856,135.94 266.526,128.215 266.238,112.744L254.923,77.99C249.341,66.838 240.71,65.385 229.059,73.544C146.575,134.831 117.153,203.675 124.627,260.525C134.663,249.981 142.097,238.786 147.719,227.139C137.634,255.603 133.949,279.319 140.969,295.092C147.433,275.768 154.515,258.766 163.186,247.722C157.31,275.77 154.959,298.855 163.995,305.916C171.761,275.619 180.289,248.945 190.263,229.132C184.441,254.469 183.542,271.75 189.859,277.223C193.083,268.032 201.295,245.872 210.065,222.262C208.81,237.71 209.482,251.678 213.75,253.871C217.032,236.12 221.262,218.368 227.303,200.617L230.271,225.346C230.271,225.346 238.738,180.43 239.547,184.472C240.355,188.513 250.102,192.713 250.102,192.713L262.197,182.658L289.341,184.077'
    }),
    Object.freeze({
      offsetX: -916.919613,
      offsetY: -7.486077,
      path: 'M1224.78,152.089L1215.676,151.262C1211.262,144.421 1206.848,139.397 1202.434,135.867C1195.722,132.975 1188.455,132.303 1180.087,136.033C1112.436,181.603 1082.654,247.934 1101.726,316.021C1109.151,303.943 1113.314,291.568 1115.882,279.048C1113.966,306.8 1119.349,327.777 1126.263,339.194C1130.522,300.546 1134.348,276.585 1137.724,267.952C1137.477,283.662 1139.121,296.378 1144.171,303.7C1145.537,281.525 1148.164,262.819 1153.062,250.356L1157.118,274.603L1166.553,228.089C1166.478,240.954 1167.952,250.206 1170.526,256.891L1178.705,214.327L1183.671,233.031L1191.948,199.263L1196.748,207.209L1208.17,197.608'
    })
  ])

  static BODY_POSES = Object.freeze([
    'M294.526,166.812L287.739,210.843L294.526,208.525L292.871,255.867L299.823,254.543C303.442,261.508 302.604,270.585 297.837,281.524L311.41,278.379C309.049,296.362 299.252,303.933 309.695,302.489C309.697,306.131 307.873,309.772 302.578,313.414C289.007,316.835 285.139,324.835 287.018,330.464L301.419,323.18C298.491,331.081 298.167,338.509 300.095,345.527C305.471,339.68 310.112,332.117 314.165,323.18L323.269,341.057C329.899,332.601 329.109,323.47 316.317,313.249L320.786,303.151C329.551,310.201 333.985,300.259 337.008,284.778C348.305,291.913 359.602,292.822 370.9,284.439C373.395,301.023 376.985,314.016 387.453,304.468L390.432,314.731C378.088,324.4 376.622,333.587 384.142,342.374C386.652,332.286 389.964,325.811 394.239,323.669L406.323,344.691C410.169,340.893 409.153,333.206 404.171,322.345L420.062,330.621C423.648,323.614 417.524,317.489 401.688,312.248L397.715,301.488C408.472,305.594 403.645,297.227 402.451,280.531C418.459,288.443 420.653,280.784 412.383,261.329C411.547,256.001 414.432,253.249 419.335,251.894L416.159,212.353L421.984,213.657C423.503,196.601 421.071,180.336 415.693,164.66',
    'M294.526,166.812L287.739,210.843L294.526,208.525L292.871,255.867L299.823,254.543C303.442,261.508 310.687,267.352 305.919,278.291L321.109,278.379C318.748,296.362 320.266,308.46 330.71,307.015C330.711,310.657 328.888,314.299 323.592,317.94C310.021,321.362 306.154,329.361 308.032,334.99L322.433,327.706C319.506,335.607 319.181,343.035 321.109,350.053C326.485,344.206 331.127,336.644 335.179,327.706L339.133,339.845L344.283,345.584C350.914,337.127 350.123,327.997 337.331,317.775L341.8,307.677C350.566,314.727 355,304.462 358.022,288.98C358.174,289.988 358.329,290.982 358.49,291.959C360.781,305.86 364.153,316.217 372.344,310.778C373.051,310.309 373.794,309.722 374.575,309.009L377.555,319.272C365.211,328.942 363.745,338.129 371.264,346.916C371.586,345.622 371.921,344.388 372.27,343.215C374.639,335.239 377.635,330.078 381.362,328.211L393.445,349.233C397.291,345.435 396.276,337.747 391.293,326.887L407.184,335.163C410.771,328.156 404.646,322.031 388.811,316.789L384.838,306.03C395.594,310.136 394.97,297.566 393.776,280.869C402.02,284.944 404.051,278.98 407.657,275.224C411.053,271.687 416.394,270.765 412.383,261.329C411.547,256.001 414.432,253.249 419.335,251.894L416.159,212.353L421.984,213.657C423.503,196.601 421.071,180.336 415.693,164.66'
  ])

  static FIXED_BODY_PATHS = Object.freeze([
    new Path2D('M323.211,92.894C322.388,68.548 346.469,54.785 359.421,57.923C385.264,64.184 386.248,71.829 388.388,93.152'),
    new Path2D('M348.775,67.352C350.825,66.492 352.7,66.328 354.403,66.856'),
    new Path2D('M359.535,66.525C364.209,66.817 368.216,68.687 371.618,71.987'),
    new Path2D('M341.988,72.815C342.416,71.431 343.15,70.557 344.968,71.491'),
    new Path2D('M321.742,115.294C319.456,129.511 337.551,145.011 346.002,147.076'),
    new Path2D('M347.591,118.473C344.277,122.459 342.513,126.64 341.976,130.973L357.271,173.263L370.594,136.043C369.561,125.276 368.483,120.263 366.872,117.943'),
    new Path2D('M325.167,128.303L318.281,172.93'),
    new Path2D('M324.68,131.458L314.308,132.541L315.633,141.281L301.861,141.81L312.454,150.815L291.796,166.574L309.409,162.866L305.039,169.619L313.117,167.898L299.742,184.451L313.646,179.948L304.642,195.972L316.56,190.41L311.528,209.479L323.048,201.666L323.843,221.529L334.304,211.862L338.542,229.077C338.542,229.077 349.401,214.776 348.871,215.968C348.341,217.159 355.095,234.772 355.095,234.772L363.57,216.895L370.191,230.931L377.607,210.009L388.73,221.264L387.936,198.753L400.119,208.287L393.365,189.615L407.799,195.707L394.425,181.008L408.594,182.067L398.53,168.163L419.32,164.19L396.676,152.802L406.607,144.327L392.703,141.678L398.662,134.792L382.506,137.441'),
    new Path2D('M389.374,113.181C387.364,133.232 379.688,144.664 367.525,149.266'),
    new Path2D('M383.088,135.608L390.533,171.447'),
    new Path2D('M352.57,111.904L359.562,109.574'),
    new Path2D('M347.485,127.477C354.209,120.563 359.972,119.773 364.435,127.265'),
    new Path2D('M335.698,80.429C340.168,77.203 344.637,77.449 349.106,80.098'),
    new Path2D('M352.913,74.305C355.071,73.202 357.112,73.209 359.038,74.305'),
    new Path2D('M361.686,79.767C367.603,76.242 372.536,76.436 376.419,80.595')
  ])

  static EYES = Object.freeze([
    Object.freeze({ cx: 300.488, cy: 89.076, rx: 9.093, ry: 11.113, transform: Object.freeze([1.713614, 0, 0, 1.399174, -179.340266, -19.732218]) }),
    Object.freeze({ cx: 300.488, cy: 89.076, rx: 9.093, ry: 11.113, transform: Object.freeze([1.713614, 0, 0, 1.399174, -139.348426, -19.467371]) })
  ])

  static preparedWingFrames = null
  static preparedBodyFrames = null

  static lerp(a, b, amount) {
    return a + (b - a) * amount
  }

  static smoothstep(amount) {
    return amount * amount * (3 - 2 * amount)
  }

  static getAnimationPhase(timeMs) {
    const wrapped = ((timeMs % MarchingVulture.CYCLE_DURATION) + MarchingVulture.CYCLE_DURATION)
      % MarchingVulture.CYCLE_DURATION
    const halfCycle = MarchingVulture.CYCLE_DURATION / 2
    const raw = wrapped < halfCycle
      ? wrapped / halfCycle
      : 1 - (wrapped - halfCycle) / halfCycle
    return MarchingVulture.smoothstep(raw)
  }

  static cubicPoint(start, control1, control2, end, amount) {
    const inverse = 1 - amount
    const inverseSquared = inverse * inverse
    const amountSquared = amount * amount
    return {
      x: inverseSquared * inverse * start.x
        + 3 * inverseSquared * amount * control1.x
        + 3 * inverse * amountSquared * control2.x
        + amountSquared * amount * end.x,
      y: inverseSquared * inverse * start.y
        + 3 * inverseSquared * amount * control1.y
        + 3 * inverse * amountSquared * control2.y
        + amountSquared * amount * end.y
    }
  }

  static flattenPath(pathData, offsetX = 0, offsetY = 0) {
    const tokens = pathData.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []
    const points = []
    let index = 0
    let command = ''
    let current = { x: 0, y: 0 }
    const readNumber = () => Number(tokens[index++])

    while (index < tokens.length) {
      if (/^[A-Za-z]$/.test(tokens[index])) {
        command = tokens[index++]
      }

      if (command === 'M') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
        command = 'L'
      } else if (command === 'L') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
      } else if (command === 'C') {
        const control1 = { x: readNumber(), y: readNumber() }
        const control2 = { x: readNumber(), y: readNumber() }
        const end = { x: readNumber(), y: readNumber() }
        const start = { ...current }
        for (let step = 1; step <= 28; step += 1) {
          const point = MarchingVulture.cubicPoint(start, control1, control2, end, step / 28)
          points.push({ x: point.x + offsetX, y: point.y + offsetY })
        }
        current = end
      } else {
        throw new Error(`Unsupported marching vulture path command: ${command}`)
      }
    }

    return points
  }

  static resample(points, count) {
    const distances = [0]
    let totalLength = 0

    for (let index = 1; index < points.length; index += 1) {
      totalLength += Math.hypot(
        points[index].x - points[index - 1].x,
        points[index].y - points[index - 1].y
      )
      distances.push(totalLength)
    }

    const result = []
    let segmentIndex = 1

    for (let sampleIndex = 0; sampleIndex < count; sampleIndex += 1) {
      const targetDistance = totalLength * sampleIndex / (count - 1)
      while (segmentIndex < distances.length - 1 && distances[segmentIndex] < targetDistance) {
        segmentIndex += 1
      }
      const startDistance = distances[segmentIndex - 1]
      const endDistance = distances[segmentIndex]
      const span = endDistance - startDistance
      const amount = span === 0 ? 0 : (targetDistance - startDistance) / span
      const start = points[segmentIndex - 1]
      const end = points[segmentIndex]
      result.push({
        x: MarchingVulture.lerp(start.x, end.x, amount),
        y: MarchingVulture.lerp(start.y, end.y, amount)
      })
    }

    return result
  }

  static prepareWingFrames() {
    if (MarchingVulture.preparedWingFrames !== null) {
      return MarchingVulture.preparedWingFrames
    }

    MarchingVulture.preparedWingFrames = MarchingVulture.WING_POSES.map(pose =>
      MarchingVulture.resample(
        MarchingVulture.flattenPath(pose.path, pose.offsetX, pose.offsetY),
        MarchingVulture.WING_SAMPLE_COUNT
      )
    )

    return MarchingVulture.preparedWingFrames
  }

  static prepareBodyFrames() {
    if (MarchingVulture.preparedBodyFrames !== null) {
      return MarchingVulture.preparedBodyFrames
    }

    MarchingVulture.preparedBodyFrames = MarchingVulture.BODY_POSES.map(pathData =>
      MarchingVulture.resample(
        MarchingVulture.flattenPath(pathData),
        MarchingVulture.BODY_SAMPLE_COUNT
      )
    )

    return MarchingVulture.preparedBodyFrames
  }

  static applyViewTransform(context) {
    const crop = MarchingVulture.SOURCE_CROP
    const fitScale = Math.min(
      MarchingVulture.WIDTH / crop.width,
      MarchingVulture.HEIGHT / crop.height
    )
    const offsetX = (MarchingVulture.WIDTH - crop.width * fitScale) * 0.5
    const offsetY = (MarchingVulture.HEIGHT - crop.height * fitScale) * 0.5
    context.translate(offsetX, offsetY)
    context.scale(fitScale, fitScale)
    context.translate(-crop.x, -crop.y)
    return fitScale
  }

  static traceTweenedPath(context, fromPoints, toPoints, amount, mirror = false, closePath = false) {
    const firstX = MarchingVulture.lerp(fromPoints[0].x, toPoints[0].x, amount)
    const firstY = MarchingVulture.lerp(fromPoints[0].y, toPoints[0].y, amount)
    context.beginPath()
    context.moveTo(mirror ? MarchingVulture.AXIS_X * 2 - firstX : firstX, firstY)

    for (let index = 1; index < fromPoints.length; index += 1) {
      const x = MarchingVulture.lerp(fromPoints[index].x, toPoints[index].x, amount)
      const y = MarchingVulture.lerp(fromPoints[index].y, toPoints[index].y, amount)
      context.lineTo(mirror ? MarchingVulture.AXIS_X * 2 - x : x, y)
    }

    if (closePath) {
      context.closePath()
    }
  }

  static drawFixedBody(context) {
    context.strokeStyle = MarchingVulture.COLOURS.body
    for (const bodyPath of MarchingVulture.FIXED_BODY_PATHS) {
      context.stroke(bodyPath)
    }

    for (const eye of MarchingVulture.EYES) {
      context.save()
      context.transform(...eye.transform)
      context.beginPath()
      context.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2)
      context.fillStyle = MarchingVulture.COLOURS.mask
      context.strokeStyle = MarchingVulture.COLOURS.eye
      context.fill()
      context.stroke()
      context.restore()
    }
  }

  static drawAtPhase(context, x, y, scale, lineWidth, phase) {
    const wingFrames = MarchingVulture.prepareWingFrames()
    const bodyFrames = MarchingVulture.prepareBodyFrames()
    const localLineWidth = lineWidth / Math.max(scale, 0.000001)

    context.save()
    context.translate(x, y)
    context.scale(scale, scale)
    const fitScale = MarchingVulture.applyViewTransform(context)
    context.lineWidth = localLineWidth / fitScale
    context.lineCap = 'round'
    context.lineJoin = 'round'

    context.strokeStyle = MarchingVulture.COLOURS.wing
    MarchingVulture.traceTweenedPath(context, wingFrames[0], wingFrames[1], phase, false, false)
    context.stroke()
    MarchingVulture.traceTweenedPath(context, wingFrames[0], wingFrames[1], phase, true, false)
    context.stroke()

    MarchingVulture.traceTweenedPath(context, bodyFrames[0], bodyFrames[1], phase, false, false)
    context.fillStyle = MarchingVulture.COLOURS.mask
    context.fill()
    context.strokeStyle = MarchingVulture.COLOURS.body
    context.stroke()

    MarchingVulture.drawFixedBody(context)
    context.restore()
  }

  draw(context, x, y, scale, lineWidth, timeMs) {
    MarchingVulture.drawAtPhase(
      context,
      x,
      y,
      scale,
      lineWidth,
      MarchingVulture.getAnimationPhase(timeMs)
    )
  }
}

// ============================================================
// FLYING VULTURE ASSET
// ============================================================

class FlyingVulture {
  static WIDTH = 770
  static HEIGHT = 320
  static AXIS_X = 406.079765632000
  static CYCLE_DURATION = 920
  static WING_SAMPLE_COUNT = 220
  static SOURCE_CROP = Object.freeze({ x: 20, y: 520, width: 770, height: 320 })

  static COLOURS = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  static WING_POSES = Object.freeze([
    Object.freeze({
      offsetX: 0,
      offsetY: 0,
      path: "M364.498,604.19C325.373,608.88 285.132,601.295 244.283,587.017C165.452,588.617 94.2,579.963 30.026,561.735C40.321,583.149 67.902,601.1 106.648,612.169L59.446,616.372C80.023,636.415 117.963,641.49 163.549,639.973L109.234,656.138C142.305,671.765 179.62,672.302 220.449,660.341L180.037,682.002C208.272,690.519 236.506,687.387 264.741,672.626L246.636,688.791C263.722,687.052 280.419,681.818 295.778,664.544L285.756,690.408C306.74,689.791 325.659,683.804 342.333,671.979"
    }),
    Object.freeze({
      offsetX: -864.127000,
      offsetY: 2.576000,
      path: "M1228.625,601.614C1182.076,587.177 1141.979,602.233 1104.862,630.913C1031.691,699.089 1010.825,760.925 1026.563,818.325C1044.644,799.643 1057.815,775.07 1068.996,748.108L1070.006,784.985C1079.791,772.412 1087.917,754.861 1094.254,731.943L1096.274,756.191C1105.825,741.22 1112.448,725.883 1116.48,710.222L1118.501,745.583C1133.297,724.896 1142.981,703.815 1148.81,682.438L1143.254,725.882C1152.775,710.11 1159.505,693.071 1161.439,673.851L1168.511,697.593C1175.69,685.129 1180.333,671.283 1182.656,656.17C1185.841,661.718 1188.759,667.107 1189.728,671.325C1194,663.174 1198.717,658.141 1203.872,656.17"
    })
  ])

  static BODY_PATHS = Object.freeze([
    new Path2D("M437.495,583.661C438.836,597.95 431.355,606.947 419.452,613.29"),
    new Path2D("M433.712,601.035L439.812,637.458"),
    new Path2D("M374.568,559.663C373.756,539.859 383.355,526.877 407.545,523.454C434.235,528.59 438.963,542.771 436.318,559.986"),
    new Path2D("M387.123,546.922C391.263,544.3 394.974,544.324 398.247,547.054"),
    new Path2D("M392.288,539.639C393.214,539.51 394.141,539.73 395.068,540.036"),
    new Path2D("M398.776,535.666C400.313,533.954 402.318,533.114 404.868,533.282C408.002,535.165 410.57,536.34 412.548,536.776C417.819,536.772 421.308,537.714 421.95,540.168"),
    new Path2D("M403.808,541.36C404.714,540.703 405.672,540.571 406.722,541.36"),
    new Path2D("M412.151,546.657C417.816,544.441 422.776,544.917 426.85,548.776"),
    new Path2D("M403.216,578.143L409.97,578.011"),
    new Path2D("M396.198,585.559L392.093,600.655C398.084,610.728 403.306,622.492 407.851,635.747L421.491,605.82L417.518,585.691"),
    new Path2D("M415.532,594.166C410.418,588.844 404.182,589.902 397.125,595.623"),
    new Path2D("M373.094,582.997C375.172,606.192 384.328,614.89 397.989,614.355"),
    new Path2D("M375.107,599.1C374.985,612.851 371.355,640.527 370.366,636.959C369.56,634.055 375.107,599.1 375.107,599.1L369.28,598.146L366.949,605.138L357.203,611.812L365.996,616.473L345.55,629.61L361.017,627.067L355.614,634.059L364.936,632.682L354.66,648.149L365.996,645.077L357.944,659.484L366.949,655.883L364.619,671.138L375.424,664.464L374.895,684.592L384.853,673.68L388.667,692.749L393.222,681.943L397.036,692.961L400.214,681.838L407.418,696.139L415.363,680.46L419.919,691.584L425.533,674.846L435.491,683.744L438.564,664.252L446.933,670.29L444.496,654.717L453.395,657.154L444.39,645.607L456.255,644.653L444.602,633.318L462.294,627.491L446.933,619.228L456.044,610.117L443.225,608.21L447.886,600.9L432.737,602.701"),
    new Path2D("M350.449,628.805C344.692,643.892 341.737,658.92 341.418,673.892L348.092,670.396L347.245,715.632C357.875,711.586 356.96,724.097 352.648,741.481C356.54,741.38 360.322,740.275 363.983,738.091C364.563,753.587 365.042,769.285 376.06,764.258C361.857,774.926 357.31,784.604 363.936,789.024C367.308,782.656 371.385,778.2 376.378,776.229C374.452,787.277 376.061,794.476 379.344,799.853C383.16,793.693 385.01,786.86 384.429,779.195L394.705,787.776C399.713,781.619 395.38,773.905 385.806,765.317C395.288,771.563 397.86,761.334 398.307,746.036"),
    new Path2D("M415.363,746.142C416.796,755.35 418.233,764.336 419.813,764.046C431.983,766.524 430.67,770.848 418.541,776.653L419.177,788.73L408.159,828.351L394.705,787.776"),
    new Path2D("M419.177,788.73C421.148,790.375 425.236,785.386 429.877,778.665C429.701,786.482 431.279,793.283 434.538,799.111C439.69,794.964 441.211,787.526 440.577,778.136C444.415,783.07 448.371,787.639 454.031,786.929C455.343,778.939 449.546,771.891 438.564,765.529C448.381,767.44 451.226,755.534 451.276,738.091C456.569,741.868 461.215,743.18 464.519,739.362C459.277,724.883 458.027,714.29 466.531,713.195C466.689,700.191 465.939,687.445 463.565,675.163C471.335,675.786 472.726,670.545 469.286,660.862C468.301,649.114 464.969,638.247 459.645,628.127")
  ])

  static EYES = Object.freeze([
    Object.freeze({ cx: 300.488, cy: 89.076, rx: 9.093, ry: 11.113, transform: Object.freeze([1.713614, 0, 0, 1.399174, -127.876519, 447.819363]) }),
    Object.freeze({ cx: 300.488, cy: 89.076, rx: 9.093, ry: 11.113, transform: Object.freeze([1.713614, 0, 0, 1.399174, -89.804837, 447.819363]) })
  ])

  static BODY_MASK = new Path2D(
    'M374,560C373,539 384,524 407,523C432,527 441,543 436,560' +
    'C441,577 445,590 447,607L462,627C469,650 470,684 466,713' +
    'C463,735 453,751 438,764C428,776 418,793 406,819' +
    'C394,793 384,776 374,764C359,751 349,735 347,715' +
    'L341,674C341,651 350,630 366,610C372,598 374,579 374,560Z'
  )

  static preparedWingFrames = null

  static lerp(a, b, amount) {
    return a + (b - a) * amount
  }

  static smoothstep(amount) {
    return amount * amount * (3 - 2 * amount)
  }

  static getAnimationPhase(timeMs) {
    const wrapped = ((timeMs % FlyingVulture.CYCLE_DURATION) + FlyingVulture.CYCLE_DURATION)
      % FlyingVulture.CYCLE_DURATION
    const halfCycle = FlyingVulture.CYCLE_DURATION / 2
    const raw = wrapped < halfCycle
      ? wrapped / halfCycle
      : 1 - (wrapped - halfCycle) / halfCycle
    return FlyingVulture.smoothstep(raw)
  }

  static cubicPoint(start, control1, control2, end, amount) {
    const inverse = 1 - amount
    const inverseSquared = inverse * inverse
    const amountSquared = amount * amount
    return {
      x: inverseSquared * inverse * start.x
        + 3 * inverseSquared * amount * control1.x
        + 3 * inverse * amountSquared * control2.x
        + amountSquared * amount * end.x,
      y: inverseSquared * inverse * start.y
        + 3 * inverseSquared * amount * control1.y
        + 3 * inverse * amountSquared * control2.y
        + amountSquared * amount * end.y
    }
  }

  static flattenPath(pathData, offsetX = 0, offsetY = 0) {
    const tokens = pathData.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []
    const points = []
    let index = 0
    let command = ''
    let current = { x: 0, y: 0 }
    const readNumber = () => Number(tokens[index++])

    while (index < tokens.length) {
      if (/^[A-Za-z]$/.test(tokens[index])) {
        command = tokens[index++]
      }

      if (command === 'M') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
        command = 'L'
      } else if (command === 'L') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
      } else if (command === 'C') {
        const control1 = { x: readNumber(), y: readNumber() }
        const control2 = { x: readNumber(), y: readNumber() }
        const end = { x: readNumber(), y: readNumber() }
        const start = { ...current }
        for (let step = 1; step <= 32; step += 1) {
          const point = FlyingVulture.cubicPoint(start, control1, control2, end, step / 32)
          points.push({ x: point.x + offsetX, y: point.y + offsetY })
        }
        current = end
      } else {
        throw new Error(`Unsupported flying vulture path command: ${command}`)
      }
    }

    return points
  }

  static resample(points, count) {
    const distances = [0]
    let totalLength = 0

    for (let index = 1; index < points.length; index += 1) {
      totalLength += Math.hypot(
        points[index].x - points[index - 1].x,
        points[index].y - points[index - 1].y
      )
      distances.push(totalLength)
    }

    const result = []
    let segmentIndex = 1

    for (let sampleIndex = 0; sampleIndex < count; sampleIndex += 1) {
      const targetDistance = totalLength * sampleIndex / (count - 1)
      while (segmentIndex < distances.length - 1 && distances[segmentIndex] < targetDistance) {
        segmentIndex += 1
      }
      const startDistance = distances[segmentIndex - 1]
      const endDistance = distances[segmentIndex]
      const span = endDistance - startDistance
      const amount = span === 0 ? 0 : (targetDistance - startDistance) / span
      const start = points[segmentIndex - 1]
      const end = points[segmentIndex]
      result.push({
        x: FlyingVulture.lerp(start.x, end.x, amount),
        y: FlyingVulture.lerp(start.y, end.y, amount)
      })
    }

    return result
  }

  static prepareWingFrames() {
    if (FlyingVulture.preparedWingFrames !== null) {
      return FlyingVulture.preparedWingFrames
    }

    FlyingVulture.preparedWingFrames = FlyingVulture.WING_POSES.map(pose =>
      FlyingVulture.resample(
        FlyingVulture.flattenPath(pose.path, pose.offsetX, pose.offsetY),
        FlyingVulture.WING_SAMPLE_COUNT
      )
    )

    return FlyingVulture.preparedWingFrames
  }

  static applyViewTransform(context) {
    const crop = FlyingVulture.SOURCE_CROP
    const fitScale = Math.min(
      FlyingVulture.WIDTH / crop.width,
      FlyingVulture.HEIGHT / crop.height
    )
    const offsetX = (FlyingVulture.WIDTH - crop.width * fitScale) * 0.5
    const offsetY = (FlyingVulture.HEIGHT - crop.height * fitScale) * 0.5
    context.translate(offsetX, offsetY)
    context.scale(fitScale, fitScale)
    context.translate(-crop.x, -crop.y)
    return fitScale
  }

  static traceTweenedWing(context, fromPoints, toPoints, amount, mirror) {
    const firstX = FlyingVulture.lerp(fromPoints[0].x, toPoints[0].x, amount)
    const firstY = FlyingVulture.lerp(fromPoints[0].y, toPoints[0].y, amount)
    context.beginPath()
    context.moveTo(mirror ? FlyingVulture.AXIS_X * 2 - firstX : firstX, firstY)

    for (let index = 1; index < fromPoints.length; index += 1) {
      const x = FlyingVulture.lerp(fromPoints[index].x, toPoints[index].x, amount)
      const y = FlyingVulture.lerp(fromPoints[index].y, toPoints[index].y, amount)
      context.lineTo(mirror ? FlyingVulture.AXIS_X * 2 - x : x, y)
    }
  }

  static drawBody(context) {
    context.fillStyle = FlyingVulture.COLOURS.mask
    context.fill(FlyingVulture.BODY_MASK)

    context.strokeStyle = FlyingVulture.COLOURS.body
    for (const bodyPath of FlyingVulture.BODY_PATHS) {
      context.stroke(bodyPath)
    }

    for (const eye of FlyingVulture.EYES) {
      context.save()
      context.transform(...eye.transform)
      context.beginPath()
      context.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2)
      context.fillStyle = FlyingVulture.COLOURS.mask
      context.strokeStyle = FlyingVulture.COLOURS.eye
      context.fill()
      context.stroke()
      context.restore()
    }
  }

  static drawAtPhase(context, x, y, scale, lineWidth, phase) {
    const wingFrames = FlyingVulture.prepareWingFrames()
    const localLineWidth = lineWidth / Math.max(scale, 0.000001)

    context.save()
    context.translate(x, y)
    context.scale(scale, scale)
    const fitScale = FlyingVulture.applyViewTransform(context)
    context.lineWidth = localLineWidth / fitScale
    context.lineCap = 'round'
    context.lineJoin = 'round'

    context.strokeStyle = FlyingVulture.COLOURS.wing
    FlyingVulture.traceTweenedWing(context, wingFrames[0], wingFrames[1], phase, false)
    context.stroke()
    FlyingVulture.traceTweenedWing(context, wingFrames[0], wingFrames[1], phase, true)
    context.stroke()

    FlyingVulture.drawBody(context)
    context.restore()
  }

  draw(context, x, y, scale, lineWidth, timeMs) {
    FlyingVulture.drawAtPhase(
      context,
      x,
      y,
      scale,
      lineWidth,
      FlyingVulture.getAnimationPhase(timeMs)
    )
  }
}

// ============================================================
// FLYING BIRD ASSET

class FlyingBird {
  static WIDTH = 560
  static HEIGHT = 290
  static AXIS_X = 280
  static CYCLE_DURATION = 1200
  static WING_SAMPLE_COUNT = 180

  static SOURCE_ORIGIN_X = 33.305904
  static SOURCE_ORIGIN_Y = 570

  static SOURCE_AXIS_X = 313.305904
  static LEFT_WING_ANCHOR_TOP = Object.freeze([286.461, 644.646])
  static LEFT_WING_ANCHOR_BOTTOM = Object.freeze([277.771, 686.236])

  static COLOURS = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  static WING_PATHS = Object.freeze([
    'M286.461,644.646C270.17,644.423 239.562,638.368 208.249,632.025C163.7,634.782 112.167,626.716 56.582,612.368C73.958,631.983 93.486,645.723 113.069,652.095L86.378,655.819C108.276,666.519 131.381,672.087 155.486,673.407L131.277,685.201C150.312,693.198 170.868,694.24 193.765,684.58L175.97,700.719C203.937,702.212 226.561,698.192 244.044,688.098L225.008,704.237C243.4,700.918 261.034,695.072 277.771,686.236',
    'M809.948,644.395C786.014,644.621 762.87,650.901 740.26,661.279C726.612,676.614 684.005,696.872 626.211,719.711C655.923,724.111 677.996,724.692 685.636,718.056L666.269,737.257C689.059,733.656 708.919,728.003 722.88,718.222L705.499,738.913C723.62,737.091 739.962,729.755 753.668,714.249L743.074,734.609C757.943,730.119 772.403,720.73 785.946,700.344L777.173,718.553L800.016,690.909',
    'M1334.973,653.583C1271.193,644.636 1230.145,689.849 1198.864,758.332C1190.614,785.886 1189.853,814.279 1196.723,843.527L1226.344,783.226L1229.577,808.12L1253.501,754.129L1254.317,777.903C1264.198,756.617 1277.665,736.227 1296.586,717.201L1291.925,732.985C1297.558,725.279 1309.141,711.213 1309.472,710.925C1310.53,710.006 1310.106,717.733 1311.18,716.892C1312.836,715.594 1316.994,707.108 1318.689,706.004C1321.777,703.993 1324.93,702.312 1328.156,700.992'
  ])

  static BODY = Object.freeze({
    crest: 'M285.634,629.542L285.634,610.092L291.634,620.851L296.6,591.677L303.014,611.747L313.153,581.952L323.912,610.92L331.568,590.849L334.258,621.886L341.293,612.368L341.914,629.542',
    brow: 'M309.59,640.344C312.373,638.025 314.695,638.009 316.573,640.209',
    beak: 'M305.725,645.294L312.98,658.651L320.98,644.141',
    body: 'M286.47,645.294C286.574,651.644 287.789,656.142 290.606,657.973C279.181,670.771 275.158,685.493 277.656,701.908L267.214,701.569L278.876,713.841L272.096,730.316L283.487,726.858L287.012,734.859L282.605,773.166L292.504,756.962L293.046,785.981L301.25,761.166L313.251,819.949L325.794,760.759L333.388,785.981L333.795,756.08L343.965,773.031L339.015,734.52L343.219,725.163L353.321,729.231L347.152,714.044C347.152,714.044 360.373,701.84 360.44,701.501C360.508,701.162 349.253,702.45 349.253,702.45C351.38,687.385 348.688,672.382 336.71,657.498C338.7,653.039 339.444,648.962 339.083,645.226',
    eyes: Object.freeze([
      Object.freeze({
        cx: 301.967,
        cy: 639.75,
        rx: 10.594,
        ry: 10.511,
        transform: Object.freeze([1.117188, 0, 0, 1.165354, -40.269878, -109.344277])
      }),
      Object.freeze({
        cx: 301.967,
        cy: 639.75,
        rx: 10.594,
        ry: 10.511,
        transform: Object.freeze([1.117188, 0, 0, 1.165354, -7.82613, -109.509806])
      })
    ])
  })

  static preparedBody = null
  static preparedWingFrames = null

  static lerp(a, b, amount) {
    return a + (b - a) * amount
  }

  static smoothstep(amount) {
    return amount * amount * (3 - 2 * amount)
  }

  static getAnimationState(timeMs) {
    const sequence = [0, 2]
    const segmentDuration = FlyingBird.CYCLE_DURATION / sequence.length
    const wrapped = ((timeMs % FlyingBird.CYCLE_DURATION) + FlyingBird.CYCLE_DURATION)
      % FlyingBird.CYCLE_DURATION
    const segmentIndex = Math.floor(wrapped / segmentDuration)
    const rawAmount = (wrapped % segmentDuration) / segmentDuration
    return {
      fromFrame: sequence[segmentIndex],
      toFrame: sequence[(segmentIndex + 1) % sequence.length],
      amount: FlyingBird.smoothstep(rawAmount)
    }
  }

  static cubicPoint(start, control1, control2, end, amount) {
    const inverse = 1 - amount
    const inverseSquared = inverse * inverse
    const amountSquared = amount * amount
    return {
      x: inverseSquared * inverse * start.x
        + 3 * inverseSquared * amount * control1.x
        + 3 * inverse * amountSquared * control2.x
        + amountSquared * amount * end.x,
      y: inverseSquared * inverse * start.y
        + 3 * inverseSquared * amount * control1.y
        + 3 * inverse * amountSquared * control2.y
        + amountSquared * amount * end.y
    }
  }

  static flattenPath(pathData) {
    const tokens = pathData.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []
    const points = []
    let index = 0
    let command = ''
    let current = { x: 0, y: 0 }
    const readNumber = () => Number(tokens[index++])

    while (index < tokens.length) {
      if (/^[A-Za-z]$/.test(tokens[index])) {
        command = tokens[index++]
      }

      if (command === 'M') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ ...current })
        command = 'L'
      } else if (command === 'L') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ ...current })
      } else if (command === 'C') {
        const control1 = { x: readNumber(), y: readNumber() }
        const control2 = { x: readNumber(), y: readNumber() }
        const end = { x: readNumber(), y: readNumber() }
        const start = { ...current }
        for (let step = 1; step <= 28; step += 1) {
          points.push(FlyingBird.cubicPoint(start, control1, control2, end, step / 28))
        }
        current = end
      } else {
        throw new Error(`Unsupported flying bird path command: ${command}`)
      }
    }

    return points
  }

  static resample(points, count) {
    const distances = [0]
    let totalLength = 0

    for (let index = 1; index < points.length; index += 1) {
      totalLength += Math.hypot(
        points[index].x - points[index - 1].x,
        points[index].y - points[index - 1].y
      )
      distances.push(totalLength)
    }

    const result = []
    let segment = 1

    for (let sampleIndex = 0; sampleIndex < count; sampleIndex += 1) {
      const target = totalLength * sampleIndex / (count - 1)
      while (segment < distances.length - 1 && distances[segment] < target) {
        segment += 1
      }

      const previousDistance = distances[segment - 1]
      const nextDistance = distances[segment]
      const distanceRange = Math.max(nextDistance - previousDistance, 0.000001)
      const localAmount = (target - previousDistance) / distanceRange
      const previous = points[segment - 1]
      const next = points[segment]

      result.push({
        x: FlyingBird.lerp(previous.x, next.x, localAmount),
        y: FlyingBird.lerp(previous.y, next.y, localAmount)
      })
    }

    return result
  }

  static alignWingToBody(points) {
    const sourceStart = points[0]
    const sourceEnd = points[points.length - 1]
    const targetStart = {
      x: FlyingBird.LEFT_WING_ANCHOR_TOP[0],
      y: FlyingBird.LEFT_WING_ANCHOR_TOP[1]
    }
    const targetEnd = {
      x: FlyingBird.LEFT_WING_ANCHOR_BOTTOM[0],
      y: FlyingBird.LEFT_WING_ANCHOR_BOTTOM[1]
    }

    const sourceDx = sourceEnd.x - sourceStart.x
    const sourceDy = sourceEnd.y - sourceStart.y
    const targetDx = targetEnd.x - targetStart.x
    const targetDy = targetEnd.y - targetStart.y
    const sourceLength = Math.max(Math.hypot(sourceDx, sourceDy), 0.000001)
    const targetLength = Math.hypot(targetDx, targetDy)
    const scale = targetLength / sourceLength
    const rotation = Math.atan2(targetDy, targetDx) - Math.atan2(sourceDy, sourceDx)
    const cosine = Math.cos(rotation)
    const sine = Math.sin(rotation)

    return points.map(point => {
      const localX = (point.x - sourceStart.x) * scale
      const localY = (point.y - sourceStart.y) * scale
      const rotatedX = localX * cosine - localY * sine
      const rotatedY = localX * sine + localY * cosine
      return {
        x: targetStart.x + rotatedX - FlyingBird.SOURCE_ORIGIN_X,
        y: targetStart.y + rotatedY - FlyingBird.SOURCE_ORIGIN_Y
      }
    })
  }

  static prepareWingFrames() {
    if (FlyingBird.preparedWingFrames !== null) {
      return FlyingBird.preparedWingFrames
    }

    FlyingBird.preparedWingFrames = FlyingBird.WING_PATHS.map(pathData => {
      const flattened = FlyingBird.flattenPath(pathData)
      const aligned = FlyingBird.alignWingToBody(flattened)
      return FlyingBird.resample(aligned, FlyingBird.WING_SAMPLE_COUNT)
    })

    return FlyingBird.preparedWingFrames
  }

  static prepareBody() {
    if (FlyingBird.preparedBody !== null) {
      return FlyingBird.preparedBody
    }

    FlyingBird.preparedBody = {
      crest: new Path2D(FlyingBird.BODY.crest),
      brow: new Path2D(FlyingBird.BODY.brow),
      beak: new Path2D(FlyingBird.BODY.beak),
      body: new Path2D(FlyingBird.BODY.body)
    }

    return FlyingBird.preparedBody
  }

  static traceWing(context, fromPoints, toPoints, amount, mirror) {
    const firstX = FlyingBird.lerp(fromPoints[0].x, toPoints[0].x, amount)
    const firstY = FlyingBird.lerp(fromPoints[0].y, toPoints[0].y, amount)

    context.beginPath()
    context.moveTo(mirror ? FlyingBird.AXIS_X * 2 - firstX : firstX, firstY)

    for (let index = 1; index < fromPoints.length; index += 1) {
      const x = FlyingBird.lerp(fromPoints[index].x, toPoints[index].x, amount)
      const y = FlyingBird.lerp(fromPoints[index].y, toPoints[index].y, amount)
      context.lineTo(mirror ? FlyingBird.AXIS_X * 2 - x : x, y)
    }
  }

  static drawBody(context) {
    const preparedBody = FlyingBird.prepareBody()

    context.save()
    context.translate(-FlyingBird.SOURCE_ORIGIN_X, -FlyingBird.SOURCE_ORIGIN_Y)

    context.fillStyle = FlyingBird.COLOURS.mask
    context.strokeStyle = FlyingBird.COLOURS.body
    context.fill(preparedBody.body)
    context.stroke(preparedBody.body)
    context.stroke(preparedBody.crest)
    context.stroke(preparedBody.brow)
    context.stroke(preparedBody.beak)

    for (const eye of FlyingBird.BODY.eyes) {
      context.save()
      context.transform(...eye.transform)
      context.beginPath()
      context.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2)
      context.fillStyle = FlyingBird.COLOURS.mask
      context.strokeStyle = FlyingBird.COLOURS.eye
      context.fill()
      context.stroke()
      context.restore()
    }

    context.restore()
  }

  static drawPose(context, x, y, scale, lineWidth, poseIndex) {
    FlyingBird.drawBetweenPoses(context, x, y, scale, lineWidth, poseIndex, poseIndex, 0)
  }

  static drawBetweenPoses(
    context,
    x,
    y,
    scale,
    lineWidth,
    fromFrameIndex,
    toFrameIndex,
    amount
  ) {
    const wingFrames = FlyingBird.prepareWingFrames()
    const fromWing = wingFrames[fromFrameIndex]
    const toWing = wingFrames[toFrameIndex]
    const localLineWidth = lineWidth / Math.max(scale, 0.000001)

    context.save()
    context.translate(x, y)
    context.scale(scale, scale)
    context.lineWidth = localLineWidth
    context.lineCap = 'round'
    context.lineJoin = 'round'

    context.strokeStyle = FlyingBird.COLOURS.wing
    FlyingBird.traceWing(context, fromWing, toWing, amount, false)
    context.stroke()
    FlyingBird.traceWing(context, fromWing, toWing, amount, true)
    context.stroke()

    FlyingBird.drawBody(context)
    context.restore()
  }

  draw(context, x, y, scale, lineWidth, timeMs) {
    const state = FlyingBird.getAnimationState(timeMs)
    FlyingBird.drawBetweenPoses(
      context,
      x,
      y,
      scale,
      lineWidth,
      state.fromFrame,
      state.toFrame,
      state.amount
    )
  }
}

class FlyingDuck {
  static WIDTH = 820
  static HEIGHT = 360
  static AXIS_X = 508.691557500
  static CYCLE_DURATION = 920
  static WING_SAMPLE_COUNT = 240
  static VIEW_CROP = Object.freeze({ x: 130, y: 535, width: 760, height: 325 })

  static COLOURS = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  static EYES = Object.freeze([
    Object.freeze({ cx: 682.095, cy: 589.383, rx: 17.383, ry: 21.492, transform: Object.freeze([1, 0, 0, 0.975906, -203.541074, 63.88415]) }),
    Object.freeze({ cx: 682.095, cy: 589.383, rx: 17.383, ry: 21.492, transform: Object.freeze([1, 0, 0, 0.975906, -143.265811, 63.677018]) })
  ])

  static BODY_PATHS = Object.freeze([
    new Path2D("M448.861,670.12C465.037,671.697 479.635,669.441 491.944,661.628C506.1,654.478 518.662,655.935 530.057,663.699C537.757,670.341 549.836,672.385 568.583,667.427C591.044,680.741 588.172,692.295 570.862,702.847C556.904,706.461 545.858,706.644 535.235,706.368C517.491,715.526 499.746,715.644 482.002,706.575C465.854,708.765 451.753,705.835 438.919,699.74C425.585,681.293 434.064,678.038 448.861,670.12Z"),
    new Path2D("M490.909,672.398L492.98,674.677"),
    new Path2D("M525.085,672.191L524.464,677.37"),
    new Path2D("M457.768,688.555C451.834,692.283 454.104,696.011 464.189,699.74C472.976,700.858 482.26,700.486 492.152,698.29C504.932,694.341 516.654,695.334 527.778,699.118C536.468,701.139 545.522,702.434 556.984,698.911C561.914,695.804 562.894,692.697 561.748,689.59"),
    new Path2D("M467.503,708.025C464.41,720.668 454.373,736.876 444.097,753.387C435.32,789.979 454.764,810.902 478.274,821.533L469.574,832.718C472.987,837.384 476.863,838.34 481.381,834.168L483.038,848.874L495.466,840.382L501.887,850.324L508.101,833.754L512.45,852.603L520.736,838.932C524.067,844.405 528.383,846.923 533.371,847.424L533.992,833.132C537.799,835.277 541.854,835.683 546.213,833.961L537.099,823.604C572.098,805.807 582.536,780.298 570.033,747.587C562.864,738.477 555.936,725.282 549.32,706.782"),
    new Path2D("M478.274,821.533C495.467,833.224 514.934,834.56 537.099,823.604"),
    new Path2D("M450.447,668.935C445.882,635.966 452.694,600.724 471.763,577.766C478.603,569.531 485.215,567.57 495.974,561.285L495.88,549.569L502.301,556.405L511.208,539.006L515.765,555.162L527.571,547.084L522.393,561.79C560.886,571.973 568.537,617.482 569.412,668.049")
  ])

  static BODY_MASK_PATHS = Object.freeze([
    new Path2D("M448.861,670.12C465.037,671.697 479.635,669.441 491.944,661.628C506.1,654.478 518.662,655.935 530.057,663.699C537.757,670.341 549.836,672.385 568.583,667.427C591.044,680.741 588.172,692.295 570.862,702.847C556.904,706.461 545.858,706.644 535.235,706.368C517.491,715.526 499.746,715.644 482.002,706.575C465.854,708.765 451.753,705.835 438.919,699.74C425.585,681.293 434.064,678.038 448.861,670.12Z"),
    new Path2D("M467.503,708.025C464.41,720.668 454.373,736.876 444.097,753.387C435.32,789.979 454.764,810.902 478.274,821.533L469.574,832.718C472.987,837.384 476.863,838.34 481.381,834.168L483.038,848.874L495.466,840.382L501.887,850.324L508.101,833.754L512.45,852.603L520.736,838.932C524.067,844.405 528.383,846.923 533.371,847.424L533.992,833.132C537.799,835.277 541.854,835.683 546.213,833.961L537.099,823.604C572.098,805.807 582.536,780.298 570.033,747.587C562.864,738.477 555.936,725.282 549.32,706.782"),
    new Path2D("M450.447,668.935C445.882,635.966 452.694,600.724 471.763,577.766C478.603,569.531 485.215,567.57 495.974,561.285L495.88,549.569L502.301,556.405L511.208,539.006L515.765,555.162L527.571,547.084L522.393,561.79C560.886,571.973 568.537,617.482 569.412,668.049")
  ])

  static WING_POSES = Object.freeze([
    Object.freeze({
      offsetX: 0,
      offsetY: 0,
      path: "M435.651,696.313C403.738,695.728 371.826,691.666 339.913,684.868C282.03,693.791 213.067,695.545 143.361,696.818C168.521,716.346 197.631,725.998 228.317,731.711L183.533,734.648C198.201,746.551 226.02,753.796 273.829,753.961L243.488,772.672C262.199,777.455 289.712,775.252 308.423,762.769L295.809,784.966C318.819,786.998 345.147,781.908 367.467,767.368L346.143,788.349C365.386,785.464 385.782,775.444 404.334,764.274L393.679,784.303C393.964,787.158 437.622,763.532 441.768,756.947"
    }),
    Object.freeze({
      offsetX: -688.198000,
      offsetY: 0.231000,
      path: "M1147.31,705.535C1153.308,711.068 1132.887,707.439 1064.632,696.04C1000.908,716.184 973.348,787.292 973.352,865.84C986.985,852.478 998.434,834.437 1007.234,810.719C1001.883,826.992 1000.783,839.684 1008.553,844.908C1016.863,834.847 1019.622,821.661 1023.404,802.321C1024.936,813.972 1028.04,822.165 1033.024,826.222C1038.513,820.539 1041.743,809.96 1043.089,795.302C1044.516,803.135 1047.04,807.952 1051.229,808.191C1056.809,802.295 1059.905,791.845 1061.343,778.355L1070.445,789.48C1082.566,784.666 1094.092,776.283 1104.832,763.184L1106.126,774.363C1111.3,773.101 1118.577,768.335 1129.966,756.716"
    })
  ])

  static preparedWingFrames = null

  static lerp(a, b, amount) {
    return a + (b - a) * amount
  }

  static smoothstep(amount) {
    return amount * amount * (3 - 2 * amount)
  }

  static getAnimationPhase(timeMs) {
    const wrapped = ((timeMs % FlyingDuck.CYCLE_DURATION) + FlyingDuck.CYCLE_DURATION)
      % FlyingDuck.CYCLE_DURATION
    const halfCycle = FlyingDuck.CYCLE_DURATION / 2
    const rawPhase = wrapped < halfCycle
      ? wrapped / halfCycle
      : 1 - (wrapped - halfCycle) / halfCycle
    return FlyingDuck.smoothstep(rawPhase)
  }

  static cubicPoint(start, control1, control2, end, amount) {
    const inverse = 1 - amount
    const inverseSquared = inverse * inverse
    const amountSquared = amount * amount
    return {
      x: inverseSquared * inverse * start.x
        + 3 * inverseSquared * amount * control1.x
        + 3 * inverse * amountSquared * control2.x
        + amountSquared * amount * end.x,
      y: inverseSquared * inverse * start.y
        + 3 * inverseSquared * amount * control1.y
        + 3 * inverse * amountSquared * control2.y
        + amountSquared * amount * end.y
    }
  }

  static flattenPath(pathData, offsetX = 0, offsetY = 0) {
    const tokens = pathData.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) || []
    const points = []
    let index = 0
    let command = ''
    let current = { x: 0, y: 0 }
    const readNumber = () => Number(tokens[index++])

    while (index < tokens.length) {
      if (/^[A-Za-z]$/.test(tokens[index])) {
        command = tokens[index++]
      }

      if (command === 'M') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
        command = 'L'
      } else if (command === 'L') {
        current = { x: readNumber(), y: readNumber() }
        points.push({ x: current.x + offsetX, y: current.y + offsetY })
      } else if (command === 'C') {
        const control1 = { x: readNumber(), y: readNumber() }
        const control2 = { x: readNumber(), y: readNumber() }
        const end = { x: readNumber(), y: readNumber() }
        const start = { ...current }
        for (let step = 1; step <= 32; step += 1) {
          const point = FlyingDuck.cubicPoint(start, control1, control2, end, step / 32)
          points.push({ x: point.x + offsetX, y: point.y + offsetY })
        }
        current = end
      } else {
        throw new Error(`Unsupported flying duck path command: ${command}`)
      }
    }

    return points
  }

  static resample(points, count) {
    const distances = [0]
    let totalLength = 0

    for (let index = 1; index < points.length; index += 1) {
      totalLength += Math.hypot(
        points[index].x - points[index - 1].x,
        points[index].y - points[index - 1].y
      )
      distances.push(totalLength)
    }

    const result = []
    let segmentIndex = 1

    for (let sampleIndex = 0; sampleIndex < count; sampleIndex += 1) {
      const targetDistance = totalLength * sampleIndex / (count - 1)
      while (segmentIndex < distances.length - 1 && distances[segmentIndex] < targetDistance) {
        segmentIndex += 1
      }
      const startDistance = distances[segmentIndex - 1]
      const endDistance = distances[segmentIndex]
      const span = endDistance - startDistance
      const amount = span === 0 ? 0 : (targetDistance - startDistance) / span
      const start = points[segmentIndex - 1]
      const end = points[segmentIndex]
      result.push({
        x: FlyingDuck.lerp(start.x, end.x, amount),
        y: FlyingDuck.lerp(start.y, end.y, amount)
      })
    }

    return result
  }

  static prepareWingFrames() {
    if (FlyingDuck.preparedWingFrames !== null) {
      return FlyingDuck.preparedWingFrames
    }

    FlyingDuck.preparedWingFrames = FlyingDuck.WING_POSES.map(pose =>
      FlyingDuck.resample(
        FlyingDuck.flattenPath(pose.path, pose.offsetX, pose.offsetY),
        FlyingDuck.WING_SAMPLE_COUNT
      )
    )

    return FlyingDuck.preparedWingFrames
  }

  static applyViewTransform(context) {
    const crop = FlyingDuck.VIEW_CROP
    const fitScale = Math.min(
      FlyingDuck.WIDTH / crop.width,
      FlyingDuck.HEIGHT / crop.height
    )
    const offsetX = (FlyingDuck.WIDTH - crop.width * fitScale) * 0.5
    const offsetY = (FlyingDuck.HEIGHT - crop.height * fitScale) * 0.5
    context.translate(offsetX, offsetY)
    context.scale(fitScale, fitScale)
    context.translate(-crop.x, -crop.y)
    return fitScale
  }

  static traceTweenedWing(context, fromPoints, toPoints, amount, mirror) {
    const firstX = FlyingDuck.lerp(fromPoints[0].x, toPoints[0].x, amount)
    const firstY = FlyingDuck.lerp(fromPoints[0].y, toPoints[0].y, amount)
    context.beginPath()
    context.moveTo(mirror ? FlyingDuck.AXIS_X * 2 - firstX : firstX, firstY)

    for (let index = 1; index < fromPoints.length; index += 1) {
      const x = FlyingDuck.lerp(fromPoints[index].x, toPoints[index].x, amount)
      const y = FlyingDuck.lerp(fromPoints[index].y, toPoints[index].y, amount)
      context.lineTo(mirror ? FlyingDuck.AXIS_X * 2 - x : x, y)
    }
  }

  static drawBody(context) {
    context.fillStyle = FlyingDuck.COLOURS.mask
    for (const maskPath of FlyingDuck.BODY_MASK_PATHS) {
      context.fill(maskPath)
    }

    context.strokeStyle = FlyingDuck.COLOURS.body
    for (const bodyPath of FlyingDuck.BODY_PATHS) {
      context.stroke(bodyPath)
    }

    for (const eye of FlyingDuck.EYES) {
      context.save()
      context.transform(...eye.transform)
      context.beginPath()
      context.ellipse(eye.cx, eye.cy, eye.rx, eye.ry, 0, 0, Math.PI * 2)
      context.fillStyle = FlyingDuck.COLOURS.mask
      context.strokeStyle = FlyingDuck.COLOURS.eye
      context.fill()
      context.stroke()
      context.restore()
    }
  }

  static drawAtPhase(context, x, y, scale, lineWidth, phase) {
    const wingFrames = FlyingDuck.prepareWingFrames()

    context.save()
    context.translate(x, y)
    context.scale(scale, scale)
    const fitScale = FlyingDuck.applyViewTransform(context)
    context.lineWidth = lineWidth / (scale * fitScale)
    context.lineCap = 'round'
    context.lineJoin = 'round'

    context.strokeStyle = FlyingDuck.COLOURS.wing
    FlyingDuck.traceTweenedWing(context, wingFrames[0], wingFrames[1], phase, false)
    context.stroke()
    FlyingDuck.traceTweenedWing(context, wingFrames[0], wingFrames[1], phase, true)
    context.stroke()

    FlyingDuck.drawBody(context)
    context.restore()
  }

  draw(context, x, y, scale, lineWidth, timeMs) {
    FlyingDuck.drawAtPhase(
      context,
      x,
      y,
      scale,
      lineWidth,
      FlyingDuck.getAnimationPhase(timeMs)
    )
  }
}

  const DEFAULT_PALETTE = Object.freeze({
    wing: '#ffff00',
    body: '#ff00ff',
    eye: '#ffffff',
    mask: '#000000'
  })

  const SPECIES_ASSETS = Object.freeze({
    bird: Object.freeze({
      marching: 'bird.marching',
      flying: 'bird.flying'
    }),
    vulture: Object.freeze({
      marching: 'vulture.marching',
      flying: 'vulture.flying'
    }),
    duck: Object.freeze({
      marching: 'duck.marching',
      flying: 'duck.flying'
    })
  })

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value))
  }

  function positiveModulo(value, divisor) {
    return ((value % divisor) + divisor) % divisor
  }

  function normalisePalette(palette = {}) {
    return {
      wing: palette.wing ?? DEFAULT_PALETTE.wing,
      body: palette.body ?? DEFAULT_PALETTE.body,
      eye: palette.eye ?? DEFAULT_PALETTE.eye,
      mask: palette.mask ?? DEFAULT_PALETTE.mask
    }
  }

  const paletteContextCache = new WeakMap()

  function createPaletteContext(context, palette) {
    const colours = normalisePalette(palette)
    const cacheKey = `${colours.wing}|${colours.body}|${colours.eye}|${colours.mask}`
    let contextCache = paletteContextCache.get(context)
    if (!contextCache) {
      contextCache = new Map()
      paletteContextCache.set(context, contextCache)
    }
    if (contextCache.has(cacheKey)) {
      return contextCache.get(cacheKey)
    }

    const replacements = new Map([
      [DEFAULT_PALETTE.wing.toLowerCase(), colours.wing],
      [DEFAULT_PALETTE.body.toLowerCase(), colours.body],
      [DEFAULT_PALETTE.eye.toLowerCase(), colours.eye],
      [DEFAULT_PALETTE.mask.toLowerCase(), colours.mask]
    ])

    const proxy = new Proxy(context, {
      get(target, property) {
        const value = Reflect.get(target, property, target)
        return typeof value === 'function' ? value.bind(target) : value
      },
      set(target, property, value) {
        if ((property === 'strokeStyle' || property === 'fillStyle') && typeof value === 'string') {
          value = replacements.get(value.toLowerCase()) ?? value
        }
        return Reflect.set(target, property, value, target)
      }
    })

    contextCache.set(cacheKey, proxy)
    return proxy
  }

  class BirdAssetDefinition {
    constructor({
      id,
      species,
      mode,
      title,
      description,
      rendererClass,
      defaultScale = 1,
      defaultLineWidth = 2,
      phaseDrawer = null
    }) {
      if (!id || !species || !mode || typeof rendererClass !== 'function') {
        throw new TypeError('A bird asset definition requires id, species, mode and rendererClass')
      }

      this.id = id
      this.species = species
      this.mode = mode
      this.title = title ?? id
      this.description = description ?? ''
      this.rendererClass = rendererClass
      this.renderer = new rendererClass()
      this.defaultScale = defaultScale
      this.defaultLineWidth = defaultLineWidth
      this.phaseDrawer = phaseDrawer
      Object.freeze(this)
    }

    get width() {
      return this.rendererClass.WIDTH
    }

    get height() {
      return this.rendererClass.HEIGHT
    }

    get cycleDurationMs() {
      return this.rendererClass.CYCLE_DURATION
    }

    get centreX() {
      return this.width / 2
    }

    get centreY() {
      return this.height / 2
    }

    drawAtTime(context, x, y, scale, lineWidth, timeMs, palette = null) {
      const drawingContext = palette ? createPaletteContext(context, palette) : context
      this.renderer.draw(drawingContext, x, y, scale, lineWidth, timeMs)
    }

    drawAtPhase(context, x, y, scale, lineWidth, phase, palette = null) {
      const amount = clamp(phase, 0, 1)
      const drawingContext = palette ? createPaletteContext(context, palette) : context

      if (this.phaseDrawer !== null) {
        this.phaseDrawer(drawingContext, x, y, scale, lineWidth, amount)
        return
      }

      if (typeof this.rendererClass.drawAtPhase !== 'function') {
        throw new Error(`Asset ${this.id} does not expose drawAtPhase`)
      }

      this.rendererClass.drawAtPhase(
        drawingContext,
        x,
        y,
        scale,
        lineWidth,
        amount
      )
    }

    scaleToFit(targetWidth, targetHeight) {
      if (!(targetWidth > 0) || !(targetHeight > 0)) {
        throw new RangeError('Target width and height must be greater than zero')
      }
      return Math.min(targetWidth / this.width, targetHeight / this.height)
    }
  }

  class BirdAssetRegistry {
    constructor(definitions = []) {
      this.definitions = new Map()
      for (const definition of definitions) {
        this.register(definition)
      }
    }

    register(definition) {
      if (!(definition instanceof BirdAssetDefinition)) {
        throw new TypeError('Only BirdAssetDefinition instances can be registered')
      }
      if (this.definitions.has(definition.id)) {
        throw new Error(`Bird asset already registered: ${definition.id}`)
      }
      this.definitions.set(definition.id, definition)
      return this
    }

    has(id) {
      return this.definitions.has(id)
    }

    get(id) {
      const definition = this.definitions.get(id)
      if (!definition) {
        throw new Error(`Unknown bird asset: ${id}`)
      }
      return definition
    }

    list() {
      return Array.from(this.definitions.values())
    }

    listBySpecies(species) {
      return this.list().filter(definition => definition.species === species)
    }

    createSprite(id, options = {}) {
      return new BirdSprite(this.get(id), options)
    }
  }

  class BirdSprite {
    constructor(definition, options = {}) {
      if (!(definition instanceof BirdAssetDefinition)) {
        throw new TypeError('BirdSprite requires a BirdAssetDefinition')
      }

      this.definition = definition
      this.x = options.x ?? 0
      this.y = options.y ?? 0
      this.scale = options.scale ?? definition.defaultScale
      this.lineWidth = options.lineWidth ?? definition.defaultLineWidth
      this.rotation = options.rotation ?? 0
      this.animationSpeed = options.animationSpeed ?? 1
      this.animationTimeMs = options.animationTimeMs ?? 0
      this.palette = options.palette ? normalisePalette(options.palette) : null
      this.visible = options.visible ?? true
    }

    get id() {
      return this.definition.id
    }

    get species() {
      return this.definition.species
    }

    get mode() {
      return this.definition.mode
    }

    get width() {
      return this.definition.width * this.scale
    }

    get height() {
      return this.definition.height * this.scale
    }

    setPosition(x, y) {
      this.x = x
      this.y = y
      return this
    }

    setScale(scale) {
      if (!(scale > 0)) {
        throw new RangeError('Sprite scale must be greater than zero')
      }
      this.scale = scale
      return this
    }

    setScaleToFit(width, height) {
      this.scale = this.definition.scaleToFit(width, height)
      return this
    }

    setLineWidth(lineWidth) {
      if (!(lineWidth > 0)) {
        throw new RangeError('Line width must be greater than zero')
      }
      this.lineWidth = lineWidth
      return this
    }

    setRotation(rotation) {
      this.rotation = rotation
      return this
    }

    setAnimationSpeed(animationSpeed) {
      if (!Number.isFinite(animationSpeed)) {
        throw new TypeError('Animation speed must be a finite number')
      }
      this.animationSpeed = animationSpeed
      return this
    }

    setPalette(palette) {
      this.palette = palette ? normalisePalette(palette) : null
      return this
    }

    resetAnimation(timeMs = 0) {
      this.animationTimeMs = timeMs
      return this
    }

    update(deltaSeconds) {
      if (!Number.isFinite(deltaSeconds)) {
        throw new TypeError('Delta time must be a finite number')
      }
      this.animationTimeMs += deltaSeconds * 1000 * this.animationSpeed
      return this
    }

    draw(context, overrides = {}) {
      if (!this.visible) {
        return
      }

      const x = overrides.x ?? this.x
      const y = overrides.y ?? this.y
      const scale = overrides.scale ?? this.scale
      const lineWidth = overrides.lineWidth ?? this.lineWidth
      const rotation = overrides.rotation ?? this.rotation
      const timeMs = overrides.timeMs ?? this.animationTimeMs
      const palette = overrides.palette ?? this.palette

      this.#withRotation(context, x, y, scale, rotation, () => {
        this.definition.drawAtTime(
          context,
          x,
          y,
          scale,
          lineWidth,
          timeMs,
          palette
        )
      })
    }

    drawAtPhase(context, phase, overrides = {}) {
      if (!this.visible) {
        return
      }

      const x = overrides.x ?? this.x
      const y = overrides.y ?? this.y
      const scale = overrides.scale ?? this.scale
      const lineWidth = overrides.lineWidth ?? this.lineWidth
      const rotation = overrides.rotation ?? this.rotation
      const palette = overrides.palette ?? this.palette

      this.#withRotation(context, x, y, scale, rotation, () => {
        this.definition.drawAtPhase(
          context,
          x,
          y,
          scale,
          lineWidth,
          phase,
          palette
        )
      })
    }

    getBounds(overrides = {}) {
      const x = overrides.x ?? this.x
      const y = overrides.y ?? this.y
      const scale = overrides.scale ?? this.scale
      const rotation = overrides.rotation ?? this.rotation
      const width = this.definition.width * scale
      const height = this.definition.height * scale
      const centreX = x + width / 2
      const centreY = y + height / 2

      if (rotation === 0) {
        return { x, y, width, height, centreX, centreY }
      }

      const cosine = Math.abs(Math.cos(rotation))
      const sine = Math.abs(Math.sin(rotation))
      const rotatedWidth = width * cosine + height * sine
      const rotatedHeight = width * sine + height * cosine

      return {
        x: centreX - rotatedWidth / 2,
        y: centreY - rotatedHeight / 2,
        width: rotatedWidth,
        height: rotatedHeight,
        centreX,
        centreY
      }
    }

    getCollisionCircle(radiusFactor = 0.34, overrides = {}) {
      const bounds = this.getBounds(overrides)
      return {
        x: bounds.centreX,
        y: bounds.centreY,
        radius: Math.min(bounds.width, bounds.height) * radiusFactor
      }
    }

    #withRotation(context, x, y, scale, rotation, draw) {
      if (rotation === 0) {
        draw()
        return
      }

      const centreX = x + this.definition.centreX * scale
      const centreY = y + this.definition.centreY * scale
      context.save()
      context.translate(centreX, centreY)
      context.rotate(rotation)
      context.translate(-centreX, -centreY)
      draw()
      context.restore()
    }
  }

  class BirdActor {
    constructor(species = 'bird', options = {}) {
      if (!SPECIES_ASSETS[species]) {
        throw new Error(`Unknown bird species: ${species}`)
      }

      this.registry = options.registry ?? registry
      this.species = species
      this.mode = options.mode ?? 'marching'
      this.sprites = new Map()
      this.sharedOptions = {
        x: options.x ?? 0,
        y: options.y ?? 0,
        scale: options.scale,
        lineWidth: options.lineWidth,
        rotation: options.rotation ?? 0,
        animationSpeed: options.animationSpeed ?? 1,
        palette: options.palette
      }
      this.#ensureSprite(this.mode)
    }

    get sprite() {
      return this.#ensureSprite(this.mode)
    }

    setSpecies(species, options = {}) {
      if (!SPECIES_ASSETS[species]) {
        throw new Error(`Unknown bird species: ${species}`)
      }
      this.species = species
      this.sprites.clear()
      if (options.mode) {
        this.mode = options.mode
      }
      this.#ensureSprite(this.mode)
      return this
    }

    setMode(mode, options = {}) {
      if (!SPECIES_ASSETS[this.species][mode]) {
        throw new Error(`Species ${this.species} has no ${mode} asset`)
      }
      this.mode = mode
      const sprite = this.#ensureSprite(mode)
      if (options.resetAnimation) {
        sprite.resetAnimation()
      }
      return this
    }

    setPosition(x, y) {
      this.sharedOptions.x = x
      this.sharedOptions.y = y
      for (const sprite of this.sprites.values()) {
        sprite.setPosition(x, y)
      }
      return this
    }

    setScale(scale) {
      this.sharedOptions.scale = scale
      for (const sprite of this.sprites.values()) {
        sprite.setScale(scale)
      }
      return this
    }

    setLineWidth(lineWidth) {
      this.sharedOptions.lineWidth = lineWidth
      for (const sprite of this.sprites.values()) {
        sprite.setLineWidth(lineWidth)
      }
      return this
    }

    setRotation(rotation) {
      this.sharedOptions.rotation = rotation
      for (const sprite of this.sprites.values()) {
        sprite.setRotation(rotation)
      }
      return this
    }

    setAnimationSpeed(animationSpeed) {
      this.sharedOptions.animationSpeed = animationSpeed
      for (const sprite of this.sprites.values()) {
        sprite.setAnimationSpeed(animationSpeed)
      }
      return this
    }

    setPalette(palette) {
      this.sharedOptions.palette = palette ? normalisePalette(palette) : null
      for (const sprite of this.sprites.values()) {
        sprite.setPalette(this.sharedOptions.palette)
      }
      return this
    }

    update(deltaSeconds) {
      this.sprite.update(deltaSeconds)
      return this
    }

    draw(context, overrides = {}) {
      this.sprite.draw(context, overrides)
    }

    drawAtPhase(context, phase, overrides = {}) {
      this.sprite.drawAtPhase(context, phase, overrides)
    }

    getBounds(overrides = {}) {
      return this.sprite.getBounds(overrides)
    }

    getCollisionCircle(radiusFactor = 0.34, overrides = {}) {
      return this.sprite.getCollisionCircle(radiusFactor, overrides)
    }

    #ensureSprite(mode) {
      if (!SPECIES_ASSETS[this.species][mode]) {
        throw new Error(`Species ${this.species} has no ${mode} asset`)
      }

      if (!this.sprites.has(mode)) {
        const assetId = SPECIES_ASSETS[this.species][mode]
        const definition = this.registry.get(assetId)
        const options = {
          x: this.sharedOptions.x,
          y: this.sharedOptions.y,
          rotation: this.sharedOptions.rotation,
          animationSpeed: this.sharedOptions.animationSpeed,
          palette: this.sharedOptions.palette
        }
        if (this.sharedOptions.scale !== undefined) {
          options.scale = this.sharedOptions.scale
        }
        if (this.sharedOptions.lineWidth !== undefined) {
          options.lineWidth = this.sharedOptions.lineWidth
        }
        this.sprites.set(mode, new BirdSprite(definition, options))
      }

      return this.sprites.get(mode)
    }
  }

  const definitions = [
    new BirdAssetDefinition({
      id: 'bird.marching',
      species: 'bird',
      mode: 'marching',
      title: 'Marching bird',
      description: 'Two-pose marching bird with fixed body and tweened wings and feet.',
      rendererClass: MarchingBird,
      defaultScale: 1.30,
      defaultLineWidth: 1.6
    }),
    new BirdAssetDefinition({
      id: 'vulture.marching',
      species: 'vulture',
      mode: 'marching',
      title: 'Marching vulture',
      description: 'Marching vulture using the supplied wing and lower-body poses.',
      rendererClass: MarchingVulture,
      defaultScale: 1.05,
      defaultLineWidth: 1.8
    }),
    new BirdAssetDefinition({
      id: 'duck.marching',
      species: 'duck',
      mode: 'marching',
      title: 'Marching duck',
      description: 'Marching duck using supplied wing profiles and body movement.',
      rendererClass: MarchingDuck,
      defaultScale: 0.90,
      defaultLineWidth: 1.8
    }),
    new BirdAssetDefinition({
      id: 'bird.flying',
      species: 'bird',
      mode: 'flying',
      title: 'Flying bird',
      description: 'Flying bird using the supplied body and wing profiles.',
      rendererClass: FlyingBird,
      defaultScale: 1,
      defaultLineWidth: 2,
      phaseDrawer(context, x, y, scale, lineWidth, phase) {
        FlyingBird.drawBetweenPoses(
          context,
          x,
          y,
          scale,
          lineWidth,
          0,
          2,
          FlyingBird.smoothstep(phase)
        )
      }
    }),
    new BirdAssetDefinition({
      id: 'vulture.flying',
      species: 'vulture',
      mode: 'flying',
      title: 'Flying vulture',
      description: 'Flying vulture using a shared body and two mirrored wing profiles.',
      rendererClass: FlyingVulture,
      defaultScale: 0.82,
      defaultLineWidth: 2
    }),
    new BirdAssetDefinition({
      id: 'duck.flying',
      species: 'duck',
      mode: 'flying',
      title: 'Flying duck',
      description: 'Flying duck using a shared body and the exact supplied wing profiles.',
      rendererClass: FlyingDuck,
      defaultScale: 0.86,
      defaultLineWidth: 2
    })
  ]

  const registry = new BirdAssetRegistry(definitions)

  function createSprite(assetId, options = {}) {
    return registry.createSprite(assetId, options)
  }

  function createActor(species = 'bird', options = {}) {
    return new BirdActor(species, { ...options, registry })
  }

  const api = Object.freeze({
    version: '1.0.0',
    DEFAULT_PALETTE,
    SPECIES_ASSETS,
    BirdAssetDefinition,
    BirdAssetRegistry,
    BirdSprite,
    BirdActor,
    registry,
    createSprite,
    createActor,
    renderers: Object.freeze({
      MarchingBird,
      MarchingVulture,
      MarchingDuck,
      FlyingBird,
      FlyingVulture,
      FlyingDuck
    })
  })

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api
  }

  global.VectorBirdAssets = api
})(typeof globalThis !== 'undefined' ? globalThis : window)
