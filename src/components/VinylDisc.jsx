import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createGroovesTexture() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#0a0a0a'
  ctx.fillRect(0, 0, size, size)

  const cx = size / 2
  const cy = size / 2

  for (let r = 60; r < size / 2 - 10; r += 3) {
    const alpha = 0.05 + Math.random() * 0.08
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(60,60,80,${alpha})`
    ctx.lineWidth = 1.2
    ctx.stroke()
  }

  return new THREE.CanvasTexture(canvas)
}

const GROOVES_TEXTURE = createGroovesTexture()

export default function VinylDisc({ isPlaying = false, coverUrl = null, color = '#1db954' }) {
  const groupRef = useRef()

  const coverTexture = useMemo(() => {
    if (!coverUrl) return null
    const tex = new THREE.TextureLoader().load(coverUrl)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [coverUrl])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    // Rotación sobre el eje Y (giro del disco visto desde arriba)
    const speed = isPlaying ? 0.4 : 0.08
    groupRef.current.rotation.y += delta * speed

    // Flotación suave
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.1
  })

  return (
    // El grupo está rotado en X para que el disco quede horizontal (acostado)
    <group ref={groupRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      {/* Disco principal */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[1.8, 1.8, 0.05, 80, 1]} />
        <meshStandardMaterial
          map={GROOVES_TEXTURE}
          roughness={0.15}
          metalness={0.9}
          color="#111115"
        />
      </mesh>

      {/* Label central */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.01, 64]} />
        <meshStandardMaterial
          color={coverTexture ? '#ffffff' : color}
          map={coverTexture}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Agujero central */}
      <mesh position={[0, 0.03, 0]}>
        <circleGeometry args={[0.04, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
    </group>
  )
}
