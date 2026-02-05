"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Sphere } from "@react-three/drei"
import * as THREE from "three"

function StarField() {
  const pointsRef = useRef<THREE.Points>(null)

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.z += 0.00001
    }
  })

  // Generate random stars
  const starGeometry = new THREE.BufferGeometry()
  const starCount = 1000
  const starPositions = new Float32Array(starCount * 3)

  for (let i = 0; i < starCount * 3; i += 3) {
    starPositions[i] = (Math.random() - 0.5) * 100
    starPositions[i + 1] = (Math.random() - 0.5) * 100
    starPositions[i + 2] = (Math.random() - 0.5) * 100
  }

  starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3))

  return (
    <points ref={pointsRef} geometry={starGeometry}>
      <pointsMaterial size={0.15} color="#ffffff" opacity={0.4} transparent sizeAttenuation />
    </points>
  )
}

function EarthGlobe() {
  const meshRef = useRef<THREE.Mesh>(null)

  // Create texture only once and only on client
  const earthTexture = useMemo(() => {
    if (typeof window === "undefined") return null
    return createEarthTexture()
  }, [])

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime()

      // Rotate the Earth on its own axis
      meshRef.current.rotation.y += 0.0001

      // Add circular orbital motion around the center
      const orbitRadius = 0.5
      const orbitSpeed = 0.3 // radians per second
      meshRef.current.position.x = Math.cos(time * orbitSpeed) * orbitRadius
      meshRef.current.position.y = Math.sin(time * orbitSpeed * 0.5) * (orbitRadius * 0.6) // Slight vertical movement for visual interest
      meshRef.current.position.z = Math.sin(time * orbitSpeed) * orbitRadius * 0.7
    }
  })

  if (!earthTexture) return null

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={[0, 0, 0]}>
      <meshPhongMaterial
        map={earthTexture}
        shininess={10}
        emissive="#0066ff"
        emissiveIntensity={0.2}
        transparent
        opacity={0.85}
      />
    </Sphere>
  )
}

function createEarthTexture() {
  const canvas = document.createElement("canvas")
  canvas.width = 2048
  canvas.height = 1024

  const ctx = canvas.getContext("2d")!

  // Ocean blue background
  ctx.fillStyle = "#0a1929"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Land masses (simplified)
  ctx.fillStyle = "#1e4d7b"

  // North America
  ctx.beginPath()
  ctx.ellipse(200, 300, 120, 150, -0.3, 0, Math.PI * 2)
  ctx.fill()

  // South America
  ctx.beginPath()
  ctx.ellipse(300, 500, 80, 120, -0.2, 0, Math.PI * 2)
  ctx.fill()

  // Europe and Africa
  ctx.beginPath()
  ctx.ellipse(900, 300, 200, 250, 0, 0, Math.PI * 2)
  ctx.fill()

  // Asia
  ctx.beginPath()
  ctx.ellipse(1400, 250, 300, 200, 0.2, 0, Math.PI * 2)
  ctx.fill()

  // Australia
  ctx.beginPath()
  ctx.ellipse(1550, 600, 80, 100, 0, 0, Math.PI * 2)
  ctx.fill()

  // Subtle clouds
  ctx.fillStyle = "rgba(100, 150, 200, 0.08)"
  ctx.beginPath()
  ctx.ellipse(400, 200, 150, 80, 0.3, 0, Math.PI * 2)
  ctx.fill()

  ctx.beginPath()
  ctx.ellipse(1200, 400, 120, 60, -0.2, 0, Math.PI * 2)
  ctx.fill()

  const texture = new THREE.CanvasTexture(canvas)
  return texture
}

function NetworkLines() {
  const linesRef = useRef<THREE.LineSegments>(null)

  useFrame(() => {
    if (linesRef.current) {
      linesRef.current.rotation.y += 0.00008
    }
  })

  // Connection points around the globe for network visualization
  const connectionPoints = [
    new THREE.Vector3(1, 0.5, 0.5).normalize(),
    new THREE.Vector3(-0.8, 0.3, 0.6).normalize(),
    new THREE.Vector3(0.5, -0.7, 0.4).normalize(),
    new THREE.Vector3(-0.3, 0.2, -0.9).normalize(),
    new THREE.Vector3(0.7, -0.4, -0.5).normalize(),
    new THREE.Vector3(-0.6, -0.6, 0.4).normalize(),
    new THREE.Vector3(0.2, 0.9, -0.3).normalize(),
    new THREE.Vector3(-0.9, 0.1, -0.4).normalize(),
  ]

  const linePositions: number[] = []

  connectionPoints.forEach((point, i) => {
    connectionPoints.forEach((otherPoint, j) => {
      if (i < j) {
        const distance = point.distanceTo(otherPoint)
        if (distance < 1.8) {
          linePositions.push(point.x * 1.2, point.y * 1.2, point.z * 1.2)
          linePositions.push(otherPoint.x * 1.2, otherPoint.y * 1.2, otherPoint.z * 1.2)
        }
      }
    })
  })

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linePositions), 3))

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial color="#00ccff" linewidth={0.5} transparent opacity={0.4} fog={false} />
    </lineSegments>
  )
}

function ConnectionPoints() {
  const connectionPoints = [
    new THREE.Vector3(1, 0.5, 0.5).normalize(),
    new THREE.Vector3(-0.8, 0.3, 0.6).normalize(),
    new THREE.Vector3(0.5, -0.7, 0.4).normalize(),
    new THREE.Vector3(-0.3, 0.2, -0.9).normalize(),
    new THREE.Vector3(0.7, -0.4, -0.5).normalize(),
    new THREE.Vector3(-0.6, -0.6, 0.4).normalize(),
    new THREE.Vector3(0.2, 0.9, -0.3).normalize(),
    new THREE.Vector3(-0.9, 0.1, -0.4).normalize(),
  ]

  return (
    <>
      {connectionPoints.map((point, i) => (
        <Sphere key={i} args={[0.06, 16, 16]} position={[point.x * 1.2, point.y * 1.2, point.z * 1.2]}>
          <meshBasicMaterial color="#00ffff" />
        </Sphere>
      ))}
    </>
  )
}

export function Globe3D() {
  return (
    <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950">
      <Canvas
        className="w-full h-full"
        camera={{ position: [0, 0, 2.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, toneMappingExposure: 1 }}
      >
        <ambientLight intensity={0.5} color="#ffffff" />
        <pointLight position={[5, 5, 10]} intensity={0.8} color="#ffffff" />
        <pointLight position={[-5, -5, 8]} intensity={0.6} color="#0066ff" />

        <StarField />
        <EarthGlobe />
        <NetworkLines />
        <ConnectionPoints />
      </Canvas>
    </div>
  )
}
