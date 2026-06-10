"use client"

import * as React from "react"
import { Canvas, useLoader } from "@react-three/fiber"
import { Environment } from "@react-three/drei"
import { useTheme } from "next-themes"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"

function Model({ dark }: { dark: boolean }) {
  const gltf = useLoader(GLTFLoader, "/3d-assets/graphics card 3d model.glb")
  const scene = gltf.scene

  const modelScene = React.useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh && child.geometry) {
        const mats = Array.isArray(child.material) ? child.material : [child.material]
        mats.forEach((mat) => {
          if (mat) {
            mat.transparent = false
            mat.opacity = 1.0
            mat.depthWrite = true
            mat.needsUpdate = true
          }
        })

        const edgesGeom = new THREE.EdgesGeometry(child.geometry, 15)
        const edgesMat = new THREE.LineBasicMaterial({
          color: dark ? 0xffffff : 0x1a1a1a,
          transparent: true,
          opacity: dark ? 0.35 : 0.5,
          depthTest: true,
        })
        child.add(new THREE.LineSegments(edgesGeom, edgesMat))
      }
    })
    return clone
  }, [scene, dark])

  // Drop the model down so it sits on the page's bottom line instead of
  // floating in the vertical center of the full-screen canvas.
  return <primitive object={modelScene} position={[0, -1.15, 0]} />
}

function Scene({ dark }: { dark: boolean }) {
  return (
    <>
      <Environment preset="studio" environmentIntensity={dark ? 0.3 : 0.55} />

      {dark ? (
        <>
          <directionalLight position={[6, 3, 4]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-6, 1, 2]} intensity={0.4} color="#4466aa" />
          <directionalLight position={[0, -2, -4]} intensity={0.5} color="#ff8844" />
          <ambientLight intensity={0.3} />
        </>
      ) : (
        <>
          <directionalLight position={[4, 4, 6]} intensity={2.0} color="#ffffff" />
          <directionalLight position={[-4, 1, 3]} intensity={0.55} color="#ffffff" />
          <directionalLight position={[0, 1, -4]} intensity={0.55} color="#ffffff" />
          <ambientLight intensity={0.6} />
        </>
      )}

      <React.Suspense fallback={null}>
        <Model dark={dark} />
      </React.Suspense>
    </>
  )
}

function ModelViewer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const dark = resolvedTheme !== "light"

  return (
    <div className="pointer-events-none absolute inset-0 z-[2]">
      <Canvas
        className="!h-full !w-full"
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 2.2], fov: 28 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: dark ? 0.9 : 1.15,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <Scene dark={dark} />
      </Canvas>
    </div>
  )
}

export { ModelViewer }
