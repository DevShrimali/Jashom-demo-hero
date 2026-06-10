# Taste (Continuously Learned by [CommandCode][cmd])

[cmd]: https://commandcode.ai/

# design-system
- Use glassmorphic effects with backdrop-blur (16-18px), saturate (160-180%), gradient hairline borders, and rgba transparent backgrounds for UI surfaces. Confidence: 0.75
- Ensure all components properly handle both light and dark themes with correct color system tokens. Confidence: 0.70

# 3d-model
- SVG edge lines on 3D models should be visible in light mode and vanish/hidden in dark mode — not universally visible. Confidence: 0.80

# figma
- Use Figma Desktop MCP (http://127.0.0.1:3845/mcp) and Framelink Figma MCP for design-to-code workflows in this project. Confidence: 0.70

# navbar
- Navbar should use fit-content/inherent width rather than a fixed max-width — only take the space required by elements. Confidence: 0.75
- Nav links should not have hover underline effects — use opacity transitions instead for hover states. Confidence: 0.70

# animation
- Use GSAP and Lenis for motion and smooth scrolling animations. Confidence: 0.65

# workflow
- Use sub-agents for parallel work when multiple independent components need to be built simultaneously. Confidence: 0.65

# design-reference
- Framer-generated HTML output is the canonical design reference — match it exactly including structure, spacing, and styling. Confidence: 0.60

# page-structure
- Hero sections and feature displays belong on the main page, not on separate routes — keep showcase content integrated into existing pages. Confidence: 0.65
