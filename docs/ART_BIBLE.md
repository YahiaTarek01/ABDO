# The Ashen Hollow — Art & Technical Bible

## Identity
An obsidian cathedral drowned beneath fungal caverns: quiet melancholy, drifting ash, mist, and sudden lethal action. Original silhouettes and motifs; never reproduce Hollow Knight characters, UI, or assets.

## Palette
| Token | Hex | Use |
|---|---|---|
| Canvas Void | `#08090D` | world void and ink |
| Far Fog | `#252B3A` | distant haze |
| Mid Ruins | `#394456` | painted ruins |
| Playable Stone | `#4A6B82` | readable platforms/rim light |
| Hero Highlight | `#F1E8D2` | cloak/bone contrast |
| Bioluminescent Accent | `#6CE5E8` | moss and interactables |
| Danger / Telegraph | `#D85B3F` / `#F2A23A` | enemy warnings |
| Soul Energy | `#E9FFFF` | healing and soul |

## Readability & depth
Hero/enemies use crisp `#08090D` ink and iconic silhouettes. Background outlines are tinted to fog, never black. Stone edges receive subtle slate/cyan rim light. Foreground silhouettes are `#05060A` and scroll at 1.2x camera speed. Parallax speeds: far fog .15, far ruins .30, mid ruins .55, near cavern .80, gameplay 1.00, foreground 1.20.

## Engineering rules
1280x720 internal canvas, FIT scaling, WebGL preferred with Canvas fallback. Clamp frame delta to 33ms. Pool particles, slash arcs, sparks, and projectiles. F3 toggles a lightweight DOM debug overlay showing FPS, player state, green hitboxes, and red hurtboxes.
