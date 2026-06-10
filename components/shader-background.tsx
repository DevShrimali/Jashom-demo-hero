"use client"

import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react"

/**
 * Animated gradient backdrop. Must live inside ShaderGradientCanvas — the
 * ShaderGradient mesh uses R3F hooks that only resolve under a Canvas. Rendered
 * via a dynamic ssr:false import so it never runs during the server prerender.
 */
function ShaderBackground() {
  return (
    <ShaderGradientCanvas
      className="!absolute inset-0"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      pixelDensity={1}
      fov={45}
    >
      <ShaderGradient
        animate="on"
        brightness={1.2}
        cAzimuthAngle={180}
        cDistance={3.6}
        cPolarAngle={90}
        cameraZoom={1}
        color1="#1A1953"
        color2="#8CABFF"
        color3="#8CABFF"
        envPreset="city"
        grain="on"
        lightType="3d"
        positionX={-1.4}
        positionY={0}
        positionZ={0}
        range="disabled"
        rangeEnd={40}
        rangeStart={0}
        reflection={0.1}
        rotationX={0}
        rotationY={10}
        rotationZ={50}
        shader="defaults"
        type="plane"
        uAmplitude={1}
        uDensity={1.3}
        uFrequency={5.5}
        uSpeed={0.4}
        uStrength={4}
        uTime={0}
        wireframe={false}
      />
    </ShaderGradientCanvas>
  )
}

export { ShaderBackground }
