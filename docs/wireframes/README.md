# Booking flow wireframes — Rumeli Konak

Direction **C** (Rumeli Kıyısı) · ≤3 clicks to talep.

## Files

| File | Description |
|------|-------------|
| `booking-flow-desktop.mmd` | Mermaid source — desktop flow |
| `booking-flow-mobile.mmd` | Mermaid source — mobile flow |
| `booking-flow-desktop.excalidraw` | Editable Excalidraw (desktop) |
| `booking-flow-mobile.excalidraw` | Editable Excalidraw (mobile) |
| `booking-flow-desktop.png` | Exported PNG (desktop) |
| `booking-flow-mobile.png` | Exported PNG (mobile) |

## Flow

**Desktop:** Home `/tr` (editorial hero + book island) → Room detail (prefilled dates, guest form) → Success (talep alındı). **2 navigation clicks.**

**Mobile:** Same path with sticky book bar after hero scroll; compact fields in sticky bar.

## Export notes

- Mermaid → Excalidraw via project Excalidraw MCP `render_diagram`
- `user-excalidraw` MCP `export_to_image` requires a connected frontend client; PNGs were rendered server-side instead
