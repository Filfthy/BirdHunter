(() => {
  'use strict'

  const canvas = document.getElementById('gameCanvas')
  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('The browser could not create a 2D canvas context.')
  }

  if (!window.VectorBirdAssets) {
    throw new Error('vector_bird_assets.js must load before game.js')
  }

  const ASSETS = window.VectorBirdAssets
  const SPECIES = Object.freeze(['bird', 'vulture', 'duck'])
  const GENERATION_WIDTHS = Object.freeze([300, 178, 104])
  const MIN_POPULATION = 8
  const TARGET_POPULATION = 11
  const MAX_BIRDS = 36
  const LINE_WIDTH = 2
  const RETICLE_RADIUS = 19

  const BRIGHT_COLOURS = Object.freeze([
    '#ffff00',
    '#ff00ff',
    '#00ffff',
    '#ff4d00',
    '#00ff66',
    '#ff3b8d',
    '#7cff00',
    '#9f7bff',
    '#00a8ff',
    '#ffae00'
  ])

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value))
  }

  function randomBetween(minimum, maximum) {
    return minimum + Math.random() * (maximum - minimum)
  }

  function angleDifference(from, to) {
    let difference = (to - from + Math.PI) % (Math.PI * 2) - Math.PI
    if (difference < -Math.PI) {
      difference += Math.PI * 2
    }
    return difference
  }

  function choosePalette() {
    const firstIndex = Math.floor(Math.random() * BRIGHT_COLOURS.length)
    let secondIndex = Math.floor(Math.random() * BRIGHT_COLOURS.length)

    while (secondIndex === firstIndex) {
      secondIndex = Math.floor(Math.random() * BRIGHT_COLOURS.length)
    }

    return Object.freeze({
      wing: BRIGHT_COLOURS[firstIndex],
      body: BRIGHT_COLOURS[secondIndex],
      eye: '#ffffff',
      mask: '#000000'
    })
  }

  class OutlineCloud {
    constructor(width, height, layer) {
      this.layer = layer
      this.reset(width, height, true)
    }

    reset(width, height, initial = false) {
      this.scale = randomBetween(0.65, 1.35)
      this.y = randomBetween(height * 0.07, height * 0.42)
      this.speed = randomBetween(7, 18) * (0.75 + this.layer * 0.28)
      this.direction = Math.random() < 0.5 ? -1 : 1
      this.x = initial
        ? randomBetween(0, width)
        : this.direction > 0
          ? -170 * this.scale
          : width + 170 * this.scale
      this.colour = this.layer === 0 ? '#244b68' : '#36779b'
    }

    update(deltaSeconds, width, height) {
      this.x += this.speed * this.direction * deltaSeconds
      const extent = 190 * this.scale

      if (
        (this.direction > 0 && this.x - extent > width)
        || (this.direction < 0 && this.x + extent < 0)
      ) {
        this.reset(width, height)
      }
    }

    draw(context) {
      context.save()
      context.translate(this.x, this.y)
      context.scale(this.scale, this.scale)
      context.strokeStyle = this.colour
      context.lineWidth = LINE_WIDTH / this.scale
      context.lineCap = 'round'
      context.lineJoin = 'round'
      context.beginPath()
      context.moveTo(-105, 17)
      context.bezierCurveTo(-118, 2, -106, -18, -82, -17)
      context.bezierCurveTo(-77, -43, -41, -54, -20, -31)
      context.bezierCurveTo(-2, -67, 51, -57, 58, -20)
      context.bezierCurveTo(91, -24, 112, -4, 103, 18)
      context.bezierCurveTo(78, 31, -79, 31, -105, 17)
      context.stroke()
      context.restore()
    }
  }

  class Bird {
    constructor(options) {
      this.species = options.species
      this.generation = options.generation
      this.palette = options.palette
      this.x = options.x
      this.y = options.y
      this.heading = options.heading
      this.speed = options.speed
      this.animationTimeMs = randomBetween(0, 1400)
      this.animationSpeed = randomBetween(0.78, 1.36) + this.generation * 0.12
      this.wanderPhase = randomBetween(0, Math.PI * 2)
      this.wanderRate = randomBetween(0.65, 1.55) + this.generation * 0.22
      this.turnStrength = randomBetween(0.28, 0.64) + this.generation * 0.11
      this.definition = ASSETS.registry.get(
        ASSETS.SPECIES_ASSETS[this.species].flying
      )
      this.burstTime = options.burstTime ?? 0
      this.burstTurn = options.burstTurn ?? 0
    }

    get targetWidth() {
      return GENERATION_WIDTHS[this.generation]
    }

    get scale() {
      return this.targetWidth / this.definition.width
    }

    get renderWidth() {
      return this.definition.width * this.scale
    }

    get renderHeight() {
      return this.definition.height * this.scale
    }

    update(deltaSeconds, width, height) {
      this.animationTimeMs += deltaSeconds * 1000 * this.animationSpeed
      this.wanderPhase += deltaSeconds * this.wanderRate

      const flightBottom = height * 0.78
      const edgeX = Math.max(42, this.renderWidth * 0.22)
      const edgeY = Math.max(34, this.renderHeight * 0.28)
      let desiredHeading = this.heading
      let steering = Math.sin(this.wanderPhase) * this.turnStrength

      if (this.x < edgeX) {
        desiredHeading = 0
        steering += angleDifference(this.heading, desiredHeading) * 1.8
      } else if (this.x > width - edgeX) {
        desiredHeading = Math.PI
        steering += angleDifference(this.heading, desiredHeading) * 1.8
      }

      if (this.y < edgeY) {
        desiredHeading = Math.PI / 2
        steering += angleDifference(this.heading, desiredHeading) * 1.8
      } else if (this.y > flightBottom - edgeY) {
        desiredHeading = -Math.PI / 2
        steering += angleDifference(this.heading, desiredHeading) * 1.8
      }

      if (this.burstTime > 0) {
        this.burstTime -= deltaSeconds
        steering += this.burstTurn
      }

      this.heading += steering * deltaSeconds
      this.x += Math.cos(this.heading) * this.speed * deltaSeconds
      this.y += Math.sin(this.heading) * this.speed * deltaSeconds

      this.x = clamp(this.x, -this.renderWidth * 0.12, width + this.renderWidth * 0.12)
      this.y = clamp(this.y, -this.renderHeight * 0.12, flightBottom + this.renderHeight * 0.12)
    }

    hitTest(pointX, pointY) {
      const rotation = this.heading + Math.PI / 2
      const cosine = Math.cos(-rotation)
      const sine = Math.sin(-rotation)
      const dx = pointX - this.x
      const dy = pointY - this.y
      const localX = dx * cosine - dy * sine
      const localY = dx * sine + dy * cosine
      const radiusX = Math.max(22, this.renderWidth * 0.43)
      const radiusY = Math.max(18, this.renderHeight * 0.44)

      return (
        (localX * localX) / (radiusX * radiusX)
        + (localY * localY) / (radiusY * radiusY)
      ) <= 1
    }

    draw(context) {
      const scale = this.scale
      const width = this.renderWidth
      const height = this.renderHeight
      const rotation = this.heading + Math.PI / 2
      const localLineWidth = LINE_WIDTH

      context.save()
      context.translate(this.x, this.y)
      context.rotate(rotation)
      this.definition.drawAtTime(
        context,
        -width * 0.5,
        -height * 0.5,
        scale,
        localLineWidth,
        this.animationTimeMs,
        this.palette
      )
      context.restore()
    }
  }

  class Burst {
    constructor(x, y, palette, size, isHit) {
      this.x = x
      this.y = y
      this.palette = palette
      this.size = size
      this.age = 0
      this.duration = isHit ? 0.34 : 0.22
      this.isHit = isHit
    }

    update(deltaSeconds) {
      this.age += deltaSeconds
    }

    get finished() {
      return this.age >= this.duration
    }

    draw(context) {
      const progress = clamp(this.age / this.duration, 0, 1)
      const radius = this.size * (0.18 + progress * 0.82)
      const alpha = 1 - progress

      context.save()
      context.globalAlpha = alpha
      context.lineWidth = LINE_WIDTH
      context.lineCap = 'round'

      for (let index = 0; index < 12; index += 1) {
        const angle = index * Math.PI * 2 / 12
        const inner = radius * (this.isHit ? 0.24 : 0.42)
        context.strokeStyle = index % 2 === 0
          ? this.palette.wing
          : this.palette.body
        context.beginPath()
        context.moveTo(
          this.x + Math.cos(angle) * inner,
          this.y + Math.sin(angle) * inner
        )
        context.lineTo(
          this.x + Math.cos(angle) * radius,
          this.y + Math.sin(angle) * radius
        )
        context.stroke()
      }

      context.strokeStyle = '#ffffff'
      context.beginPath()
      context.arc(this.x, this.y, radius * 0.32, 0, Math.PI * 2)
      context.stroke()
      context.restore()
    }
  }

  class ShotFlash {
    constructor(x, y, hit) {
      this.x = x
      this.y = y
      this.hit = hit
      this.age = 0
      this.duration = 0.16
    }

    update(deltaSeconds) {
      this.age += deltaSeconds
    }

    get finished() {
      return this.age >= this.duration
    }

    draw(context) {
      const progress = clamp(this.age / this.duration, 0, 1)
      const radius = 7 + progress * 31

      context.save()
      context.globalAlpha = 1 - progress
      context.strokeStyle = this.hit ? '#ffff00' : '#ffffff'
      context.lineWidth = LINE_WIDTH
      context.beginPath()
      context.arc(this.x, this.y, radius, 0, Math.PI * 2)
      context.stroke()

      context.beginPath()
      context.moveTo(this.x - radius * 1.35, this.y)
      context.lineTo(this.x - radius * 0.75, this.y)
      context.moveTo(this.x + radius * 0.75, this.y)
      context.lineTo(this.x + radius * 1.35, this.y)
      context.moveTo(this.x, this.y - radius * 1.35)
      context.lineTo(this.x, this.y - radius * 0.75)
      context.moveTo(this.x, this.y + radius * 0.75)
      context.lineTo(this.x, this.y + radius * 1.35)
      context.stroke()
      context.restore()
    }
  }

  class Game {
    constructor() {
      this.width = 1
      this.height = 1
      this.pixelRatio = 1
      this.lastTime = performance.now()
      this.birds = []
      this.bursts = []
      this.shots = []
      this.clouds = []
      this.mouseX = 0
      this.mouseY = 0
      this.mouseActive = false
      this.score = 0
      this.shotsFired = 0
      this.hits = 0
      this.spawnSpeciesIndex = 0
      this.spawnCooldown = 0
      this.started = false

      this.handleResize = () => this.resize()
      this.handlePointerMove = event => this.pointerMove(event)
      this.handlePointerDown = event => this.pointerDown(event)
      this.handleKeyDown = event => this.keyDown(event)
      this.animate = now => this.frame(now)

      window.addEventListener('resize', this.handleResize)
      window.addEventListener('keydown', this.handleKeyDown)
      canvas.addEventListener('pointermove', this.handlePointerMove)
      canvas.addEventListener('pointerdown', this.handlePointerDown)

      this.resize()
      this.createClouds()
      this.seedBirds()
      requestAnimationFrame(this.animate)
    }

    resize() {
      this.pixelRatio = Math.max(1, window.devicePixelRatio || 1)
      this.width = Math.max(1, window.innerWidth)
      this.height = Math.max(1, window.innerHeight)
      canvas.width = Math.floor(this.width * this.pixelRatio)
      canvas.height = Math.floor(this.height * this.pixelRatio)
      canvas.style.width = `${this.width}px`
      canvas.style.height = `${this.height}px`
      this.mouseX = this.mouseActive ? clamp(this.mouseX, 0, this.width) : this.width * 0.5
      this.mouseY = this.mouseActive ? clamp(this.mouseY, 0, this.height) : this.height * 0.5
    }

    createClouds() {
      this.clouds = []
      for (let index = 0; index < 6; index += 1) {
        this.clouds.push(new OutlineCloud(this.width, this.height, index % 2))
      }
    }

    seedBirds() {
      for (let index = 0; index < TARGET_POPULATION; index += 1) {
        this.spawnParent(true)
      }
    }

    spawnParent(initial = false) {
      if (this.birds.length >= MAX_BIRDS) {
        return
      }

      const species = SPECIES[this.spawnSpeciesIndex % SPECIES.length]
      this.spawnSpeciesIndex += 1
      const palette = choosePalette()
      const side = Math.floor(Math.random() * 4)
      const speed = randomBetween(62, 104)
      let x
      let y
      let heading

      if (initial) {
        x = randomBetween(this.width * 0.08, this.width * 0.92)
        y = randomBetween(this.height * 0.08, this.height * 0.62)
        heading = randomBetween(0, Math.PI * 2)
      } else if (side === 0) {
        x = -70
        y = randomBetween(70, this.height * 0.68)
        heading = randomBetween(-0.45, 0.45)
      } else if (side === 1) {
        x = this.width + 70
        y = randomBetween(70, this.height * 0.68)
        heading = Math.PI + randomBetween(-0.45, 0.45)
      } else if (side === 2) {
        x = randomBetween(80, this.width - 80)
        y = -50
        heading = Math.PI / 2 + randomBetween(-0.55, 0.55)
      } else {
        x = randomBetween(80, this.width - 80)
        y = this.height * 0.76 + 70
        heading = -Math.PI / 2 + randomBetween(-0.55, 0.55)
      }

      this.birds.push(new Bird({
        species,
        generation: 0,
        palette,
        x,
        y,
        heading,
        speed
      }))
    }

    splitBird(parent) {
      if (parent.generation >= 2 || this.birds.length >= MAX_BIRDS - 1) {
        return
      }

      const childGeneration = parent.generation + 1
      const childSpeed = parent.speed * 1.23 + childGeneration * 16
      const spread = childGeneration === 1 ? 0.68 : 0.86

      for (const direction of [-1, 1]) {
        this.birds.push(new Bird({
          species: parent.species,
          generation: childGeneration,
          palette: parent.palette,
          x: parent.x + direction * 12,
          y: parent.y,
          heading: parent.heading + direction * spread,
          speed: childSpeed * randomBetween(0.92, 1.08),
          burstTime: 0.42,
          burstTurn: direction * 0.72
        }))
      }
    }

    pointerMove(event) {
      const bounds = canvas.getBoundingClientRect()
      this.mouseX = (event.clientX - bounds.left) * this.width / bounds.width
      this.mouseY = (event.clientY - bounds.top) * this.height / bounds.height
      this.mouseActive = true
    }

    pointerDown(event) {
      if (event.button !== 0) {
        return
      }

      this.started = true
      this.shotsFired += 1

      let hitIndex = -1
      let nearestDistance = Infinity

      for (let index = this.birds.length - 1; index >= 0; index -= 1) {
        const bird = this.birds[index]
        if (!bird.hitTest(this.mouseX, this.mouseY)) {
          continue
        }

        const distance = Math.hypot(
          this.mouseX - bird.x,
          this.mouseY - bird.y
        )

        if (distance < nearestDistance) {
          nearestDistance = distance
          hitIndex = index
        }
      }

      if (hitIndex >= 0) {
        const bird = this.birds[hitIndex]
        this.birds.splice(hitIndex, 1)
        this.hits += 1
        this.score += [100, 250, 600][bird.generation]
        this.splitBird(bird)
        this.bursts.push(
          new Burst(
            bird.x,
            bird.y,
            bird.palette,
            bird.targetWidth * 0.7,
            bird.generation === 2
          )
        )
        this.shots.push(new ShotFlash(this.mouseX, this.mouseY, true))
      } else {
        this.shots.push(new ShotFlash(this.mouseX, this.mouseY, false))
      }
    }

    keyDown(event) {
      if (event.key.toLowerCase() === 'f') {
        if (document.fullscreenElement) {
          document.exitFullscreen()
        } else {
          document.documentElement.requestFullscreen()
        }
      }
    }

    update(deltaSeconds) {
      for (const cloud of this.clouds) {
        cloud.update(deltaSeconds, this.width, this.height)
      }

      for (const bird of this.birds) {
        bird.update(deltaSeconds, this.width, this.height)
      }

      for (const burst of this.bursts) {
        burst.update(deltaSeconds)
      }

      for (const shot of this.shots) {
        shot.update(deltaSeconds)
      }

      this.bursts = this.bursts.filter(burst => !burst.finished)
      this.shots = this.shots.filter(shot => !shot.finished)

      this.spawnCooldown -= deltaSeconds

      if (
        this.birds.length < MIN_POPULATION
        && this.birds.length < TARGET_POPULATION
        && this.spawnCooldown <= 0
      ) {
        this.spawnParent(false)
        this.spawnCooldown = 0.48
      }
    }

    drawHills() {
      const horizon = this.height * 0.76

      context.save()
      context.lineWidth = LINE_WIDTH
      context.lineCap = 'round'
      context.lineJoin = 'round'

      context.strokeStyle = '#4b275d'
      context.beginPath()
      context.moveTo(0, this.height)
      context.lineTo(0, horizon + 34)
      for (let x = 0; x <= this.width + 80; x += 80) {
        const y = horizon
          + Math.sin(x * 0.006 + 1.2) * 34
          + Math.sin(x * 0.013) * 13
        context.lineTo(x, y)
      }
      context.lineTo(this.width, this.height)
      context.stroke()

      context.strokeStyle = '#185f5a'
      context.beginPath()
      context.moveTo(0, this.height)
      context.lineTo(0, horizon + 84)
      for (let x = 0; x <= this.width + 60; x += 60) {
        const y = horizon + 72
          + Math.sin(x * 0.008 + 3.1) * 39
          + Math.sin(x * 0.019 + 0.8) * 15
        context.lineTo(x, y)
      }
      context.lineTo(this.width, this.height)
      context.stroke()

      context.strokeStyle = '#238c76'
      context.beginPath()
      context.moveTo(0, this.height)
      context.lineTo(0, horizon + 135)
      for (let x = 0; x <= this.width + 45; x += 45) {
        const y = horizon + 128
          + Math.sin(x * 0.011 + 4.4) * 32
          + Math.sin(x * 0.031) * 11
        context.lineTo(x, y)
      }
      context.lineTo(this.width, this.height)
      context.stroke()

      context.restore()
    }

    drawSkyDetails(timeSeconds) {
      context.save()
      context.lineWidth = LINE_WIDTH
      context.lineCap = 'round'

      const sunX = this.width * 0.84
      const sunY = this.height * 0.17
      const sunRadius = clamp(Math.min(this.width, this.height) * 0.065, 34, 68)

      context.strokeStyle = '#ffae00'
      context.beginPath()
      context.arc(sunX, sunY, sunRadius, 0, Math.PI * 2)
      context.stroke()

      for (let index = 0; index < 12; index += 1) {
        const angle = index * Math.PI * 2 / 12 + timeSeconds * 0.035
        context.beginPath()
        context.moveTo(
          sunX + Math.cos(angle) * (sunRadius + 12),
          sunY + Math.sin(angle) * (sunRadius + 12)
        )
        context.lineTo(
          sunX + Math.cos(angle) * (sunRadius + 25),
          sunY + Math.sin(angle) * (sunRadius + 25)
        )
        context.stroke()
      }

      context.strokeStyle = '#1d3547'
      for (let index = 0; index < 24; index += 1) {
        const x = (index * 173.7) % this.width
        const y = (index * 91.3) % (this.height * 0.66)
        const size = 1.8 + (index % 3)
        context.beginPath()
        context.moveTo(x - size, y)
        context.lineTo(x + size, y)
        context.moveTo(x, y - size)
        context.lineTo(x, y + size)
        context.stroke()
      }

      context.restore()
    }

    drawReticle(timeSeconds) {
      const x = this.mouseX
      const y = this.mouseY
      const pulse = 1 + Math.sin(timeSeconds * 5.5) * 0.08
      const radius = RETICLE_RADIUS * pulse
      const gap = 7
      const arm = 14

      context.save()
      context.strokeStyle = '#ffffff'
      context.lineWidth = LINE_WIDTH
      context.lineCap = 'round'

      context.beginPath()
      context.arc(x, y, radius, 0, Math.PI * 2)
      context.stroke()

      context.beginPath()
      context.moveTo(x - radius - arm, y)
      context.lineTo(x - radius - gap, y)
      context.moveTo(x + radius + gap, y)
      context.lineTo(x + radius + arm, y)
      context.moveTo(x, y - radius - arm)
      context.lineTo(x, y - radius - gap)
      context.moveTo(x, y + radius + gap)
      context.lineTo(x, y + radius + arm)
      context.stroke()

      context.strokeStyle = '#ffff00'
      context.beginPath()
      context.arc(x, y, 2.5, 0, Math.PI * 2)
      context.stroke()
      context.restore()
    }

    drawHud() {
      const accuracy = this.shotsFired > 0
        ? Math.round(this.hits / this.shotsFired * 100)
        : 0

      context.save()
      context.lineWidth = 1.5
      context.strokeStyle = '#ffffff'
      context.font = '18px system-ui, sans-serif'
      context.textBaseline = 'top'
      context.strokeText(`SCORE ${this.score}`, 18, 16)
      context.strokeText(`BIRDS ${this.birds.length}`, 18, 43)
      context.strokeText(`HIT ${accuracy}%`, 18, 70)

      context.textAlign = 'right'
      context.strokeStyle = '#5b7591'
      context.font = '14px system-ui, sans-serif'
      context.strokeText('CLICK TO FIRE   F FULLSCREEN', this.width - 18, 18)
      context.restore()
    }

    drawIntro() {
      if (this.started) {
        return
      }

      context.save()
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.lineJoin = 'round'

      context.strokeStyle = '#ffff00'
      context.lineWidth = 2
      context.font = `700 ${clamp(this.width * 0.065, 38, 88)}px system-ui, sans-serif`
      context.strokeText('FISSION FLOCK', this.width * 0.5, this.height * 0.47)

      context.strokeStyle = '#ffffff'
      context.lineWidth = 1.5
      context.font = `400 ${clamp(this.width * 0.018, 16, 25)}px system-ui, sans-serif`
      context.strokeText(
        'Shoot the large birds. Each hit makes the flock smaller and faster.',
        this.width * 0.5,
        this.height * 0.55
      )
      context.restore()
    }

    draw(timeSeconds) {
      context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0)
      context.clearRect(0, 0, this.width, this.height)
      context.fillStyle = '#000000'
      context.fillRect(0, 0, this.width, this.height)

      this.drawSkyDetails(timeSeconds)

      for (const cloud of this.clouds) {
        cloud.draw(context)
      }

      this.drawHills()

      for (const bird of this.birds) {
        bird.draw(context)
      }

      for (const burst of this.bursts) {
        burst.draw(context)
      }

      for (const shot of this.shots) {
        shot.draw(context)
      }

      this.drawHud()
      this.drawIntro()
      this.drawReticle(timeSeconds)
    }

    frame(now) {
      const deltaSeconds = Math.min(0.05, Math.max(0, (now - this.lastTime) / 1000))
      this.lastTime = now
      this.update(deltaSeconds)
      this.draw(now / 1000)
      requestAnimationFrame(this.animate)
    }
  }

  new Game()
})()
