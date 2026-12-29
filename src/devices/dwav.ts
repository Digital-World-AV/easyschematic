import { port } from "./_helpers";
import type { DeviceTemplate } from "../types";

/**
 * DWAV-verified device templates, compiled from the CRM Device Ports subform.
 * Ship this file via a normal push+deploy so every DWAV EasySchematic user gets
 * these automatically -- no manual "Import from JSON" step, no localStorage
 * dependency. Each device's `id` should be treated as stable: it round-trips
 * back to the CRM product's compiled template.
 *
 * Do not edit by hand for anything CRM-managed -- regenerate from CRM via the
 * Design Studio compiler once it exists. See dwav-design-studio/docs/CREATED.md.
 */
export const templates: DeviceTemplate[] = [
  {
    id: "37e3b485-ed14-4d44-83d7-703cc6b6df3f",
    dwavVerified: true,
    deviceType: "wired-mic",
    label: "Audio-Technica BP3600",
    manufacturer: "Audio-Technica",
    modelNumber: "BP3600",
    referenceUrl: "https://www.audio-technica.com/en-us/bp3600",
    searchTerms: ["bp3600", "immersive audio", "microphone array", "8-channel", "atmos mic", "dwav"],
    widthMm: 160.4,
    depthMm: 160.4,
    heightMm: 217.7,
    weightKg: 0.656,
    unitCost: 8472,   // MSRP — DWAV rule: never dealer cost in this public file
    ports: [
      {
        ...port("Audio Out (8-ch)", "analog-audio", "output", "multipin"),
        channelCount: 8,
        notes:
          "LEMO 2B 10-pin multi-out on mic body. Ships with LEMO-to-XLRM (x8) breakout cable for 8 discrete channels; each channel requires 48V phantom from the downstream device.",
      },
    ],
  },
  {
    id: "7af08446-b1a9-49ef-a0b7-88b6d789be31",
    dwavVerified: true,
    deviceType: "wired-mic",
    label: "Audio-Technica ATND1061DAN",
    manufacturer: "Audio-Technica",
    modelNumber: "ATND1061DAN",
    referenceUrl: "https://www.audio-technica.com/en-us/atnd1061",
    searchTerms: ["atnd1061", "beamforming", "ceiling array", "dante", "poe", "dwav"],
    widthMm: 227.5,
    depthMm: 227.5,
    heightMm: 30,
    weightKg: 1.25,
    unitCost: 4844,
    ports: [
      {
        ...port("Dante Primary", "dante", "bidirectional", "rj45"),
        linkSpeed: "1G",
        addressable: true,
        poeDrawW: 7,
        notes:
          "Carries Dante audio + mic control data (100 Mbps control over 1 Gbps link). PoE input, IEEE 802.3af Class 0, 7W max.",
      },
      {
        ...port("Dante Secondary", "dante", "bidirectional", "rj45"),
        linkSpeed: "1G",
        addressable: true,
        notes: "Redundant Dante network port (Single Cable or Split mode).",
      },
      {
        ...port("Analog Input", "analog-audio", "input", "phoenix"),
        notes: "Euroblock 3-pin. External analog mic/source input.",
      },
      {
        ...port("Analog Output", "analog-audio", "output", "phoenix"),
        notes: "Euroblock 3-pin. Local analog output for non-Dante integration.",
      },
      {
        ...port("GPI", "contact-closure", "input", "phoenix"),
        notes: "Euroblock 3-pin general-purpose trigger input.",
      },
    ],
  },
  {
    id: "46f26a4d-ce40-4f16-b042-a4e34c1c4d36",
    dwavVerified: true,
    deviceType: "speaker",
    label: "Martin Audio ACS-40TS-W",
    manufacturer: "Martin Audio",
    modelNumber: "ACS-40TS-W",
    referenceUrl: "https://martin-audio.com/products/loudspeakers/acs-40ts",
    searchTerms: ["acs-40ts", "adorn", "ceiling speaker", "70v", "100v", "dwav"],
    widthMm: 221,
    depthMm: 221,
    heightMm: 115,
    weightKg: 2.2,
    unitCost: 135,
    ports: [
      {
        ...port("Audio In", "speaker-level", "input", "terminal-block"),
        notes:
          "Ceramic terminal block, positions 1&2 (+/-). 70V taps: 20/10/5/2.5W; 100V taps: 20/10/5W; 16-ohm direct also selectable.",
      },
      {
        ...port("Link Out", "speaker-level", "output", "terminal-block"),
        notes: "Ceramic terminal block, positions 3&4 (+/-). Loop-through to next speaker in a daisy chain.",
      },
    ],
  },
  {
    id: "1f4c9a2e-6b3d-4e57-8a10-2c9e7d5b4a01",
    deviceType: "display",
    label: "Samsung QM32C",
    shortName: "QM32C",
    manufacturer: "Samsung",
    modelNumber: "QM32C",
    referenceUrl: "https://images.samsung.com/is/content/samsung/assets/de/business/displays/pdf/Datenblatt_Smart-Signage_LH32QMCEBGCXEN.pdf",
    searchTerms: ["qm32c", "qmc", "samsung signage", "32 inch", "commercial display", "tizen", "dwav"],
    widthMm: 727.3,
    heightMm: 421.9,
    depthMm: 28.5,
    weightKg: 5.2,
    powerDrawW: 29,
    voltage: "100-240V",
    unitCost: 840,
    dwavVerified: true,
    // 32" Full HD QMC-series commercial display, VESA 100x100 M4. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI (HDCP 2.2)" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI (HDCP 2.2)" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI (HDCP 2.2)" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 29 W typical (max not published)." },
    ],
  },
  {
    id: "2a5d0b3f-7c4e-4f68-9b21-3d0f8e6c5b02",
    deviceType: "display",
    label: "Samsung QM43C",
    shortName: "QM43C",
    manufacturer: "Samsung",
    modelNumber: "QM43C",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/QMC-Crystal-UHD-Series-Leaflet.pdf",
    searchTerms: ["qm43c", "qmc", "samsung signage", "43 inch", "commercial display", "tizen", "dwav"],
    widthMm: 969.5,
    heightMm: 557.8,
    depthMm: 28.5,
    weightKg: 8.8,
    powerDrawW: 121,
    voltage: "100-240V",
    unitCost: 1090,
    dwavVerified: true,
    // 43" 4K UHD QMC-series commercial display, VESA 200x200 M8. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2 (also the daisy-chain input for DP video-wall mode)." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 121 W max." },
    ],
  },
  {
    id: "3b6e1c40-8d5f-4079-ac32-4e1a9f7d6c03",
    deviceType: "display",
    label: "Samsung QM55C",
    shortName: "QM55C",
    manufacturer: "Samsung",
    modelNumber: "QM55C",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/QMC-Crystal-UHD-Series-Leaflet.pdf",
    searchTerms: ["qm55c", "qmc", "samsung signage", "55 inch", "commercial display", "tizen", "dwav"],
    widthMm: 1237.9,
    heightMm: 708.8,
    depthMm: 28.5,
    weightKg: 15.7,
    powerDrawW: 154,
    voltage: "100-240V",
    unitCost: 1660,
    dwavVerified: true,
    // 55" 4K UHD QMC-series commercial display, VESA 200x200 M8. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2 (also the daisy-chain input for DP video-wall mode)." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 154 W max." },
    ],
  },
  {
    id: "4c7f2d51-9e60-418a-bd43-5f2b0a8e7d04",
    deviceType: "display",
    label: "Samsung QM65C",
    shortName: "QM65C",
    manufacturer: "Samsung",
    modelNumber: "QM65C",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/QMC-Crystal-UHD-Series-Leaflet.pdf",
    searchTerms: ["qm65c", "qmc", "samsung signage", "65 inch", "commercial display", "tizen", "dwav"],
    widthMm: 1456.8,
    heightMm: 831.9,
    depthMm: 28.5,
    weightKg: 21.5,
    powerDrawW: 187,
    voltage: "100-240V",
    unitCost: 1900,
    dwavVerified: true,
    // 65" 4K UHD QMC-series commercial display, VESA 400x300 M8. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2 (also the daisy-chain input for DP video-wall mode)." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 187 W max." },
    ],
  },
  {
    id: "5d803e62-af71-429b-8e54-603c1b9f8e05",
    deviceType: "display",
    label: "Samsung QM75C",
    shortName: "QM75C",
    manufacturer: "Samsung",
    modelNumber: "QM75C",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/QMC-Crystal-UHD-Series-Leaflet.pdf",
    searchTerms: ["qm75c", "qmc", "samsung signage", "75 inch", "commercial display", "tizen", "dwav"],
    widthMm: 1682.3,
    heightMm: 960.4,
    depthMm: 28.5,
    weightKg: 33.0,
    powerDrawW: 214.5,
    voltage: "100-240V",
    unitCost: 4300,
    dwavVerified: true,
    // 75" 4K UHD QMC-series commercial display, VESA 400x400 M8. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2 (also the daisy-chain input for DP video-wall mode)." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 214.5 W max." },
    ],
  },
  {
    id: "6e914f73-b082-43ac-9f65-714d2ca09f06",
    deviceType: "display",
    label: "Samsung QM85C",
    shortName: "QM85C",
    manufacturer: "Samsung",
    modelNumber: "QM85C",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/QMC-Crystal-UHD-Series-Leaflet.pdf",
    searchTerms: ["qm85c", "qmc", "samsung signage", "85 inch", "commercial display", "tizen", "dwav"],
    widthMm: 1904.3,
    heightMm: 1085.3,
    depthMm: 28.5,
    weightKg: 41.4,
    powerDrawW: 330,
    voltage: "100-240V",
    unitCost: 6300,
    dwavVerified: true,
    // 85" 4K UHD QMC-series commercial display, VESA 400x400 M8. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2 (also the daisy-chain input for DP video-wall mode)." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 330 W max." },
    ],
  },
  {
    id: "7fa25084-c193-44bd-a076-825e3db1a007",
    deviceType: "display",
    label: "Samsung QM98C",
    shortName: "QM98C",
    manufacturer: "Samsung",
    modelNumber: "QM98C",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/Samsung-QH98C_QM98C-Enterprise-Leaflet.pdf",
    searchTerms: ["qm98c", "qmc", "samsung signage", "98 inch", "commercial display", "tizen", "dwav"],
    widthMm: 2193.2,
    heightMm: 1248.8,
    depthMm: 48.1,
    weightKg: 56.3,
    powerDrawW: 363,
    voltage: "100-240V",
    unitCost: 8999,
    dwavVerified: true,
    // 98" 4K UHD QMC-series commercial display, VESA 600x400 M8. Verified 2026-09-11 against Samsung's own
    // spec sheets (see referenceUrl); CRM Products record carries the same ports + ES_Template_ID.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2 (also the daisy-chain input for DP video-wall mode)." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 363 W max." },
    ],
  },
  {
    id: "0b0ca970-834f-47a8-9e1c-84fd9d6ff3e8",
    deviceType: "video-bar",
    label: "Logitech Rally Bar",
    shortName: "Rally Bar",
    manufacturer: "Logitech",
    modelNumber: "960-001312",
    referenceUrl: "https://hub.sync.logitech.com/Rally-Bar/post/rally-bar---specifications-y6v2UoNh2YbpNKh",
    searchTerms: ["rally bar", "960-001312", "960-001308", "video bar", "logitech", "collabos", "ptz", "conference camera", "dwav"],
    widthMm: 910,
    heightMm: 164,
    depthMm: 130.5,
    weightKg: 7.08,
    powerDrawW: 90,
    voltage: "100-240V",
    unitCost: 5611.11,
    dwavVerified: true,
    // All-in-one video bar for medium/large rooms: 4K PTZ camera (motorized pan +/-25, tilt +/-15, 15x HD zoom = 5x optical x 3x digital; FOV 90 D / 82.1 H / 52.2 V), AI Viewfinder (174 D), 6-mic beamforming array (23 ft pickup), 2 x 70 mm speakers (99 dB SPL @ 8 W, 1/2 m). 910 x 164 (with table stand) x 130.5 mm, lens depth 28.8 mm, 7.08 kg. Mounts: TV Mount for Video Bars 952-000041, Wall Mount for Video Bars 952-000044.
    // Verified 2026-09-12 against Logitech's own spec page (referenceUrl); the CRM Products record
    // carries the same ports plus the camera facts (Cam_* fields) and this id as ES_Template_ID.
    ports: [
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI 1.4 to the room display; 1080p60 max output (no 4K out)." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI 1.4, second display; 1080p60 max." },
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 1.4 content / BYOD input; 1080p60 passthrough (no 4K passthrough)." },
      { ...port("USB-C (PC)", "usb", "bidirectional", "usb-c"), notes: "USB 3.0 Type-C: the meeting-room PC / laptop connection in USB (PC) and BYOD modes. 2.2 m USB-A to USB-C cable included." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A host port: Logitech Tap (USB), Swytch, DisplayLink adapter for a third display." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A host port." },
      { ...port("USB-A 3", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A host port." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "10/100/1G Ethernet: appliance-mode meetings, Tap IP, Logitech Sync management." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "802.11a/b/g/n/ac MIMO." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Bluetooth Low Energy for the included remote control." },
      { ...port("Mic Pod In", "analog-audio", "input", "multipin"), notes: "Proprietary Logitech 12-pin Rally Mic Pod input: up to 4 Rally Mic Pods, 2 Mic Pod Hubs, 2 x 10 m extension cables." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC from the included 90 W auto-sensing supply (PN 993-001943, 100-240 V, 4.74 A); 1.5 m DC lead. Thermal 57 BTU/hr idle, 64 in meeting." },
    ],
  },
  {
    id: "742dbf25-0edb-446e-93ff-a8977ac08e07",
    deviceType: "video-bar",
    label: "Logitech Rally Bar Mini",
    shortName: "Rally Bar Mini",
    manufacturer: "Logitech",
    modelNumber: "960-001336",
    referenceUrl: "https://hub.sync.logitech.com/rallybarmini/post/specifications---rally-bar-mini-K3ptSACa3kgpz8h",
    searchTerms: ["rally bar mini", "960-001336", "video bar", "logitech", "collabos", "ptz", "conference camera", "dwav"],
    widthMm: 719,
    heightMm: 91.4,
    depthMm: 101,
    weightKg: 4.03,
    powerDrawW: 90,
    voltage: "100-240V",
    unitCost: 3499,
    dwavVerified: true,
    // All-in-one video bar for small/medium rooms: 4K camera, motorized pan +/-25 / tilt +/-15, 4x HD digital zoom, FOV 120 D / 113 H / 80.7 V (163 x 110 total room coverage), AI Viewfinder, 6-mic beamforming array (23 ft), 70 mm woofer + 2 x 1.5 in mid-range (99 dB SPL @ 8 W, 1/2 m). 719 x 91.4 x 101 mm, 4.03 kg. Mounts: TV Mount for Video Bars 952-000041, Wall Mount for Video Bars 952-000044.
    // Verified 2026-09-12 against Logitech's own spec page (referenceUrl); the CRM Products record
    // carries the same ports plus the camera facts (Cam_* fields) and this id as ES_Template_ID.
    ports: [
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI 1.4 to the room display; 1080p60 max output (no 4K out)." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI 1.4, second display; 1080p60 max." },
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 1.4 content / BYOD input; 1080p60 passthrough (no 4K passthrough)." },
      { ...port("USB-C (PC)", "usb", "bidirectional", "usb-c"), notes: "USB 3.0 Type-C: the meeting-room PC / laptop connection in USB (PC) and BYOD modes. 2.2 m USB-A to USB-C cable included." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A host port: Logitech Tap (USB), Swytch, DisplayLink adapter for a third display." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A host port." },
      { ...port("USB-A 3", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A host port." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "10/100/1G Ethernet: appliance-mode meetings, Tap IP, Logitech Sync management." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "802.11a/b/g/n/ac MIMO." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Bluetooth Low Energy for the included remote control." },
      { ...port("Mic Pod In", "analog-audio", "input", "multipin"), notes: "Proprietary Logitech 12-pin Rally Mic Pod input: up to 3 Rally Mic Pods, 2 Mic Pod Hubs, 2 x 10 m extension cables." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC from the included 90 W auto-sensing supply (PN 993-001943, 100-240 V, 4.74 A); 1.5 m DC lead. Thermal 57 BTU/hr idle, 64 in meeting." },
    ],
  },
  {
    id: "cf1ac7fd-28c6-406c-b171-4f70571879c8",
    deviceType: "video-bar",
    label: "Logitech Rally Bar Huddle",
    shortName: "Rally Bar Huddle",
    manufacturer: "Logitech",
    modelNumber: "960-001577",
    referenceUrl: "https://hub.sync.logitech.com/rallybarhuddle/post/rally-bar-huddle-technical-specifications-tswoyEOkgn1Aja7",
    searchTerms: ["rally bar huddle", "960-001577", "960-001485", "video bar", "logitech", "collabos", "huddle room", "conference camera", "dwav"],
    widthMm: 549.6,
    heightMm: 78.9,
    depthMm: 76,
    weightKg: 1.8,
    powerDrawW: 40,
    voltage: "100-240V",
    unitCost: 2480.56,
    dwavVerified: true,
    // All-in-one video bar for huddle/small rooms: 4K digital-PTZ camera (digital pan +/-48 / tilt +/-32 at 4x, 4x digital zoom; FOV 120 D / 113 H / 80 V), motorized privacy shutter, 6-mic array (23 ft), 55 mm ported speaker (8 W). 549.6 x 78.9 x 76 mm, 1.8 kg. Multi Mount in the box (wall / table / display); TV Mount Adapter Kit 952-000248 for above/below a display. No Rally Mic Pod input.
    // Verified 2026-09-12 against Logitech's own spec page (referenceUrl); the CRM Products record
    // carries the same ports plus the camera facts (Cam_* fields) and this id as ES_Template_ID.
    ports: [
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 1.4 to the room display; 1080p max output. One display natively (second via a USB-to-Display adapter)." },
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 1.4 content / BYOD input; 1080p60 passthrough (no 4K passthrough)." },
      { ...port("USB-C (PC)", "usb", "bidirectional", "usb-c"), notes: "USB 3.1 Type-C: the meeting-room PC / laptop connection in USB (PC) and BYOD modes. 2.2 m USB-A to USB-C cable included." },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "USB 3.1 Type-A host port: Logitech Tap (USB), USB-to-Display adapter for a second display." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "10/100/1G Ethernet: appliance-mode meetings, Tap IP, Logitech Sync management. IPv4/IPv6." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "802.11a/b/g/n/ac." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Bluetooth Low Energy." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC from the included auto-sensing supply (100-240 V, 2.1 A = 40 W rating); 1.5 m DC lead. No external Rally Mic Pod input on this model." },
    ],
  },
  {
    id: "5f872f2b-146e-4369-a202-ba66250f5e9f",
    deviceType: "camera",
    label: "Cisco Quad Camera",
    shortName: "Quad Camera",
    manufacturer: "Cisco",
    modelNumber: "CS-QUADCAM=",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/datasheet-c78-738752.html",
    searchTerms: ["quad camera", "cs-quadcam", "cs-quadcam2", "room kit plus", "room kit pro", "webex", "speaker track", "cisco camera", "dwav"],
    widthMm: 950,
    heightMm: 120,
    depthMm: 102.5,
    weightKg: 4.8,
    powerDrawW: 70,
    voltage: "12V DC (100-240V adapter)",
    unitCost: 16238.48,
    dwavVerified: true,
    // Camera + speaker bar for the Room Kit Plus / Pro and SX80 integrator package: four 5K sensors (one 83 deg
    // wide lens + three 50 deg tele lenses, 5x digital zoom, 51.5 deg vertical), 6-element mic array for speaker
    // tracking ONLY (no far-end audio pickup), internal speakers 70 Hz-20 kHz / 90 dB SPL. 950 x 120 x 102.5 mm,
    // 4.8 kg. Needs a Cisco codec - it is not an all-in-one. Also sold as CS-QUADCAM+ / CS-QUADCAM2 (First
    // Light) / CS-QUADCAM2-C+ (Carbon Black): same device. Verified 2026-09-14 against Cisco's Room Kit Plus data
    // sheet, installation guide connector legend and CAD drawing D15386.01; CRM Products carries the same ports.
    ports: [
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "Camera video to the codec camera input (Codec Plus / SX80), 1080p60. High Speed HDMI 1.4b cable." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "Second camera stream, 1080p60 (dual-input codecs such as the SX80 integrator package)." },
      { ...port("Camera Control", "ethernet", "bidirectional", "rj45"), notes: "Point-to-point link to the codec's camera-control Ethernet port: control, speaker-track data and audio to the built-in speakers. Not on the LAN." },
      { ...port("Subwoofer Out", "analog-audio", "output", "rca"), notes: "Line-level RCA for an optional subwoofer; the bar's own speakers are internal (70 Hz-20 kHz, 90 dB SPL max)." },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("Maintenance", "usb", "bidirectional", "usb-micro"), notes: "Micro-USB maintenance port; factory-reset pinhole beside it." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "12 V DC from the supplied 100-240 V adapter (FSP FSP070-AHAN2 or AcBel ADF019, 5.83 A = 70 W rating). Power on/off button and Kensington slot on the same panel." },
    ],
  },
  {
    id: "b441e32b-1ff1-47fa-a1ec-23ca0e9666ac",
    deviceType: "speaker",
    label: "Biamp Desono C-IC6",
    shortName: "C-IC6",
    manufacturer: "Biamp",
    modelNumber: "Desono C-IC6",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_desono_c_ic6_aug23.pdf",
    searchTerms: ["desono", "c-ic6", "ceiling speaker", "conferencing loudspeaker", "biamp", "dwav"],
    widthMm: 276,
    heightMm: 151,
    depthMm: 276,
    weightKg: 3.5,
    voltage: "Passive, 8 ohm (60 W, 240 W peak)",
    unitCost: 276,
    dwavVerified: true,
    // Two-way 6.5 in coaxial conferencing ceiling loudspeaker: 60 Hz-20 kHz (-10 dB), 130 deg conical, 88 dB sensitivity, 112 dB peak SPL,
    // 8 ohm passive, 60 W continuous / 240 W peak. 151 mm deep x 276 mm dia, 248 mm cutout, 3.5 kg; C-ring, tile bridge and paintable grille
    // included; UL 2043 plenum. Euroblock (two parallel pairs) plus two RJ-45 for termination-free feeds from an AMP-450BP or TCM-XA.
    // Verified 2026-09-15 against Biamp data sheet aug23; CRM Products carries the same ports.
    ports: [
      { ...port("Speaker In (Euroblock)", "speaker-level", "input", "phoenix"), notes: "4-pole Euroblock, two parallel pairs, up to 16 AWG. 8 ohm passive, 60 W continuous (240 W peak)." },
      { ...port("Speaker In (RJ-45) 1", "speaker-level", "input", "rj45"), notes: "Termination-free speaker feed over category cable from a Tesira AMP-450BP or Parle TCM-XA." },
      { ...port("Speaker In (RJ-45) 2", "speaker-level", "passthrough", "rj45"), notes: "Parallel loop-through to the next C-IC6 on the same amplifier channel." },
    ],
  },
  {
    id: "4c83603a-5700-414f-b6a2-71683134491e",
    deviceType: "wired-mic",
    label: "Biamp Parl\u00e9 TCM-1",
    shortName: "TCM-1",
    manufacturer: "Biamp",
    modelNumber: "Parl\u00e9 TCM-1",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_parle_tcm-1_jul22.pdf",
    searchTerms: ["parle", "tcm-1", "pendant microphone", "beamtracking", "ceiling mic", "tesira", "biamp", "dwav"],
    widthMm: 63,
    heightMm: 51,
    depthMm: 63,
    weightKg: 0.2,
    powerDrawW: 15.4,
    voltage: "PoE IEEE 802.3at Class 3",
    unitCost: 2101,
    dwavVerified: true,
    // AVB Beamtracking pendant microphone for Tesira: pendant head 63 x 51 x 63 mm / 0.2 kg on a custom 2-pin lead (10 ft max drop) from a
    // plenum box 178 x 51 x 181 mm / 1.1 kg that carries the DSP, PoE (Class 3, 15.4 W) and a second RJ-45 for daisy-chaining up to two TCM-1EX.
    // Three 120 deg zones, 150 Hz-16 kHz, 106 dB max SPL. Verified 2026-09-15 against Biamp data sheet jul22.
    ports: [
      { ...port("Network (PoE)", "ethernet", "bidirectional", "rj45"), poeDrawW: 15.4, addressable: true, notes: "AVB to the Tesira network from the plenum box. PoE IEEE 802.3at Class 3, 15.4 W." },
      { ...port("Pendant Mic (2-pin)", "ethernet", "input", "phoenix"), notes: "Custom 2-pin lead from the pendant head to a 2-pin 3.5 mm Phoenix on the plenum box (digital audio + power); adjustable drop, 3 m max." },
      { ...port("Daisy Chain Out", "ethernet", "output", "rj45"), notes: "To a TCM-1EX plenum box; max three mics per chain (one TCM-1 or TCM-1A plus two TCM-1EX)." },
    ],
  },
  {
    id: "8b46a786-ef1e-4fa9-9e67-cec99d60284b",
    deviceType: "wired-mic",
    label: "Biamp Parl\u00e9 TCM-XA",
    shortName: "TCM-XA",
    manufacturer: "Biamp",
    modelNumber: "Parl\u00e9 TCM-XA",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_parle-mics_all-models_jul22.pdf",
    searchTerms: ["parle", "tcm-xa", "tcm-x", "ceiling microphone", "beamtracking", "poe+ amplifier", "tesira", "biamp", "dwav"],
    widthMm: 150,
    heightMm: 17,
    depthMm: 150,
    weightKg: 0.34,
    powerDrawW: 30,
    voltage: "PoE+ IEEE 802.3at Class 4",
    unitCost: 3150,
    dwavVerified: true,
    // AVB Beamtracking ceiling microphone with a 2-channel PoE+ amplifier in its network box: mic head 150 mm dia x 17 mm / 0.34 kg on a 2 m
    // RJ-45 lead, network box 172 x 30 x 132 mm / 0.68 kg with DSP, PoE+ (Class 4, 30 W), an RJ-45 for a TCM-XEX (10 m max) and two RJ-45
    // speaker outputs (40 W @ 4 ohm / 30 W @ 8 ohm burst, 4 W continuous both driven). Four 90 deg zones, 109 dB max SPL.
    // Verified 2026-09-15 against Biamp Parle all-models data sheet jul22.
    ports: [
      { ...port("Network (PoE+)", "ethernet", "bidirectional", "rj45"), poeDrawW: 30, addressable: true, notes: "One Cat6 (Cat5e min, 100 m max) from the IDF: AVB to the Tesira network and PoE+ Class 4 (30 W) for the box, two mic heads and both amplifier channels." },
      { ...port("Mic Head", "ethernet", "input", "rj45"), notes: "Proprietary digital audio + power to the TCM-XA mic head over category cable (Cat5e min): 2 m captive lead, 10 m max." },
      { ...port("TCM-XEX Expansion", "ethernet", "output", "rj45"), notes: "Second mic (Parle TCM-XEX), proprietary digital + power over category cable (Cat5e min), 10 m max." },
      { ...port("Speaker Out 1", "speaker-level", "output", "rj45"), notes: "Built-in Class D PoE+ amplifier channel 1 on RJ-45: Cat6 (Cat5e min) to a Desono C-IC6 RJ-45 input, no speaker cable; a second C-IC6 loops through in parallel (4 ohm). 40 W @ 4 ohm / 30 W @ 8 ohm burst, 8 W continuous one channel driven, 4 W both." },
      { ...port("Speaker Out 2", "speaker-level", "output", "rj45"), notes: "Second amplifier channel, same rating; software-selectable power vs channel count." },
    ],
  },
  {
    id: "84cff4ca-fb37-47ae-a0e8-63ac605d1f30",
    deviceType: "wired-mic",
    label: "Biamp Parl\u00e9 TCM-XEX",
    shortName: "TCM-XEX",
    manufacturer: "Biamp",
    modelNumber: "Parl\u00e9 TCM-XEX",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_parle_tcm-xex_nov25.pdf",
    searchTerms: ["parle", "tcm-xex", "expansion microphone", "beamtracking", "ceiling mic", "tesira", "devio", "biamp", "dwav"],
    widthMm: 150,
    heightMm: 17,
    depthMm: 150,
    weightKg: 0.34,
    voltage: "From the host TCM-X / TCM-XA box",
    unitCost: 1635,
    dwavVerified: true,
    // Beamtracking expansion ceiling microphone: 150 mm dia x 17 mm / 0.34 kg, four 90 deg zones, 109 dB max SPL. In Tesira systems it hangs
    // off the spare RJ-45 of a TCM-X or TCM-XA network box (2 m captive lead, 10 m max) and cannot stand alone; in Devio it is a standalone mic.
    // Verified 2026-09-15 against Biamp data sheet nov25.
    ports: [
      { ...port("To TCM-X / TCM-XA Box", "ethernet", "input", "rj45"), notes: "Proprietary digital audio + power from the host network box; 2 m captive lead, 10 m max. Not standalone in Tesira systems." },
    ],
  },
  {
    id: "8cafc8bb-7bfc-41bc-9fb6-f980ff485484",
    deviceType: "amplifier",
    label: "Biamp Tesira AMP-450BP",
    shortName: "AMP-450BP",
    manufacturer: "Biamp",
    modelNumber: "Tesira AMP-450BP",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_tesira_amp-450bp.pdf",
    searchTerms: ["tesira", "amp-450bp", "poe+ amplifier", "backpack amplifier", "conferencing amplifier", "avb", "biamp", "dwav"],
    widthMm: 195,
    heightMm: 30,
    depthMm: 120,
    weightKg: 0.7,
    powerDrawW: 30,
    voltage: "PoE+ IEEE 802.3at Class 4",
    unitCost: 1028,
    dwavVerified: true,
    // Four-channel PoE+ conferencing amplifier, AVB endpoint: 195 x 30 x 120 mm, 0.7 kg, plenum rated (UL 2043), mounts to a Desono C-IC6 back
    // can (BPAK). Class D, 50 W @ 4 ohm / 30 W @ 8 ohm burst per channel; 15 W / 7 W / 3 W continuous with 1 / 2 / 4 channels driven;
    // software-selectable power vs channel count. RJ-45 speaker outputs for termination-free category-cable runs.
    // Verified 2026-09-15 against Biamp data sheet; CRM Products carries the same ports.
    ports: [
      { ...port("AVB Network (PoE+)", "ethernet", "bidirectional", "rj45"), poeDrawW: 30, linkSpeed: "1G", addressable: true, notes: "Gigabit Ethernet; AVB audio and control from the Tesira system. PoE+ IEEE 802.3at Class 4, 30 W." },
      { ...port("Speaker Out 1", "speaker-level", "output", "rj45"), notes: "Class D; 50 W @ 4 ohm / 30 W @ 8 ohm burst; 15 W continuous one channel driven, 7 W two, 3 W all four. Category cable to a Desono C-IC6." },
      { ...port("Speaker Out 2", "speaker-level", "output", "rj45"), notes: "As channel 1." },
      { ...port("Speaker Out 3", "speaker-level", "output", "rj45"), notes: "As channel 1." },
      { ...port("Speaker Out 4", "speaker-level", "output", "rj45"), notes: "As channel 1." },
    ],
  },
  {
    id: "5b83e300-4ac8-4c4e-8f11-237d1ae53f01",
    deviceType: "ptz-camera",
    label: "Cisco Room Vision PTZ",
    shortName: "Room Vision PTZ",
    manufacturer: "Cisco", modelNumber: "CS-CAM-RVPTZ-C=",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/conferencing-cameras/room-vision-ptz-ds.html",
    searchTerms: ["room vision ptz", "cs-cam-rvptz", "ttc8-13", "cisco ptz", "ptz camera", "webex camera", "room kit eq", "room kit pro", "dwav"],
    widthMm: 165, heightMm: 196, depthMm: 176, weightKg: 2.36,
    powerDrawW: 25.5,
    unitCost: 14429.75,   // CRM Unit_Price (sale price) — Cisco CS-CAM-RVPTZ-L, synced 2026-09-16
    voltage: "PoE+ IEEE 802.3at Type 2 (42.5-57 V)",
    dwavVerified: true,
    // 4K PTZ for Cisco Room Series codecs: 12x optical / 5x digital (60x total), 80.5 deg HFOV, pan +/-170 deg, tilt -25 to
    // +90 deg, 3840x2160p30 / 1080p60, F1.8-3.6. 165 W x 196 H x 176 D mm, 2.36 kg (data sheet says 2.3). PoE+ Type 2, 12 W
    // average / 3 W standby. Also CS-CAM-RVPTZ-L= (Arctic White) and the -CBUN / -LBUN bundles. Mounts: 1/4-20 tripod thread,
    // wall kit CS-CAM-RVPTZ-CBKC/-CBKL (HDMI + PoE+, 250 mm off the wall) or -WBKC/-WBKL (PoE only, 217 mm), the CBK kit also
    // serves as the inverted ceiling mount (lens 173 mm below the ceiling). Verified 2026-09-16 against Cisco data sheet,
    // CAD drawing D15545.02 and installation guide D15542.03.
    ports: [
      { ...port("Ethernet (PoE+)", "ethernet", "bidirectional", "rj45"), poeDrawW: 25.5, linkSpeed: "1G", addressable: true, notes: "RJ45 10/100/1000 to the codec network; powered by PoE+ IEEE 802.3at Type 2 (12 W average, 3 W standby). Video over IP to Cisco Room Series codecs." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "Camera video to a codec HDMI camera input (up to 3840x2160p30 / 1080p60). Not needed when the camera is used over IP." },
    ],
  },
  {
    id: "26f28910-4b8e-40d2-8fbc-1518abf1f319",
    deviceType: "hdbaset-extender",
    label: "Extron DTP T HWP 4K 331 D",
    shortName: "DTP T HWP 4K 331 D",
    manufacturer: "Extron", modelNumber: "DTP T HWP 4K 331 D",
    referenceUrl: "https://media.extron.com/public/download/files/brochure/dtp_t_hwp_4k_331_d_A4.pdf",
    searchTerms: ["dtp t hwp 4k 331 d", "dtp t hwp 331 d", "60-1421-53", "60-1421-52", "extron dtp transmitter", "hdmi wall plate transmitter", "decorator wallplate", "hdbaset transmitter", "dtp 330", "dwav"],
    widthMm: 43, heightMm: 71, depthMm: 48, weightKg: 0.091,
    voltage: "External PSU: 100-240 VAC 50/60 Hz in, 12 VDC 1 A (12 W) out; or remote-powered over the DTP link in DTP mode",
    unitCost: 960,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Single-gang decorator-style wallplate transmitter: HDMI + analog stereo audio + bidirectional RS-232 and IR over one
    // shielded CATx cable, up to 330 ft (100 m) to a DTP 330-enabled product. HDMI 1.4, HDCP 2.3, max 10.2 Gbps; 4K/UHD
    // @30 Hz 4:4:4 8-bit and @60 Hz 4:2:0 8-bit. Rear recessed 2-position switch selects DTP or HDBaseT output mode -
    // in DTP mode the unit can be remote-powered over the TP link (analog audio + remote power available); in HDBaseT
    // mode remote power is disabled and it must be powered locally. The RJ-45 is a point-to-point TP link, NOT a network
    // port - Extron warns against connecting it to a telecom or computer data network, so it is not addressable.
    // Enclosure (device) 1.7 W x 2.8 H x 1.9 D in = 43 x 71 x 48 mm. Decorator faceplate 2.45 x 4.28 in = 62.2 x 108.7 mm;
    // recommended wall cut-out 1.94 x 3.06 in = 49.3 x 77.8 mm. One PSU can power both this transmitter and its receiver.
    // Also sold as 60-1421-52 (Black). Verified 2026-09-19 against Extron brochure 68-2676-01 Rev. A4 and user guide
    // 68-2544-01 Rev. D.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "Front panel. HDMI 1.4, HDCP 2.3, max 10.2 Gbps (3.4 Gbps per colour). 4K/UHD @30 Hz 4:4:4 8-bit, @60 Hz 4:2:0 8-bit; 1080p/60 Deep Color up to 12-bit. CEC and embedded HD lossless audio pass through." },
      { ...port("DTP / HDBaseT Out", "hdbaset", "output", "rj45"), notes: "Rear panel. Point-to-point shielded TP link, up to 330 ft (100 m) at 1080p60, 2560x1600 and 4K. DTP mode carries HDMI + embedded audio, analog audio, RS-232, IR and remote power; HDBaseT mode drops analog audio and remote power. Not a network port." },
      { ...port("Audio In", "analog-audio", "input", "trs-eighth"), channelCount: 2, notes: "Front panel. 1 stereo (2 channel) unbalanced, 3.5 mm stereo jack: tip L, ring R, sleeve ground. NOT embedded onto the HDMI signal - sent simultaneously with the HDMI embedded audio and output on a separate receiver connector. DTP mode only." },
      { ...port("RS-232 (Over TP)", "serial", "bidirectional", "phoenix"), notes: "Rear panel. Bidirectional RS-232 pass-through. Shares one 3.5 mm 5-pole captive screw 'Over TP' connector with the bidirectional IR line - one physical connector, two signal paths." },
      { ...port("IR (Over TP)", "ir", "bidirectional", "phoenix"), notes: "Rear panel. Bidirectional IR pass-through. Shares one 3.5 mm 5-pole captive screw 'Over TP' connector with the bidirectional RS-232 line - one physical connector, two signal paths." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "Rear panel 2-pole captive screw. Included external PSU: 100-240 VAC 50/60 Hz in, 12 VDC 1 A (12 W) out; one PSU can power both transmitter and receiver. In DTP mode it can instead be remote-powered over the TP link; HDBaseT mode requires local power." },
    ],
  },
  {
    id: "2501f167-5ccc-4e98-8dfc-79a477cbf2b1",
    deviceType: "amplifier",
    label: "Extron NetPA 204 POE",
    shortName: "NetPA 204 POE",
    manufacturer: "Extron", modelNumber: "NetPA 204 POE (60-2047-01)",
    referenceUrl: "https://www.extron.com/download/files/brochure/netpa_204_poe_revA1.pdf",
    searchTerms: ["netpa 204 poe", "netpa", "poe amplifier", "dante amplifier", "ceiling amplifier", "plenum amplifier", "extron amplifier", "60-2047-01", "dwav"],
    widthMm: 221, heightMm: 43, depthMm: 76, weightKg: 0.4,
    powerDrawW: 38.7,
    voltage: "PoE++ IEEE 802.3bt Class 5 (38.7 W max), PoE+ 802.3at Class 4 (25.5 W) or PoE 802.3af Class 3 (13.9 W)",
    dwavVerified: true,
    // Four-channel Dante / AES67 PoE amplifier with a 4x4 DSP mix matrix, made to sit above the ceiling tiles near the speakers:
    // half-rack 1U, 221 W x 43 H x 76 D mm, 0.4 kg, UL 2043 plenum rated, fanless. Up to 20 W rms per channel into 8 or 4 ohm
    // (one or two 8 ohm speakers or one 4 ohm per channel); total output scales with the PoE class - 10-18 W (PoE), 18-20 W (PoE+),
    // 20-23 W (PoE++) per channel. Power, audio and control on one RJ-45. Mounts on the included MBU 123 low-profile kit or the
    // optional ATB 100 tile bridge. Verified 2026-09-20 against Extron brochure 68-3893-01 rev A1 and setup guide 68-3742-50 rev A.
    ports: [
      { ...port("AT (PoE++) - Dante", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 38.7, linkSpeed: "1G", notes: "RJ-45: Dante / AES67 audio in (4 ch), control (SIS, DSP Configurator Pro, Dante Controller) and PoE power on one cable. Negotiates 802.3af / at / bt; output power scales with the class." },
      { ...port("Speaker Out 1", "speaker-level", "output", "phoenix"), notes: "2-pin 5 mm captive screw, Class 2 wiring. Up to 20 W into 8 or 4 ohm: one or two 8 ohm speakers or one 4 ohm per channel; 10-23 W depending on PoE class and channels used." },
      { ...port("Speaker Out 2", "speaker-level", "output", "phoenix"), notes: "2-pin 5 mm captive screw, Class 2 wiring. Same rating as channel 1; each channel set to 8 ohm, 4 ohm or off in DSP Configurator Pro." },
      { ...port("Speaker Out 3", "speaker-level", "output", "phoenix"), notes: "2-pin 5 mm captive screw, Class 2 wiring. Same rating as channel 1." },
      { ...port("Speaker Out 4", "speaker-level", "output", "phoenix"), notes: "2-pin 5 mm captive screw, Class 2 wiring. Same rating as channel 1." },
      { ...port("Remote (mute)", "contact-closure", "input", "phoenix"), notes: "2-pole 3.5 mm captive screw: jump MUTE to G to mute all four outputs." },
      { ...port("Config (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Rear USB Type-C for DSP Configurator Pro when the amplifier cannot be reached over the network." },
    ],
  },
  {
    id: "0658e301-6707-4146-9be5-3e31e8e8af56",
    deviceType: "speaker",
    label: "Martin Audio C4.8T",
    shortName: "C4.8T",
    manufacturer: "Martin Audio", modelNumber: "C4.8T",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/C4.8Tdatasheet.pdf",
    searchTerms: ["c4.8t", "c4 8t", "ceiling speaker", "martin audio", "c-series ceiling", "70v ceiling speaker", "100v ceiling speaker", "flush mount speaker", "dwav"],
    widthMm: 205, heightMm: 131, depthMm: 205, weightKg: 2.6,
    voltage: "Passive: 16 ohm, or 70 V / 100 V line via the included 25 W transformer (taps 25 / 12.5 / 6 W at 100 V; 25 / 12.5 / 6 / 3 W at 70 V)",
    unitCost: 165,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact two-way flush-mount ceiling speaker: 4 in (100 mm) UL94V-0 carbon-fibre-loaded polypropylene cone plus a 0.8 in (19 mm)
    // dome tweeter side by side on the baffle, 5 kHz passive crossover, 100 Hz-20 kHz +/-3 dB (-10 dB at 80 Hz), 86 dB sensitivity,
    // 100 dB continuous / 106 dB peak, 180 deg conical dispersion (-6 dB) up to 10 kHz - made for low ceilings. 16 ohm, 40 W AES /
    // 160 W peak, or 70 / 100 V line through the included 25 W transformer. Steel back can, 205 mm OD x 131 mm deep, 178 mm cut-out,
    // 2.6 kg; white overpaintable bezel and perforated steel grille; tile rails, C bracket, paint mask and template included.
    // UL 2043 (air-handling spaces) and UL 1480. Verified 2026-09-20 against Martin Audio's C4.8T data sheet and product page.
    ports: [
      { ...port("Speaker In (70/100 V or 16 ohm)", "speaker-level", "input", "phoenix"), notes: "Phoenix MSTB 2,5/4-ST rising-clamp plug and socket (fireproofed, pre-wireable). 16 ohm passive, 40 W AES / 160 W peak, or the included 25 W line transformer: 100 V taps 25 / 12.5 / 6 W, 70 V taps 25 / 12.5 / 6 / 3 W. Loop on at the plug." },
    ],
  },
  {
    id: "a1134584-0b4f-466e-b54d-28e6b3ddd689",
    deviceType: "power-distribution",
    label: "ACE PE Electric Pocket Panel",
    shortName: "PE",
    manufacturer: "ACE Backstage", modelNumber: "PE",
    referenceUrl: "https://www.acebackstage.com/product/connextrix-pocket-panels-pnl-100-series/",
    searchTerms: ["ace backstage", "pe", "switchbox", "stage pocket outlet", "connectrix electric panel", "duplex", "dwav"],
    widthMm: 93.7, heightMm: 114.3, depthMm: 63.5, weightKg: 0.454,
    voltage: "120 V AC branch circuit, by EC",
    unitCost: 10.67,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // CONNECTRIX electric pocket panel: one standard duplex outlet on a single-gang switch box, for isolated high
    // voltage in the same pocket as AV connectivity. Complete with duplex switch box, black powder-coated steel
    // mounting plate and a narrow black powder-coated cover plate with mounting screws. Indexed so the plug clears
    // the lid when the pocket is closed. Fits the Half, Full, Double Wide and Super Double Wide pockets, taking one
    // CONNECTRIX panel bay. PE-MP is the Mini Pocket version (use with ISOBBX). UL listed in conjunction with UL
    // listed ACE pockets when the AC is run in isolating conduit.
    // 3.69 W x 4.50 H x 2.50 D in. Dimensions from the AV-iQ product record (ACE publish no PE spec sheet); the
    // 4.50 in height matches the PNL-100 plate height on ACE's own pocket drawings, which is the cross-check.
    // WEIGHT LEFT BLANK - not in ACE's product weight guide.
    ports: [
      { ...port("LINE IN", "power", "input", "terminal-block"), notes: "120 V AC branch circuit hardwired into the switch box by the EC; isolated from the AV bays." },
      { ...port("OUTLET 1", "power", "output", "edison"), notes: "NEMA 5-15R, upper half of the duplex." },
      { ...port("OUTLET 2", "power", "output", "edison"), notes: "NEMA 5-15R, lower half of the duplex." },
    ],
  },
  {
    id: "4e1487e5-6f3e-40f2-bd7b-82781dbb8173",
    deviceType: "led-fixture",
    label: "Chauvet DJ SlimPAR Pro H USB",
    shortName: "SlimPAR Pro H USB",
    manufacturer: "Chauvet DJ", modelNumber: "SLIMPARPROHUSBWHT",
    referenceUrl: "https://www.chauvetdj.com/wp-content/uploads/2016/01/SlimPAR_Pro_H_USB_UM_Rev3_WO.pdf",
    searchTerms: ["slimpar pro h usb", "chauvet dj", "hex par", "rgbaw+uv", "wash light", "d-fi usb", "dwav"],
    widthMm: 253, heightMm: 290, depthMm: 98, weightKg: 3.3,
    powerDrawW: 99,
    voltage: "100 - 240 V AC, 50/60 Hz auto-ranging",
    unitCost: 505.48,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Low-profile hex-colour LED wash PAR, WHITE HOUSING (Chauvet item code 03031280; 03031132 is the black).
    // 12 x 10 W RGBAW+UV (6-in-1) LEDs, 2.4 A LED current, 50,000 hour rated lifespan.
    // Beam angle 24 deg, field angle 41 deg, 3,218 lux at 2 m. Strobe 0-31 Hz.
    // 253 (L) x 98 (W) x 290 (H) mm, 7.2 lb (3.3 kg) - recorded as W 253 x H 290 x D 98, which is how the
    // fixture actually sits: wide face, tall with the yoke, shallow body.
    // Consumption 99 W / 1.4 A at 120 V 60 Hz; 96 W / 0.8 A at 230 V 50 Hz. F 2 A 250 V fuse, replaceable.
    // Indoor only (IP20), convection cooled, maximum ambient 40 C (104 F). Never connect to a dimmer.
    // DMX 6, 7 or 12 channel personalities; standalone sound-active and automatic programs.
    // Rated power_max_w and power_typ_w are the same 99 W: Chauvet publish one consumption figure per voltage,
    // not a max/typical pair.
    ports: [
      { ...port("DMX IN", "dmx", "input", "xlr-3"), notes: "3-pin XLR. DMX personality 6, 7 or 12 channels." },
      { ...port("DMX OUT", "dmx", "output", "xlr-3"), notes: "3-pin XLR through." },
      { ...port("D-Fi USB", "usb", "input", "usb-a"), notes: "USB port for the Chauvet D-Fi USB wireless DMX transceiver (sold separately)." },
      { ...port("AC IN", "power", "input", "iec"), notes: "IEC inlet. 99 W / 1.4 A at 120 V, 60 Hz; 96 W / 0.8 A at 230 V." },
      { ...port("AC OUT", "power", "output", "edison"), notes: "Power link out (Edison in the US, IEC in UK/Europe): up to 5 units at 120 V, 10 at 230 V, 8 A." },
    ],
  },
  {
    id: "73e5741b-05da-4646-97c1-d1066bfdae05",
    deviceType: "speaker",
    label: "Martin Audio CDD15-WR",
    shortName: "CDD15-WR",
    manufacturer: "Martin Audio", modelNumber: "CDD15W-WR",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD15-WRdatasheet.pdf",
    searchTerms: ["cdd15-wr", "cdd15w-wr", "martin audio weatherised", "ip54 speaker", "outdoor coaxial", "dwav"],
    widthMm: 429, heightMm: 691, depthMm: 413, weightKg: 28.3,
    unitCost: 2750,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Weatherised high-output passive two-way Coaxial Differential Dispersion system, rated IP54 - the outdoor
    // version of the CDD15. White (RAL9016); CDD15B-WR is the black.
    // LF 15 in (380 mm) with 3 in voice coil sharing a ferrite motor with the HF; HF 1.4 in (36 mm) exit,
    // 3 in voice coil titanium dome compression driver. 1.6 kHz passive crossover, 68 litre composite enclosure.
    // Dispersion 100-60 deg horizontal x 60 deg vertical, -6 dB, user-rotatable driver.
    // 400 W AES / 1600 W peak, 8 ohms, 100 dB sensitivity, 126 dB continuous / 132 dB peak max SPL.
    // 55 Hz - 18 kHz +/-3 dB. Zinc plated steel grille with weatherised backing. 10 x M8 fly points.
    // Accessories: CDDYA15B/W yoke assembly, WB15B/W wall bracket. No 70/100 V tap - low-Z amplifier load.
    // Recommended amplifiers: iK41, iK81, VIA5002, VIA5004.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low profile 20A push-lock under a weatherproof input panel cover with cable gland. Pins: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same push-lock block." },
    ],
  },
  {
    id: "6f2798e0-5bee-4b84-8d4e-d7a378abe201",
    deviceType: "speaker",
    label: "Martin Audio CDD5",
    shortName: "CDD5",
    manufacturer: "Martin Audio", modelNumber: "CDD5B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD5datasheet.pdf",
    searchTerms: ["cdd5", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 160, heightMm: 230, depthMm: 149, weightKg: 3,
    unitCost: 315,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ultra-compact passive two-way Coaxial Differential Dispersion system in a moulded ABS enclosure.
    // LF 5.25 in (130 mm) with 1.25 in voice coil, ferrite motor; HF 0.75 in (19 mm) fabric dome, neodymium.
    // Dispersion 120-90 deg horizontal x 80 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the
    // wide axis can be put either way round. 2.5 kHz passive crossover, 3 litre enclosure.
    // 100 W AES / 400 W peak, 8 ohms nominal, 90 dB sensitivity, 110 dB continuous / 116 dB peak max SPL.
    // 100 Hz - 20 kHz +/-3 dB. 6 x M5 inserts for wall/ceiling brackets; the ASM10001 (white) / ASM10002 (black)
    // omnidirectional wall bracket ships with the speaker, CDDCB5B/W is the optional close-mount ceiling bracket.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap - this is a low-Z amplifier load.
    // Finish: black (RAL9005 black / RAL9016 white); any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low profile 13A push-lock, 4-way block. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-way push-lock block." },
    ],
  },
  {
    id: "cfc99124-a50a-460b-b7c9-192d1e149fcc",
    deviceType: "speaker",
    label: "Martin Audio CDD5",
    shortName: "CDD5",
    manufacturer: "Martin Audio", modelNumber: "CDD5W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD5datasheet.pdf",
    searchTerms: ["cdd5", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 160, heightMm: 230, depthMm: 149, weightKg: 3,
    unitCost: 315,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ultra-compact passive two-way Coaxial Differential Dispersion system in a moulded ABS enclosure.
    // LF 5.25 in (130 mm) with 1.25 in voice coil, ferrite motor; HF 0.75 in (19 mm) fabric dome, neodymium.
    // Dispersion 120-90 deg horizontal x 80 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the
    // wide axis can be put either way round. 2.5 kHz passive crossover, 3 litre enclosure.
    // 100 W AES / 400 W peak, 8 ohms nominal, 90 dB sensitivity, 110 dB continuous / 116 dB peak max SPL.
    // 100 Hz - 20 kHz +/-3 dB. 6 x M5 inserts for wall/ceiling brackets; the ASM10001 (white) / ASM10002 (black)
    // omnidirectional wall bracket ships with the speaker, CDDCB5B/W is the optional close-mount ceiling bracket.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap - this is a low-Z amplifier load.
    // Finish: white (RAL9005 black / RAL9016 white); any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low profile 13A push-lock, 4-way block. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-way push-lock block." },
    ],
  },
  {
    id: "938584aa-3902-454f-8d1d-df0815c30034",
    deviceType: "amplifier",
    label: "Martin Audio iKON iK41",
    shortName: "iK41",
    manufacturer: "Martin Audio", modelNumber: "iK41",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/ik41-datasheet.pdf",
    searchTerms: ["ik41", "ikon", "martin audio amplifier", "class d", "vu-net", "dante amplifier", "dwav"],
    widthMm: 482, heightMm: 88, depthMm: 441, weightKg: 12.5,
    voltage: "85 - 240 V AC auto-sensing, 47 - 63 Hz",
    unitCost: 7000,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Four-channel Class D amplifier with 96 kHz DSP on all inputs and outputs (48 kHz on outputs when FIR filters are used).
    // Power output: 1500W into 2 ohms, 1500W into 4 ohms, 750W into 8 ohms, 325W into 16 ohms; 3000W bridged per channel pair at 4 or 8 ohms; Constant voltage: 685W at 25V, 1500W at 70V, 1163W at 100V line.
    // Analogue, AES3 and Dante (AES67 compatible) inputs; Ethernet for VU-NET control and monitoring.
    // Dynamic range >113 dBA analogue, >114 dBA AES/Dante. 7 Hz - 30 kHz (-2.5 dB, 4 ohm). THD <0.05%% at 1 kHz.
    // Damping factor >800 ref 8 ohms. Slew rate >60 V/us. Dual vari-speed fans, front-to-back airflow;
    // maximum ambient 40 C (105 F). Series resonant power supply with External Breaker Protection.
    // 2U, 482 x 88 x 441 mm including handles and the optional rear support. 12.5 kg.
    // AMPLIFIER OUTPUTS: 4 x NL4, one per channel.
    // POWER CONSUMPTION LEFT BLANK: the datasheet gives input power as a load-dependent graph, not a single figure.
    ports: [
      { ...port("ANALOGUE IN 1", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 2", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 3", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 4", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE LINK 1", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 2", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 3", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 4", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("AES3 IN", "aes", "input", "xlr-3"), notes: "Neutrik XLR female, balanced, 2 channels." },
      { ...port("AES3 LINK", "aes", "output", "xlr-3"), notes: "Neutrik XLR male, balanced link out." },
      { ...port("DANTE PRIMARY", "dante", "bidirectional", "rj45"), addressable: true, channelCount: 4, notes: "Dante / AES67, 4 channels in. Primary port (iK41 user guide p. 11: Primary and Secondary)." },
      { ...port("DANTE SECONDARY", "dante", "bidirectional", "rj45"), addressable: true, notes: "Dante secondary (redundant) port, same channels as primary." },
      { ...port("NETWORK", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Ethernet for control and monitoring via Martin Audio VU-NET. DHCP, static and auto-IP; direct computer connection without a switch." },
      { ...port("AUX", "contact-closure", "input", "phoenix"), notes: "Aux port, left three pins of the 6-pin Phoenix connector: contact closures recall snapshots or mute / sleep (Aux Style)." },
      { ...port("FAULT RELAY", "contact-closure", "output", "phoenix"), notes: "Fault relay output, right three pins of the 6-pin Phoenix connector, for external monitoring." },
      { ...port("OUT 1", "speaker-level", "output", "speakon"), notes: "Neutrik Speakon NL4." },
      { ...port("OUT 2", "speaker-level", "output", "speakon"), notes: "Neutrik Speakon NL4." },
      { ...port("OUT 3", "speaker-level", "output", "speakon"), notes: "Neutrik Speakon NL4." },
      { ...port("OUT 4", "speaker-level", "output", "speakon"), notes: "Neutrik Speakon NL4." },
      { ...port("AC MAINS", "power", "input", "powercon"), notes: "Neutrik 32A powerCON. Inrush 6A at 115V, 12A at 230V, max for <10 ms." },
    ],
  },
  {
    id: "b7c0fa92-349f-472c-99db-337dbb43a292",
    deviceType: "amplifier",
    label: "Martin Audio iKON iK42",
    shortName: "iK42",
    manufacturer: "Martin Audio", modelNumber: "iK42",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/ik42-datasheet.pdf",
    searchTerms: ["ik42", "ikon", "martin audio amplifier", "class d", "vu-net", "dante amplifier", "dwav"],
    widthMm: 482, heightMm: 88, depthMm: 441, weightKg: 12.5,
    voltage: "85 - 240 V AC auto-sensing, 47 - 63 Hz",
    unitCost: 10500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Four-channel Class D amplifier with 96 kHz DSP on all inputs and outputs (48 kHz on outputs when FIR filters are used).
    // Power output: 5000W into 2 ohms, 3000W into 4 ohms, 1500W into 8 ohms, 750W into 16 ohms; 10000W bridged per channel pair at 4 ohms, 6000W at 8 ohms; Constant voltage: 1250W at 25V, 3500W at 70V, 5000W at 100V line.
    // Analogue, AES3 and Dante (AES67 compatible) inputs; Ethernet for VU-NET control and monitoring.
    // Dynamic range >113 dBA analogue, >114 dBA AES/Dante. 7 Hz - 30 kHz (-2.5 dB, 4 ohm). THD <0.05%% at 1 kHz.
    // Damping factor >800 ref 8 ohms. Slew rate >60 V/us. Dual vari-speed fans, front-to-back airflow;
    // maximum ambient 40 C (105 F). Series resonant power supply with External Breaker Protection.
    // 2U, 482 x 88 x 441 mm including handles and the optional rear support. 12.5 kg.
    // AMPLIFIER OUTPUTS: 4 x NL4, one per channel.
    // POWER CONSUMPTION LEFT BLANK: the datasheet gives input power as a load-dependent graph, not a single figure.
    ports: [
      { ...port("ANALOGUE IN 1", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 2", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 3", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 4", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE LINK 1", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 2", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 3", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 4", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("AES3 IN", "aes", "input", "xlr-3"), notes: "Neutrik XLR female, balanced, 2 channels." },
      { ...port("AES3 LINK", "aes", "output", "xlr-3"), notes: "Neutrik XLR male, balanced link out." },
      { ...port("DANTE PRIMARY", "dante", "bidirectional", "rj45"), addressable: true, channelCount: 4, notes: "Dante / AES67, 4 channels in. Primary port (user guide: Primary and Secondary)." },
      { ...port("DANTE SECONDARY", "dante", "bidirectional", "rj45"), addressable: true, notes: "Dante secondary (redundant) port, same channels as primary." },
      { ...port("NETWORK", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Ethernet for control and monitoring via Martin Audio VU-NET. DHCP, static and auto-IP; direct computer connection without a switch." },
      { ...port("OUT 1", "speaker-level", "output", "speakon"), notes: "Neutrik NL4, channel 1 on 1+/1-. Also carries channel 2 on 2+/2- (duplicate, for bi-amp). Bridged 1+2: pins 1+/2+." },
      { ...port("OUT 2", "speaker-level", "output", "speakon"), notes: "Neutrik NL4, channel 2 on 1+/1-." },
      { ...port("OUT 3", "speaker-level", "output", "speakon"), notes: "Neutrik NL4, channel 3 on 1+/1-. Also carries channel 4 on 2+/2- (duplicate, for bi-amp). Bridged 3+4: pins 1+/2+." },
      { ...port("OUT 4", "speaker-level", "output", "speakon"), notes: "Neutrik NL4, channel 4 on 1+/1-." },
      { ...port("AUX", "contact-closure", "input", "phoenix"), notes: "Aux port, Phoenix pluggable terminal block: contact closures recall snapshots or mute / sleep (Aux Style)." },
      { ...port("FAULT RELAY", "contact-closure", "output", "phoenix"), notes: "Isolated fault relay output, Phoenix pluggable terminal block, for external monitoring." },
      { ...port("AC MAINS", "power", "input", "powercon"), notes: "Neutrik 32A powerCON. Inrush 6A at 115V, 12A at 230V, max for <10 ms." },
    ],
  },
  {
    id: "c8020e18-742a-430e-a035-69545edcd0c3",
    deviceType: "amplifier",
    label: "Martin Audio iKON iK81",
    shortName: "iK81",
    manufacturer: "Martin Audio", modelNumber: "iK81",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/ik81-datasheet.pdf",
    searchTerms: ["ik81", "ikon", "martin audio amplifier", "class d", "vu-net", "dante amplifier", "dwav"],
    widthMm: 482, heightMm: 88, depthMm: 441, weightKg: 12.5,
    voltage: "85 - 240 V AC auto-sensing, 47 - 63 Hz",
    unitCost: 11250,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Eight-channel Class D amplifier with 96 kHz DSP on all inputs and outputs (48 kHz on outputs when FIR filters are used).
    // Power output: 1250W into 2, 4 or 8 ohms, 625W into 16 ohms; 2500W bridged per channel pair at 4 or 8 ohms; Constant voltage: 625W at 25V, 1250W at 70V, 1250W at 100V line.
    // Analogue, AES3 and Dante (AES67 compatible) inputs; Ethernet for VU-NET control and monitoring.
    // Dynamic range >113 dBA analogue, >114 dBA AES/Dante. 7 Hz - 30 kHz (-2.5 dB, 4 ohm). THD <0.05%% at 1 kHz.
    // Damping factor >800 ref 8 ohms. Slew rate >60 V/us. Dual vari-speed fans, front-to-back airflow;
    // maximum ambient 40 C (105 F). Series resonant power supply with External Breaker Protection.
    // 2U, 482 x 88 x 441 mm including handles and the optional rear support. 12.5 kg.
    // AMPLIFIER OUTPUTS are 4 x NL4 on every model in the range - on the iK81 each NL4 carries two channels.
    // POWER CONSUMPTION LEFT BLANK: the datasheet gives input power as a load-dependent graph, not a single figure.
    ports: [
      { ...port("ANALOGUE IN 1", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 2", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 3", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE IN 4", "analog-audio", "input", "xlr-3"), notes: "Neutrik XLR female, 20 kohm balanced to ground, +20 dBu maximum input level." },
      { ...port("ANALOGUE LINK 1", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 2", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 3", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("ANALOGUE LINK 4", "analog-audio", "output", "xlr-3"), notes: "Neutrik XLR male, parallel link out." },
      { ...port("AES3 IN", "aes", "input", "xlr-3"), notes: "Neutrik XLR female, balanced, 2 channels." },
      { ...port("AES3 LINK", "aes", "output", "xlr-3"), notes: "Neutrik XLR male, balanced link out." },
      { ...port("DANTE PRIMARY", "dante", "bidirectional", "rj45"), addressable: true, channelCount: 8, notes: "Dante / AES67, 8 channels in. Primary port (user guide: Primary and Secondary)." },
      { ...port("DANTE SECONDARY", "dante", "bidirectional", "rj45"), addressable: true, notes: "Dante secondary (redundant) port, same channels as primary." },
      { ...port("NETWORK", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Ethernet for control and monitoring via Martin Audio VU-NET. DHCP, static and auto-IP; direct computer connection without a switch." },
      { ...port("OUT 1 CH 1", "speaker-level", "output", "speakon"), notes: "Channel 1 on NL4 OUT 1, pins 1+/1- (each NL4 carries 2 channels). Bridged 1+2: pins 1+/2+ of OUT 1." },
      { ...port("OUT 1 CH 2", "speaker-level", "output", "speakon"), notes: "Channel 2 on NL4 OUT 1, pins 2+/2- (each NL4 carries 2 channels). Bridged 1+2: pins 1+/2+ of OUT 1." },
      { ...port("OUT 2 CH 3", "speaker-level", "output", "speakon"), notes: "Channel 3 on NL4 OUT 2, pins 1+/1- (each NL4 carries 2 channels). Bridged 3+4: pins 1+/2+ of OUT 2." },
      { ...port("OUT 2 CH 4", "speaker-level", "output", "speakon"), notes: "Channel 4 on NL4 OUT 2, pins 2+/2- (each NL4 carries 2 channels). Bridged 3+4: pins 1+/2+ of OUT 2." },
      { ...port("OUT 3 CH 5", "speaker-level", "output", "speakon"), notes: "Channel 5 on NL4 OUT 3, pins 1+/1- (each NL4 carries 2 channels). Bridged 5+6: pins 1+/2+ of OUT 3." },
      { ...port("OUT 3 CH 6", "speaker-level", "output", "speakon"), notes: "Channel 6 on NL4 OUT 3, pins 2+/2- (each NL4 carries 2 channels). Bridged 5+6: pins 1+/2+ of OUT 3." },
      { ...port("OUT 4 CH 7", "speaker-level", "output", "speakon"), notes: "Channel 7 on NL4 OUT 4, pins 1+/1- (each NL4 carries 2 channels). Bridged 7+8: pins 1+/2+ of OUT 4." },
      { ...port("OUT 4 CH 8", "speaker-level", "output", "speakon"), notes: "Channel 8 on NL4 OUT 4, pins 2+/2- (each NL4 carries 2 channels). Bridged 7+8: pins 1+/2+ of OUT 4." },
      { ...port("AUX", "contact-closure", "input", "phoenix"), notes: "Aux port, Phoenix pluggable terminal block: contact closures recall snapshots or mute / sleep (Aux Style)." },
      { ...port("FAULT RELAY", "contact-closure", "output", "phoenix"), notes: "Isolated fault relay output, Phoenix pluggable terminal block, for external monitoring." },
      { ...port("AC MAINS", "power", "input", "powercon"), notes: "Neutrik 32A powerCON. Inrush 6A at 115V, 12A at 230V, max for <10 ms." },
    ],
  },
  {
    id: "cdb91e50-c35c-46ab-b128-e3a85b64d54c",
    deviceType: "speaker",
    label: "Martin Audio TORUS T1215",
    shortName: "TORUS T1215",
    manufacturer: "Martin Audio", modelNumber: "T1215-W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/T1215datasheet.pdf",
    searchTerms: ["t1215", "torus", "martin audio", "constant curvature array", "array element", "dwav"],
    widthMm: 650, heightMm: 369, depthMm: 452, weightKg: 31,
    unitCost: 4500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TORUS T1215: passive two-way 12” constant curvature array element, 60-75-90 deg horizontal (Dynamic Horn Flare) x 15 deg vertical.
    // LF 12 in with 3 in voice coil, neodymium; HF 3 x 1 in exit, 1.4 in voice coil HT polymer dome neodymium compression drivers.
    // 400 W AES / 1600 W peak, 8 ohms, 100 dB sensitivity (2.83 V 1 m free field), 128dB continuous, 134dB peak.
    // Martin Audio quote a crest factor of 2 (6 dB peak to continuous); add 6 dB to compare with makers quoting 12 dB.
    // Frequency response see datasheet.
    // Plywood enclosure in PU textured paint, two pocket handles, full-width steel grille with cloth backing.
    // Integral rigging for vertical and horizontal arrays of up to six enclosures; pole-mount fixing.
    // Powered by Martin Audio iKON amplifiers (VU-NET control, Dante); modelled in DISPLAY 3.
    // Finish: white. Standard is black (T1215B); white is made to order.
    // No 70/100 V tap - this is a low-Z amplifier load.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "Neutrik NL4. Passive configuration on pins 1+/1- or 2+/2-, selected by the rear-panel switch." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel link for the next enclosure in the array." },
    ],
  },
  {
    id: "653ad00e-7d0f-4478-ae70-356b16897d48",
    deviceType: "speaker",
    label: "Martin Audio TORUS T1215",
    shortName: "TORUS T1215",
    manufacturer: "Martin Audio", modelNumber: "T1215",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/T1215datasheet.pdf",
    searchTerms: ["t1215", "torus", "martin audio", "constant curvature array", "array element", "dwav"],
    widthMm: 650, heightMm: 369, depthMm: 452, weightKg: 31,
    unitCost: 4500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TORUS T1215: passive two-way 12” constant curvature array element, 60-75-90 deg horizontal (Dynamic Horn Flare) x 15 deg vertical.
    // LF 12 in with 3 in voice coil, neodymium; HF 3 x 1 in exit, 1.4 in voice coil HT polymer dome neodymium compression drivers.
    // 400 W AES / 1600 W peak, 8 ohms, 100 dB sensitivity (2.83 V 1 m free field), 128dB continuous, 134dB peak.
    // Martin Audio quote a crest factor of 2 (6 dB peak to continuous); add 6 dB to compare with makers quoting 12 dB.
    // Frequency response see datasheet.
    // Plywood enclosure in PU textured paint, two pocket handles, full-width steel grille with cloth backing.
    // Integral rigging for vertical and horizontal arrays of up to six enclosures; pole-mount fixing.
    // Powered by Martin Audio iKON amplifiers (VU-NET control, Dante); modelled in DISPLAY 3.
    // Finish: black. Standard is black (T1215B); white is made to order.
    // No 70/100 V tap - this is a low-Z amplifier load.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "Neutrik NL4. Passive configuration on pins 1+/1- or 2+/2-, selected by the rear-panel switch." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel link for the next enclosure in the array." },
    ],
  },
  {
    id: "3ebcbb9b-b7c7-4a81-8337-4547092d9ad1",
    deviceType: "speaker",
    label: "Martin Audio TORUS T1230",
    shortName: "TORUS T1230",
    manufacturer: "Martin Audio", modelNumber: "T1230-W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/T1230datasheet.pdf",
    searchTerms: ["t1230", "torus", "martin audio", "constant curvature array", "array element", "dwav"],
    widthMm: 650, heightMm: 350, depthMm: 442, weightKg: 26,
    unitCost: 4500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TORUS T1230: passive two-way 12” constant curvature array element, 60-75-90 deg horizontal (Dynamic Horn Flare) x 30 deg vertical.
    // LF 12 in with 3 in voice coil, neodymium; HF 3 x 1 in exit, 1.4 in voice coil HT polymer dome neodymium compression drivers.
    // 400 W AES / 1600 W peak, 8 ohms, 99 dB sensitivity (2.83 V 1 m free field), 126dB continuous, 132dB peak.
    // Martin Audio quote a crest factor of 2 (6 dB peak to continuous); add 6 dB to compare with makers quoting 12 dB.
    // Frequency response see datasheet.
    // Plywood enclosure in PU textured paint, two pocket handles, full-width steel grille with cloth backing.
    // Integral rigging for vertical and horizontal arrays of up to six enclosures; pole-mount fixing.
    // Powered by Martin Audio iKON amplifiers (VU-NET control, Dante); modelled in DISPLAY 3.
    // Finish: white. Standard is black (T1230B); white is made to order.
    // No 70/100 V tap - this is a low-Z amplifier load.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "Neutrik NL4. Passive configuration on pins 1+/1- or 2+/2-, selected by the rear-panel switch." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel link for the next enclosure in the array." },
    ],
  },
  {
    id: "b7a0e1fb-9ecf-48ad-adb0-9ee8568b1300",
    deviceType: "speaker",
    label: "Martin Audio TORUS T1230",
    shortName: "TORUS T1230",
    manufacturer: "Martin Audio", modelNumber: "T1230",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/T1230datasheet.pdf",
    searchTerms: ["t1230", "torus", "martin audio", "constant curvature array", "array element", "dwav"],
    widthMm: 650, heightMm: 350, depthMm: 442, weightKg: 26,
    unitCost: 4500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TORUS T1230: passive two-way 12” constant curvature array element, 60-75-90 deg horizontal (Dynamic Horn Flare) x 30 deg vertical.
    // LF 12 in with 3 in voice coil, neodymium; HF 3 x 1 in exit, 1.4 in voice coil HT polymer dome neodymium compression drivers.
    // 400 W AES / 1600 W peak, 8 ohms, 99 dB sensitivity (2.83 V 1 m free field), 126dB continuous, 132dB peak.
    // Martin Audio quote a crest factor of 2 (6 dB peak to continuous); add 6 dB to compare with makers quoting 12 dB.
    // Frequency response see datasheet.
    // Plywood enclosure in PU textured paint, two pocket handles, full-width steel grille with cloth backing.
    // Integral rigging for vertical and horizontal arrays of up to six enclosures; pole-mount fixing.
    // Powered by Martin Audio iKON amplifiers (VU-NET control, Dante); modelled in DISPLAY 3.
    // Finish: black. Standard is black (T1230B); white is made to order.
    // No 70/100 V tap - this is a low-Z amplifier load.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "Neutrik NL4. Passive configuration on pins 1+/1- or 2+/2-, selected by the rear-panel switch." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel link for the next enclosure in the array." },
    ],
  },
  {
    id: "7423fe14-aae7-41b0-b756-bf574b86368d",
    deviceType: "speaker",
    label: "Martin Audio TORUS T820",
    shortName: "TORUS T820",
    manufacturer: "Martin Audio", modelNumber: "T820-W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/T820datasheet.pdf",
    searchTerms: ["t820", "torus", "martin audio", "constant curvature array", "array element", "dwav"],
    widthMm: 500, heightMm: 257, depthMm: 320, weightKg: 14,
    unitCost: 3000,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TORUS T820: passive two-way 8” constant curvature array element, 100 deg horizontal x 20 deg vertical.
    // LF 8 in with 2 in voice coil, neodymium; HF 2 x 1 in exit, 1.4 in voice coil HT polymer dome neodymium compression drivers.
    // 200 W AES / 800 W peak, 8 ohms, 97 dB sensitivity (2.83 V 1 m free field), 124dB continuous, 130dB peak.
    // Martin Audio quote a crest factor of 2 (6 dB peak to continuous); add 6 dB to compare with makers quoting 12 dB.
    // Frequency response 70 Hz - 18 kHz +/-3 dB with iKON settings, -10 dB at 56 Hz.
    // Plywood enclosure in PU textured paint, two pocket handles, full-width steel grille with cloth backing.
    // Integral rigging for vertical and horizontal arrays of up to six enclosures; pole-mount fixing.
    // Powered by Martin Audio iKON amplifiers (VU-NET control, Dante); modelled in DISPLAY 3.
    // Finish: white. Standard is black (T820B); white is made to order.
    // No 70/100 V tap - this is a low-Z amplifier load.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "Neutrik NL4. Passive configuration on pins 1+/1- or 2+/2-, selected by the rear-panel switch." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel link for the next enclosure in the array." },
    ],
  },
  {
    id: "9fe30450-6662-430d-a512-9044725efabe",
    deviceType: "speaker",
    label: "Martin Audio TORUS T820",
    shortName: "TORUS T820",
    manufacturer: "Martin Audio", modelNumber: "T820",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/T820datasheet.pdf",
    searchTerms: ["t820", "torus", "martin audio", "constant curvature array", "array element", "dwav"],
    widthMm: 500, heightMm: 257, depthMm: 320, weightKg: 14,
    unitCost: 3000,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TORUS T820: passive two-way 8” constant curvature array element, 100 deg horizontal x 20 deg vertical.
    // LF 8 in with 2 in voice coil, neodymium; HF 2 x 1 in exit, 1.4 in voice coil HT polymer dome neodymium compression drivers.
    // 200 W AES / 800 W peak, 8 ohms, 97 dB sensitivity (2.83 V 1 m free field), 124dB continuous, 130dB peak.
    // Martin Audio quote a crest factor of 2 (6 dB peak to continuous); add 6 dB to compare with makers quoting 12 dB.
    // Frequency response 70 Hz - 18 kHz +/-3 dB with iKON settings, -10 dB at 56 Hz.
    // Plywood enclosure in PU textured paint, two pocket handles, full-width steel grille with cloth backing.
    // Integral rigging for vertical and horizontal arrays of up to six enclosures; pole-mount fixing.
    // Powered by Martin Audio iKON amplifiers (VU-NET control, Dante); modelled in DISPLAY 3.
    // Finish: black. Standard is black (T820B); white is made to order.
    // No 70/100 V tap - this is a low-Z amplifier load.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "Neutrik NL4. Passive configuration on pins 1+/1- or 2+/2-, selected by the rear-panel switch." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel link for the next enclosure in the array." },
    ],
  },
  {
    id: "4ef1e9a6-6986-4d7b-b971-ac23ff654c17",
    deviceType: "amplifier",
    label: "QSC CX-Q 2K4",
    shortName: "CX-Q 2K4",
    manufacturer: "QSC", modelNumber: "CX-Q 2K4",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/cx-q/4_channel/q_rep_specs_cxq_4ch.pdf",
    searchTerms: ["cx-q 2k4", "cx-q", "q-sys amplifier", "network amplifier", "flexamp", "q-lan", "dwav"],
    widthMm: 482, heightMm: 89, depthMm: 406, weightKg: 10.4,
    voltage: "AC mains, IEC C-14 inlet",
    unitCost: 3235,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Q-SYS network amplifier, 500 W per channel, 2RU.
    // 5th generation high-efficiency Class D hybrid powertrain on the PL380 PowerLight platform, with fully
    // active Power Factor Correction. FlexAmp allows asymmetric per-channel power; FAST (Flexible Amplifier
    // Summing Technology) combines channels in bridge, parallel or bridge/parallel mode for up to 200 Vrms
    // or up to 35 A. Low impedance, 70 V and 100 V direct drive on all channels - no output transformers.
    // Native Q-SYS component: drag-and-drop into a design, with Intrinsic Correction loudspeaker voicings.
    // 4 channels of mic/line input with +12 V phantom act as Q-SYS on-ramps.
    // Noise: unweighted output unmuted >102 dB, weighted output muted >106 dB.
    // Protection: short circuit, open circuit, over current, over voltage, thermal, RF, DC fault shutdown,
    // active inrush limiting, on/off muting.
    // 89 x 482 x 406 mm (H x W x D), 10.4 kg net.
    // POWER CONSUMPTION LEFT BLANK: QSC publish current draw and heat loss as per-load tables, not one figure.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("Q-LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "Q-LAN network - audio transport, control and monitoring as a native Q-SYS component. QSC's spec sheet says 'Q-LAN Network connectivity' without stating a port count; one port recorded." },
      { ...port("OUTPUT 1", "speaker-level", "output", "phoenix"), notes: "Channel 1: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 2", "speaker-level", "output", "phoenix"), notes: "Channel 2: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 3", "speaker-level", "output", "phoenix"), notes: "Channel 3: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 4", "speaker-level", "output", "phoenix"), notes: "Channel 4: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 8, notes: "Eight configurable bi-directional GPIO connections." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC C-14 inlet with AC power disconnect; locking IEC cord supplied." },
    ],
  },
  {
    id: "8952ed98-0d58-4522-b678-f1794337d9aa",
    deviceType: "amplifier",
    label: "QSC CX-Q 4K4",
    shortName: "CX-Q 4K4",
    manufacturer: "QSC", modelNumber: "CX-Q 4K4",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/cx-q/4_channel/q_rep_specs_cxq_4ch.pdf",
    searchTerms: ["cx-q 4k4", "cx-q", "q-sys amplifier", "network amplifier", "flexamp", "q-lan", "dwav"],
    widthMm: 482, heightMm: 89, depthMm: 406, weightKg: 11.3,
    voltage: "AC mains, IEC C-14 inlet",
    unitCost: 4355,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Q-SYS network amplifier, 1000 W per channel, 2RU.
    // 5th generation high-efficiency Class D hybrid powertrain on the PL380 PowerLight platform, with fully
    // active Power Factor Correction. FlexAmp allows asymmetric per-channel power; FAST (Flexible Amplifier
    // Summing Technology) combines channels in bridge, parallel or bridge/parallel mode for up to 200 Vrms
    // or up to 35 A. Low impedance, 70 V and 100 V direct drive on all channels - no output transformers.
    // Native Q-SYS component: drag-and-drop into a design, with Intrinsic Correction loudspeaker voicings.
    // 4 channels of mic/line input with +12 V phantom act as Q-SYS on-ramps.
    // Noise: unweighted output unmuted >102 dB, weighted output muted >106 dB.
    // Protection: short circuit, open circuit, over current, over voltage, thermal, RF, DC fault shutdown,
    // active inrush limiting, on/off muting.
    // 89 x 482 x 406 mm (H x W x D), 11.3 kg net.
    // POWER CONSUMPTION LEFT BLANK: QSC publish current draw and heat loss as per-load tables, not one figure.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("Q-LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "Q-LAN network - audio transport, control and monitoring as a native Q-SYS component. QSC's spec sheet says 'Q-LAN Network connectivity' without stating a port count; one port recorded." },
      { ...port("OUTPUT 1", "speaker-level", "output", "phoenix"), notes: "Channel 1: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 2", "speaker-level", "output", "phoenix"), notes: "Channel 2: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 3", "speaker-level", "output", "phoenix"), notes: "Channel 3: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 4", "speaker-level", "output", "phoenix"), notes: "Channel 4: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 8, notes: "Eight configurable bi-directional GPIO connections." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC C-14 inlet with AC power disconnect; locking IEC cord supplied." },
    ],
  },
  {
    id: "348cef68-3778-4641-a700-62204945edd7",
    deviceType: "amplifier",
    label: "QSC CX-Q 8K4",
    shortName: "CX-Q 8K4",
    manufacturer: "QSC", modelNumber: "CX-Q 8K4",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/cx-q/4_channel/q_rep_specs_cxq_4ch.pdf",
    searchTerms: ["cx-q 8k4", "cx-q", "q-sys amplifier", "network amplifier", "flexamp", "q-lan", "dwav"],
    widthMm: 482, heightMm: 89, depthMm: 406, weightKg: 11.8,
    voltage: "AC mains, IEC C-14 inlet",
    unitCost: 5465,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Q-SYS network amplifier, 2000 W per channel, 2RU.
    // 5th generation high-efficiency Class D hybrid powertrain on the PL380 PowerLight platform, with fully
    // active Power Factor Correction. FlexAmp allows asymmetric per-channel power; FAST (Flexible Amplifier
    // Summing Technology) combines channels in bridge, parallel or bridge/parallel mode for up to 200 Vrms
    // or up to 35 A. Low impedance, 70 V and 100 V direct drive on all channels - no output transformers.
    // Native Q-SYS component: drag-and-drop into a design, with Intrinsic Correction loudspeaker voicings.
    // 4 channels of mic/line input with +12 V phantom act as Q-SYS on-ramps.
    // Noise: unweighted output unmuted >102 dB, weighted output muted >106 dB.
    // Protection: short circuit, open circuit, over current, over voltage, thermal, RF, DC fault shutdown,
    // active inrush limiting, on/off muting.
    // 89 x 482 x 406 mm (H x W x D), 11.8 kg net.
    // POWER CONSUMPTION LEFT BLANK: QSC publish current draw and heat loss as per-load tables, not one figure.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("Q-LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "Q-LAN network - audio transport, control and monitoring as a native Q-SYS component. QSC's spec sheet says 'Q-LAN Network connectivity' without stating a port count; one port recorded." },
      { ...port("OUTPUT 1", "speaker-level", "output", "phoenix"), notes: "Channel 1: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 2", "speaker-level", "output", "phoenix"), notes: "Channel 2: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 3", "speaker-level", "output", "phoenix"), notes: "Channel 3: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 4", "speaker-level", "output", "phoenix"), notes: "Channel 4: +/- pair on the 8-pin touch-proof Euroblock (green). Low-Z, 70 V or 100 V direct drive." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 8, notes: "Eight configurable bi-directional GPIO connections." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC C-14 inlet with AC power disconnect; locking IEC cord supplied." },
    ],
  },
  {
    id: "d04a97c3-3b52-49bd-948f-74d85fc762c5",
    deviceType: "amplifier",
    label: "QSC CX-Q 8K8",
    shortName: "CX-Q 8K8",
    manufacturer: "QSC", modelNumber: "CX-Q 8K8",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/cx-q/8_channel/q_rep_specs_cxq_8ch.pdf",
    searchTerms: ["cx-q 8k8", "cx-q", "q-sys amplifier", "network amplifier", "flexamp", "q-lan", "dwav"],
    widthMm: 482, heightMm: 89, depthMm: 406, weightKg: 11.8,
    voltage: "AC mains, IEC C-14 inlet",
    unitCost: 7915,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8-channel Q-SYS network amplifier, 1000 W per channel, 2RU.
    // 5th generation high-efficiency Class D hybrid powertrain on the PL380 PowerLight platform, with fully
    // active Power Factor Correction. FlexAmp allows asymmetric per-channel power; FAST (Flexible Amplifier
    // Summing Technology) combines channels in bridge, parallel or bridge/parallel mode for up to 200 Vrms
    // or up to 35 A. Low impedance, 70 V and 100 V direct drive on all channels - no output transformers.
    // Native Q-SYS component: drag-and-drop into a design, with Intrinsic Correction loudspeaker voicings.
    // 8 channels of mic/line input with +12 V phantom act as Q-SYS on-ramps.
    // Noise: unweighted output unmuted >102 dB, weighted output muted >106 dB.
    // Protection: short circuit, open circuit, over current, over voltage, thermal, RF, DC fault shutdown,
    // active inrush limiting, on/off muting.
    // 89 x 482 x 406 mm (H x W x D), 11.8 kg net.
    // POWER CONSUMPTION LEFT BLANK: QSC publish current draw and heat loss as per-load tables, not one figure.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 5", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 6", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 7", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 8", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("Q-LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "Q-LAN network - audio transport, control and monitoring as a native Q-SYS component. QSC's spec sheet says 'Q-LAN Network connectivity' without stating a port count; one port recorded." },
      { ...port("OUTPUT 1", "speaker-level", "output", "phoenix"), notes: "Channel 1: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 2", "speaker-level", "output", "phoenix"), notes: "Channel 2: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 3", "speaker-level", "output", "phoenix"), notes: "Channel 3: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 4", "speaker-level", "output", "phoenix"), notes: "Channel 4: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 5", "speaker-level", "output", "phoenix"), notes: "Channel 5: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 6", "speaker-level", "output", "phoenix"), notes: "Channel 6: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 7", "speaker-level", "output", "phoenix"), notes: "Channel 7: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 8", "speaker-level", "output", "phoenix"), notes: "Channel 8: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 8, notes: "Eight configurable bi-directional GPIO connections." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC C-14 inlet with AC power disconnect; locking IEC cord supplied." },
    ],
  },
  {
    id: "24cc0a31-6d82-4804-a250-23e148ac2a6d",
    deviceType: "audio-dsp",
    label: "Q-SYS Core Nano",
    shortName: "Core Nano",
    manufacturer: "QSC", modelNumber: "Core Nano",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/dsp_cores/core_nano/q_core_nano_specsheet.pdf",
    searchTerms: ["core nano", "q-sys core", "q-sys processor", "network i/o processor", "dsp", "qsc", "dwav"],
    widthMm: 220, heightMm: 43.6, depthMm: 286.6, weightKg: 1.6,
    powerDrawW: 60,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 3285,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network-only AV&C processor: 64x64 Q-LAN / AES67, software Dante 8x8 (32x32 licensed), 8 AEC,
    // 12x12 WAN, 2 VoIP softphones, USB AV bridging 8x8 audio + Q-SYS cameras, 32 network peripherals. No analog audio.
    // 1U half-rack, 220 W x 43.6 H x 286.6 D mm, 1.6 kg; rack ears / spacer for one or two in a 19 in space.
    // 40 W typical / 60 W max. Verified 2026-09-25 against the QSC spec sheet (2/24/2023) and the Core Nano / 8 Flex
    // hardware user manual TD-001615-00-B.
    ports: [
      { ...port("USB Type B (Device)", "usb", "bidirectional", "usb-b"), notes: "USB 3.0 dedicated device port: USB audio (up to 8x8, 24-bit 48 kHz) + UVC video bridging to a room PC; appears as audio, video and communications devices." },
      { ...port("USB Type C (Host / Device)", "usb", "bidirectional", "usb-c"), notes: "USB 3.1, host port or device port (device only when USB Type B is not in use)." },
      { ...port("USB Type A Host 1", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host: standard USB headset or speakerphone (one device at a time) and Q-SYS USB peripherals." },
      { ...port("USB Type A Host 2", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host." },
      { ...port("USB Type A Host 3", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host." },
      { ...port("USB Type A Host 4", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host." },
      { ...port("LAN A", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Primary, 1000 Mbps: Q-LAN, AES67, software Dante (8x8 included, 32x32 licensed), VoIP, WAN streaming, control." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Backup / second network, 1000 Mbps: assignable to Q-LAN redundancy, VoIP, control or streaming." },
      { ...port("RS-232 COM 1", "serial", "bidirectional", "phoenix"), notes: "3-position 3.5 mm Euroblock." },
      { ...port("RS-232 COM 2", "serial", "bidirectional", "phoenix"), notes: "3-position 3.5 mm Euroblock." },
      { ...port("AC Mains", "power", "input", "iec"), notes: "IEC 60320 C14, internal universal supply 100-240 V 50/60 Hz. 40 W typical, 60 W maximum, 110 BTU/hr typical." },
    ],
  },
  {
    id: "595410f1-23ac-4643-904e-35d904974f62",
    deviceType: "audio-dsp",
    label: "Q-SYS Core 8 Flex",
    shortName: "Core 8 Flex",
    manufacturer: "QSC", modelNumber: "Core 8 Flex",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/dsp_cores/q_dn_core_nano_8flex_usermanual.pdf",
    searchTerms: ["core 8 flex", "q-sys core", "q-sys processor", "flex channels", "dsp", "qsc", "dwav"],
    widthMm: 220, heightMm: 43.6, depthMm: 286.6, weightKg: 1.8,
    powerDrawW: 60,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 4180,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS AV&C processor with 8 FLEX Channels (each a mic/line input with +48 V phantom or a line output, set in
    // the design) and 8x8 GPIO, plus the Core Nano's network I/O, USB AV bridging, VoIP and control engine.
    // 1U half-rack, 220 W x 43.6 H x 286.6 D mm, 1.8 kg. 40 W typical / 60 W max. Verified 2026-09-25 against
    // the Core Nano / 8 Flex hardware user manual TD-001615-00-B.
    ports: [
      { ...port("FLEX 1", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 2", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 3", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 4", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 5", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 6", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 7", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("FLEX 8", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX Channel: 3-pin Euroblock, set per channel in the design (or at run time) as a mic/line input or a line output; +48 V phantom on inputs (IEC 61938 P48, 10 mA)." },
      { ...port("GPIO Inputs 1-8", "gpio", "input", "phoenix"), channelCount: 8, notes: "Upper pins 1-8 of the GPIO block: 0-24 V analog input or contact closure. +12 VDC (0.1 A) and ground pins on the same block." },
      { ...port("GPIO Outputs 1-8", "gpio", "output", "phoenix"), channelCount: 8, notes: "Lower pins 1-8 of the GPIO block: open collector, 24 V 0.2 A max, pull-up to +3.3 V." },
      { ...port("USB Type B (Device)", "usb", "bidirectional", "usb-b"), notes: "USB 3.0 dedicated device port: USB audio (up to 8x8, 24-bit 48 kHz) + UVC video bridging to a room PC; appears as audio, video and communications devices." },
      { ...port("USB Type C (Host / Device)", "usb", "bidirectional", "usb-c"), notes: "USB 3.1, host port or device port (device only when USB Type B is not in use)." },
      { ...port("USB Type A Host 1", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host: standard USB headset or speakerphone (one device at a time) and Q-SYS USB peripherals." },
      { ...port("USB Type A Host 2", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host." },
      { ...port("USB Type A Host 3", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host." },
      { ...port("USB Type A Host 4", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 host." },
      { ...port("LAN A", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Primary, 1000 Mbps: Q-LAN, AES67, software Dante (8x8 included, 32x32 licensed), VoIP, WAN streaming, control." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Backup / second network, 1000 Mbps: assignable to Q-LAN redundancy, VoIP, control or streaming." },
      { ...port("RS-232 COM 1", "serial", "bidirectional", "phoenix"), notes: "3-position 3.5 mm Euroblock." },
      { ...port("RS-232 COM 2", "serial", "bidirectional", "phoenix"), notes: "3-position 3.5 mm Euroblock." },
      { ...port("AC Mains", "power", "input", "iec"), notes: "IEC 60320 C14, internal universal supply 100-240 V 50/60 Hz. 40 W typical, 60 W maximum, 110 BTU/hr typical." },
    ],
  },
  {
    id: "a59f65c4-8137-4b64-8b8e-e64deccbe57f",
    deviceType: "audio-dsp",
    label: "Q-SYS Core 24f",
    shortName: "Core 24f",
    manufacturer: "QSC", modelNumber: "Core 24f",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/dsp_cores/core_24f/q_dn_core24f_specsheet.pdf",
    searchTerms: ["core 24f", "q-sys core", "q-sys processor", "flex channels", "dsp", "qsc", "dwav"],
    widthMm: 482.6, heightMm: 43.6, depthMm: 310.9, weightKg: 5.44,
    powerDrawW: 150,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 6415,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network + analog AV&C processor, 1U: 160x160 network channels, 8 mic/line in (+48 V), 8 line out,
    // 8 FLEX channels, 24 AEC, 8 VoIP softphones, software Dante 8x8 (64x64 licensed), 96 network peripherals.
    // 8x8 GPIO, 2 RS-232, USB-C (AV bridging / HID / DP Alt) + 2 USB-A, four 2.5 Gb LAN ports. 482.6 W x 310.9 D x
    // 43.6 H mm, 5.44 kg; 60 W typical / 150 W max. Needs 6 in open behind it. Verified 2026-09-25 against the Core 24f
    // spec sheet and hardware user manual WA-001710-01-A.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 5", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 6", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 7", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("MIC/LINE IN 8", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (orange), balanced or unbalanced, +48 V phantom (IEC 61938 P48, 10 mA), -36 to +24 dBu." },
      { ...port("FLEX 1", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 2", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 3", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 4", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 5", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 6", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 7", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("FLEX 8", "analog-audio", "bidirectional", "phoenix"), notes: "3-pin Euroblock (blue), set per channel as a mic/line input (+48 V available) or a line output." },
      { ...port("LINE OUT 1", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 2", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 3", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 4", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 5", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 6", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 7", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("LINE OUT 8", "analog-audio", "output", "phoenix"), notes: "3-pin Euroblock (green), balanced or unbalanced, -36 to +24 dBu, 100 Ohm." },
      { ...port("GPIO Inputs 1-8", "gpio", "input", "phoenix"), channelCount: 8, notes: "10-terminal Euroblock: pins 2-9 0-24 VDC analog, potentiometer, TTL or contact closure (GPI 1 can be word clock in); pin 1 12 VDC 0.2 A; pin 10 ground." },
      { ...port("GPIO Outputs 1-8", "gpio", "output", "phoenix"), channelCount: 8, notes: "10-terminal Euroblock: pins 2-9 open collector (24 V, 0.2 A max) with 3.3 V pull-ups or TTL; pin 1 12 VDC 0.2 A; pin 10 ground." },
      { ...port("RS-232 COM A", "serial", "bidirectional", "phoenix"), notes: "3-terminal Euroblock." },
      { ...port("RS-232 COM B", "serial", "bidirectional", "phoenix"), notes: "3-terminal Euroblock." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.1 host, device or DisplayPort Alt Mode; AV bridging and HID routing (16x16 audio), up to 3 USB audio devices; sources 2.0 A." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 3.1 host, 900 mA." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 3.1 host, 900 mA." },
      { ...port("LAN A", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Up to 2.5 Gbps. Q-LAN, AES67, software Dante (8x8 included, 64x64 licensed), VoIP, streaming, control." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Up to 2.5 Gbps. Assignable: Q-LAN redundancy, VoIP, control, streaming." },
      { ...port("LAN C", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Up to 2.5 Gbps. Assignable." },
      { ...port("LAN D", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Up to 2.5 Gbps. Assignable." },
      { ...port("AC Mains", "power", "input", "iec"), notes: "Universal 100-240 VAC 50/60 Hz, 150 W (rear label). 60 W typical, 150 W max, 136 BTU/hr." },
    ],
  },
  {
    id: "4b057d00-c5aa-44da-be5a-b385722b3ae1",
    deviceType: "audio-dsp",
    label: "Q-SYS Server Core X10",
    shortName: "Server Core X10",
    manufacturer: "QSC", modelNumber: "Server Core X10",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/dsp_cores/server_core_x10/q_dn_server_core_x10_specsheet.pdf",
    searchTerms: ["server core x10", "core x10", "q-sys server core", "q-sys processor", "dsp", "qsc", "dwav"],
    widthMm: 438, heightMm: 44, depthMm: 460, weightKg: 8.5,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 9940,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network-only server processor, 1U: 256x256 network audio, software Dante 8x8 (128x128 licensed),
    // 64x64 WAN/media, 32 VoIP softphones, 64 AEC, 256 GB media drive. Four 2.5 Gb LAN (2 Q-SYS Multimedia,
    // 2 Q-SYS Aux), one DB-9 RS-232, one 500 W universal PSU module. 438 W x 460 D x 44 H mm body (rail kit and
    // rack-ear handles included), 8.5 kg. Verified 2026-09-25 against the Server Core X10 spec sheet (14 May 2025).
    ports: [
      { ...port("LAN 1 (Multimedia)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Q-SYS Multimedia port, 2.5 Gbps: Q-LAN, AES67, Dante, media." },
      { ...port("LAN 2 (Multimedia)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Q-SYS Multimedia port, 2.5 Gbps." },
      { ...port("LAN 3 (Aux)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Q-SYS Aux port, 2.5 Gbps: control, VoIP, management." },
      { ...port("LAN 4 (Aux)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "2.5G", notes: "Q-SYS Aux port, 2.5 Gbps." },
      { ...port("RS-232", "serial", "bidirectional", "db9"), notes: "DB-9, 16550-compliant, rear panel." },
      { ...port("AC Mains", "power", "input", "other"), notes: "One universal-input 500 W PSU module, 100-240 VAC 50/60 Hz, 2.0 A; region-specific cord included. Inlet type not stated." },
    ],
  },
  {
    id: "96eeece2-d9a8-41ad-9b14-88c976a297d1",
    deviceType: "audio-dsp",
    label: "Q-SYS Server Core X20r",
    shortName: "Server Core X20r",
    manufacturer: "QSC", modelNumber: "Server Core X20r",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/dsp_cores/server_core_x20r/q_dn_server_core_x20r_specsheet.pdf",
    searchTerms: ["server core x20r", "core x20r", "q-sys server core", "q-sys processor", "dsp", "qsc", "redundant", "dwav"],
    widthMm: 482, heightMm: 42.8, depthMm: 599, weightKg: 13.23,
    voltage: "AC 100-240 V, dual PSU",
    unitCost: 16070,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network-only server processor on a Dell R360XE, 1U, dual 600 W PSUs: 384x384 network audio, software
    // Dante 8x8 (256x256 licensed), 96x96 WAN/media, 64 VoIP, 128 AEC, 480 GB media drive. Four 1 Gb LAN (2 Q-SYS
    // Multimedia, 2 Q-SYS Aux), dedicated iDRAC v9 Ethernet, one DB-9 RS-232, iDRAC Direct micro-USB on the front.
    // 482 W x 599 D x 42.8 H mm including rack ears and handles, 13.23 kg - needs a deep rack. Verified 2026-09-25
    // against the Server Core X20r spec sheet (14 May 2025).
    ports: [
      { ...port("LAN A", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-SYS Multimedia port, 1000 Mbps: Q-LAN, AES67, Dante, media." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-SYS Multimedia port, 1000 Mbps." },
      { ...port("AUX A", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-SYS Aux port, 1000 Mbps: control, VoIP, management." },
      { ...port("AUX B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-SYS Aux port, 1000 Mbps." },
      { ...port("iDRAC", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Dedicated iDRAC v9 out-of-band management Ethernet (rear)." },
      { ...port("iDRAC Direct", "usb", "bidirectional", "usb-micro"), notes: "Front panel Micro-AB USB for iDRAC Direct." },
      { ...port("RS-232", "serial", "bidirectional", "db9"), notes: "DB-9, 16550-compliant, rear panel." },
      { ...port("AC Mains 1", "power", "input", "other"), notes: "PSU 1 of 2, universal 600 W module, 100-240 VAC 50/60 Hz. Inlet type not stated; two cords included." },
      { ...port("AC Mains 2", "power", "input", "other"), notes: "PSU 2 of 2 (redundant), universal 600 W module." },
    ],
  },
  {
    id: "8784717f-4dff-4a86-a79c-efc65ac00e72",
    deviceType: "amplifier",
    label: "QSC CX-Q 4K8",
    shortName: "CX-Q 4K8",
    manufacturer: "QSC", modelNumber: "CX-Q 4K8",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/cx-q/8_channel/q_rep_specs_cxq_8ch.pdf",
    searchTerms: ["cx-q 4k8", "cx-q", "q-sys amplifier", "network amplifier", "flexamp", "q-lan", "dwav"],
    widthMm: 482, heightMm: 89, depthMm: 406, weightKg: 11.3,
    voltage: "AC mains, IEC C-14 inlet",
    unitCost: 6355,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8-channel Q-SYS network amplifier: 300 W continuous per channel at 8 Ohm / 70 V / 100 V, all channels driven,
    // 1000 W max (20 ms burst, one channel); 4,000 W supply shared by FlexAmp. 2RU.
    // FAST combines channels: BTL pairs 600 W at 8 Ohm / 140-200 V, parallel pairs 600 W at 70 / 100 V, bridge/parallel
    // quads 1200 W, parallel quads 1200 W down to 1 Ohm. Low-Z, 70 V and 100 V direct drive - no output transformers.
    // 8 channels of mic/line input with +12 V phantom act as Q-SYS on-ramps. Universal supply 100-240 VAC with active PFC.
    // 89 x 482 x 406 mm (H x W x D), 25 lb / 11.3 kg net. Verified 2026-09-25 against the CX-Q Series 8-channel
    // specifications sheet (4K8 column).
    // POWER CONSUMPTION LEFT BLANK: QSC publish current draw and heat loss as per-load tables, not one figure.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 5", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 6", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 7", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("MIC/LINE IN 8", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (green), mic/line with +12 V phantom power; acts as a Q-SYS on-ramp." },
      { ...port("Q-LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", addressable: true, notes: "Q-LAN network - audio transport, control and monitoring as a native Q-SYS component. QSC's spec sheet says 'Q-LAN Network connectivity' without stating a port count; one port recorded." },
      { ...port("OUTPUT 1", "speaker-level", "output", "phoenix"), notes: "Channel 1: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 2", "speaker-level", "output", "phoenix"), notes: "Channel 2: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 3", "speaker-level", "output", "phoenix"), notes: "Channel 3: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 4", "speaker-level", "output", "phoenix"), notes: "Channel 4: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 5", "speaker-level", "output", "phoenix"), notes: "Channel 5: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 6", "speaker-level", "output", "phoenix"), notes: "Channel 6: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 7", "speaker-level", "output", "phoenix"), notes: "Channel 7: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("OUTPUT 8", "speaker-level", "output", "phoenix"), notes: "Channel 8: +/- pair on one of the two 8-pin touch-proof Euroblocks (green), 4 channels each. Low-Z, 70 V or 100 V direct drive." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 8, notes: "Eight configurable bi-directional GPIO connections." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC C-14 inlet with AC power disconnect; locking IEC cord supplied." },
    ],
  },
  {
    id: "799eb38d-4ae3-4b7c-9811-8108cdb9da27",
    deviceType: "amplifier",
    label: "QSC MPA-Q 4x250",
    shortName: "MPA-Q 4x250",
    manufacturer: "QSC", modelNumber: "MPA-Q 4x250",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/mpa-q/q_amp_mpa-q_series_spec_sheet.pdf",
    searchTerms: ["mpa-q 4x250", "mpa-q", "q-sys amplifier", "network amplifier", "q-lan", "70v amplifier", "dwav"],
    widthMm: 483, heightMm: 89, depthMm: 381, weightKg: 9,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 2325,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Q-SYS network amplifier, 2RU: 150 W continuous (all channels) / 250 W max per channel at
    // 8, 4 or 2 Ohm and 70 / 100 V; bridged pairs double it (2 Ohm bridged not supported).
    // 4 line-level analog inputs (not mic). Q-SYS Mode or Analog Mode by a rear switch read at boot; standby
    // fails over to the analog inputs when the network drops. DSP: IIR/FIR (1024 taps), 2020 ms delay, limiters.
    // 4 GPI + 2 NO/NC relays on a 12-pin Euroblock; LAN A optionally PoE 802.3af.
    // 381 D x 483 W x 89 H mm, 9.0 kg. Verified 2026-09-25 against the MPA-Q Series spec sheet (April 29, 2026),
    // the hardware user manual and help.qsys.com (rear panel).
    // POWER CONSUMPTION LEFT BLANK: QSC publish only the AC current range, not a wattage.
    ports: [
      { ...port("LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LAN A (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN primary, 1 Gbps. Optionally accepts PoE 802.3af Type 1 so the amp's network side restores audio within seconds after a power interruption." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN secondary / redundant, 1 Gbps." },
      { ...port("GPI 1-4", "gpio", "input", "phoenix"), channelCount: 4, notes: "4 GPI inputs, 0-3.3 V DC closure, on the 12-pin (2-row) 3.5 mm Euroblock shared with the relays. GPIO (MPA-Q) component." },
      { ...port("Relays 1-2", "contact-closure", "output", "phoenix"), channelCount: 2, notes: "2 relay outputs, NO / C / NC each, on the same 12-pin Euroblock." },
      { ...port("OUTPUT A", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT B", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT C", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT D", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC inlet, 100-240 V 50/60 Hz, 2.8-1.8 A. No wattage published." },
    ],
  },
  {
    id: "4fbe948b-c129-4d98-b692-d4e69825eebe",
    deviceType: "amplifier",
    label: "QSC MPA-Q 4x500",
    shortName: "MPA-Q 4x500",
    manufacturer: "QSC", modelNumber: "MPA-Q 4x500",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/mpa-q/q_amp_mpa-q_series_spec_sheet.pdf",
    searchTerms: ["mpa-q 4x500", "mpa-q", "q-sys amplifier", "network amplifier", "q-lan", "70v amplifier", "dwav"],
    widthMm: 483, heightMm: 89, depthMm: 381, weightKg: 9.4,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 2975,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Q-SYS network amplifier, 2RU: 300 W continuous (all channels) / 500 W max per channel at
    // 8, 4 or 2 Ohm and 70 / 100 V; bridged pairs double it (2 Ohm bridged not supported).
    // 4 line-level analog inputs (not mic). Q-SYS Mode or Analog Mode by a rear switch read at boot; standby
    // fails over to the analog inputs when the network drops. DSP: IIR/FIR (1024 taps), 2020 ms delay, limiters.
    // 4 GPI + 2 NO/NC relays on a 12-pin Euroblock; LAN A optionally PoE 802.3af.
    // 381 D x 483 W x 89 H mm, 9.4 kg. Verified 2026-09-25 against the MPA-Q Series spec sheet (April 29, 2026),
    // the hardware user manual and help.qsys.com (rear panel).
    // POWER CONSUMPTION LEFT BLANK: QSC publish only the AC current range, not a wattage.
    ports: [
      { ...port("LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LAN A (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN primary, 1 Gbps. Optionally accepts PoE 802.3af Type 1 so the amp's network side restores audio within seconds after a power interruption." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN secondary / redundant, 1 Gbps." },
      { ...port("GPI 1-4", "gpio", "input", "phoenix"), channelCount: 4, notes: "4 GPI inputs, 0-3.3 V DC closure, on the 12-pin (2-row) 3.5 mm Euroblock shared with the relays. GPIO (MPA-Q) component." },
      { ...port("Relays 1-2", "contact-closure", "output", "phoenix"), channelCount: 2, notes: "2 relay outputs, NO / C / NC each, on the same 12-pin Euroblock." },
      { ...port("OUTPUT A", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 300 W continuous / 500 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT B", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 300 W continuous / 500 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT C", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 300 W continuous / 500 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT D", "speaker-level", "output", "phoenix"), notes: "On one of 2 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 300 W continuous / 500 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC inlet, 100-240 V 50/60 Hz, 4.6-2.5 A. No wattage published." },
    ],
  },
  {
    id: "395efd09-bc6a-46f6-8c0f-a5a81d94da61",
    deviceType: "amplifier",
    label: "QSC MPA-Q 8x125",
    shortName: "MPA-Q 8x125",
    manufacturer: "QSC", modelNumber: "MPA-Q 8x125",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/mpa-q/q_amp_mpa-q_series_spec_sheet.pdf",
    searchTerms: ["mpa-q 8x125", "mpa-q", "q-sys amplifier", "network amplifier", "q-lan", "70v amplifier", "dwav"],
    widthMm: 483, heightMm: 89, depthMm: 381, weightKg: 10.2,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 3550,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8-channel Q-SYS network amplifier, 2RU: 75 W continuous (all channels) / 125 W max per channel at
    // 8, 4 or 2 Ohm and 70 / 100 V; bridged pairs double it (2 Ohm bridged not supported).
    // 8 line-level analog inputs (not mic). Q-SYS Mode or Analog Mode by a rear switch read at boot; standby
    // fails over to the analog inputs when the network drops. DSP: IIR/FIR (1024 taps), 2020 ms delay, limiters.
    // 4 GPI + 2 NO/NC relays on a 12-pin Euroblock; LAN A optionally PoE 802.3af.
    // 381 D x 483 W x 89 H mm, 10.2 kg. Verified 2026-09-25 against the MPA-Q Series spec sheet (April 29, 2026),
    // the hardware user manual and help.qsys.com (rear panel).
    // POWER CONSUMPTION LEFT BLANK: QSC publish only the AC current range, not a wattage.
    ports: [
      { ...port("LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 5", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 6", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 7", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 8", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LAN A (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN primary, 1 Gbps. Optionally accepts PoE 802.3af Type 1 so the amp's network side restores audio within seconds after a power interruption." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN secondary / redundant, 1 Gbps." },
      { ...port("GPI 1-4", "gpio", "input", "phoenix"), channelCount: 4, notes: "4 GPI inputs, 0-3.3 V DC closure, on the 12-pin (2-row) 3.5 mm Euroblock shared with the relays. GPIO (MPA-Q) component." },
      { ...port("Relays 1-2", "contact-closure", "output", "phoenix"), channelCount: 2, notes: "2 relay outputs, NO / C / NC each, on the same 12-pin Euroblock." },
      { ...port("OUTPUT A", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT B", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT C", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT D", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT E", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT F", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT G", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT H", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 75 W continuous / 125 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC inlet, 100-240 V 50/60 Hz, 3.2-2.0 A. No wattage published." },
    ],
  },
  {
    id: "520930c6-504d-4f01-83ff-9eca4c2de771",
    deviceType: "amplifier",
    label: "QSC MPA-Q 8x250",
    shortName: "MPA-Q 8x250",
    manufacturer: "QSC", modelNumber: "MPA-Q 8x250",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/mpa-q/q_amp_mpa-q_series_spec_sheet.pdf",
    searchTerms: ["mpa-q 8x250", "mpa-q", "q-sys amplifier", "network amplifier", "q-lan", "70v amplifier", "dwav"],
    widthMm: 483, heightMm: 89, depthMm: 381, weightKg: 10.4,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 4475,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8-channel Q-SYS network amplifier, 2RU: 150 W continuous (all channels) / 250 W max per channel at
    // 8, 4 or 2 Ohm and 70 / 100 V; bridged pairs double it (2 Ohm bridged not supported).
    // 8 line-level analog inputs (not mic). Q-SYS Mode or Analog Mode by a rear switch read at boot; standby
    // fails over to the analog inputs when the network drops. DSP: IIR/FIR (1024 taps), 2020 ms delay, limiters.
    // 4 GPI + 2 NO/NC relays on a 12-pin Euroblock; LAN A optionally PoE 802.3af.
    // 381 D x 483 W x 89 H mm, 10.4 kg. Verified 2026-09-25 against the MPA-Q Series spec sheet (April 29, 2026),
    // the hardware user manual and help.qsys.com (rear panel).
    // POWER CONSUMPTION LEFT BLANK: QSC publish only the AC current range, not a wattage.
    ports: [
      { ...port("LINE IN 1", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 2", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 3", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 4", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 5", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 6", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 7", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LINE IN 8", "analog-audio", "input", "phoenix"), notes: "3-pin Euroblock (3.5 mm), balanced or unbalanced, LINE LEVEL ONLY (not mic). >11k balanced. Q-SYS Mode: on-ramp over Q-LAN; Analog Mode: drives the matching output directly." },
      { ...port("LAN A (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN primary, 1 Gbps. Optionally accepts PoE 802.3af Type 1 so the amp's network side restores audio within seconds after a power interruption." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Q-LAN secondary / redundant, 1 Gbps." },
      { ...port("GPI 1-4", "gpio", "input", "phoenix"), channelCount: 4, notes: "4 GPI inputs, 0-3.3 V DC closure, on the 12-pin (2-row) 3.5 mm Euroblock shared with the relays. GPIO (MPA-Q) component." },
      { ...port("Relays 1-2", "contact-closure", "output", "phoenix"), channelCount: 2, notes: "2 relay outputs, NO / C / NC each, on the same 12-pin Euroblock." },
      { ...port("OUTPUT A", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT B", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT C", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT D", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT E", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT F", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT G", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("OUTPUT H", "speaker-level", "output", "phoenix"), notes: "On one of 4 4-pin Euroblocks (7.62 mm), two channels per block, 10 AWG max. 150 W continuous / 250 W max at 8, 4 or 2 Ohm, 70 V or 100 V; bridge with its pair for 2x." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "IEC inlet, 100-240 V 50/60 Hz, 5.2-2.8 A. No wattage published." },
    ],
  },
  {
    id: "c73bcce0-984a-4081-a755-9daafa244632",
    deviceType: "amplifier",
    label: "QSC SPA-Qf 60x2",
    shortName: "SPA-Qf 60x2",
    manufacturer: "QSC", modelNumber: "SPA-Qf 60x2",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/spa-q/q_rep_spa-qf_specsheet.pdf",
    searchTerms: ["spa-qf 60x2", "spa-q", "spa-qf", "q-sys amplifier", "network amplifier", "half rack amplifier", "dwav"],
    widthMm: 221, heightMm: 44, depthMm: 286, weightKg: 1.542,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 1645,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 2-channel Q-SYS network amplifier, half-rack 1U, convection cooled: 60 W per channel at 4, 8 or 16 Ohm;
    // bridged pairs 120 W at 8/16 Ohm or 70 / 100 V (70 / 100 V only bridged), 100 W at 4 Ohm.
    // 2 FLEX channels (mic/line in with 48 V, or line out), 4 bi-directional GPIO, one 1 Gb Q-LAN port.
    // 44 H x 221 W x 286 D mm; rack / wall kit included. Verified 2026-09-25 against the SPA-Q Series spec sheet
    // (2023) and the SPA-Qf hardware user manual TD-001669-01-A.
    ports: [
      { ...port("FLEX 1", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX channel, 3.5 mm Euroblock (blue): mic/line input with 48 V phantom (-30 to +20 dBu, EIN < -123 dBu) or line output (to +21 dBu), set in Q-SYS Designer." },
      { ...port("FLEX 2", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX channel, 3.5 mm Euroblock (blue): mic/line input with 48 V phantom (-30 to +20 dBu, EIN < -123 dBu) or line output (to +21 dBu), set in Q-SYS Designer." },
      { ...port("GPIO 1-4", "gpio", "bidirectional", "phoenix"), channelCount: 4, notes: "6-position 3.5 mm Euroblock (black): 4 bi-directional pins, one 3.3 V 100 mA power pin, one ground." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45, 1 Gigabit Q-LAN. The only network port." },
      { ...port("OUTPUT A", "speaker-level", "output", "phoenix"), notes: "On the 4-position 5 mm Euroblock (green, screw locks) shared with B. 60 W at 4/8/16 Ohm; bridged with B: 120 W at 8/16 Ohm, 70 V or 100 V (100 W at 4 Ohm)." },
      { ...port("OUTPUT B", "speaker-level", "output", "phoenix"), notes: "On the 4-position 5 mm Euroblock (green, screw locks) shared with A. 60 W at 4/8/16 Ohm; bridged with A: 120 W at 8/16 Ohm, 70 V or 100 V (100 W at 4 Ohm)." },
      { ...port("AC POWER", "power", "input", "other"), notes: "100-240 VAC +/-10 %, 50-60 Hz with PFC; power cord included. Inlet type not stated in QSC's sheet or manual." },
    ],
  },
  {
    id: "79fb97f5-8c4c-49c5-9cbf-30a944b5fa65",
    deviceType: "amplifier",
    label: "QSC SPA-Qf 60x4",
    shortName: "SPA-Qf 60x4",
    manufacturer: "QSC", modelNumber: "SPA-Qf 60x4",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/amp/spa-q/q_rep_spa-qf_specsheet.pdf",
    searchTerms: ["spa-qf 60x4", "spa-q", "spa-qf", "q-sys amplifier", "network amplifier", "half rack amplifier", "dwav"],
    widthMm: 221, heightMm: 44, depthMm: 286, weightKg: 1.542,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 1940,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Q-SYS network amplifier, half-rack 1U, convection cooled: 60 W per channel at 4, 8 or 16 Ohm;
    // bridged pairs 120 W at 8/16 Ohm or 70 / 100 V (70 / 100 V only bridged), 100 W at 4 Ohm.
    // 2 FLEX channels (mic/line in with 48 V, or line out), 4 bi-directional GPIO, one 1 Gb Q-LAN port.
    // 44 H x 221 W x 286 D mm; rack / wall kit included. Verified 2026-09-25 against the SPA-Q Series spec sheet
    // (2023) and the SPA-Qf hardware user manual TD-001669-01-A.
    ports: [
      { ...port("FLEX 1", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX channel, 3.5 mm Euroblock (blue): mic/line input with 48 V phantom (-30 to +20 dBu, EIN < -123 dBu) or line output (to +21 dBu), set in Q-SYS Designer." },
      { ...port("FLEX 2", "analog-audio", "bidirectional", "phoenix"), notes: "FLEX channel, 3.5 mm Euroblock (blue): mic/line input with 48 V phantom (-30 to +20 dBu, EIN < -123 dBu) or line output (to +21 dBu), set in Q-SYS Designer." },
      { ...port("GPIO 1-4", "gpio", "bidirectional", "phoenix"), channelCount: 4, notes: "6-position 3.5 mm Euroblock (black): 4 bi-directional pins, one 3.3 V 100 mA power pin, one ground." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45, 1 Gigabit Q-LAN. The only network port." },
      { ...port("OUTPUT A", "speaker-level", "output", "phoenix"), notes: "On the 4-position 5 mm Euroblock (green, screw locks) shared with B. 60 W at 4/8/16 Ohm; bridged with B: 120 W at 8/16 Ohm, 70 V or 100 V (100 W at 4 Ohm)." },
      { ...port("OUTPUT B", "speaker-level", "output", "phoenix"), notes: "On the 4-position 5 mm Euroblock (green, screw locks) shared with A. 60 W at 4/8/16 Ohm; bridged with A: 120 W at 8/16 Ohm, 70 V or 100 V (100 W at 4 Ohm)." },
      { ...port("OUTPUT C", "speaker-level", "output", "phoenix"), notes: "On the 4-position 5 mm Euroblock (green, screw locks) shared with D. 60 W at 4/8/16 Ohm; bridged with D: 120 W at 8/16 Ohm, 70 V or 100 V (100 W at 4 Ohm)." },
      { ...port("OUTPUT D", "speaker-level", "output", "phoenix"), notes: "On the 4-position 5 mm Euroblock (green, screw locks) shared with C. 60 W at 4/8/16 Ohm; bridged with C: 120 W at 8/16 Ohm, 70 V or 100 V (100 W at 4 Ohm)." },
      { ...port("AC POWER", "power", "input", "other"), notes: "100-240 VAC +/-10 %, 50-60 Hz with PFC; power cord included. Inlet type not stated in QSC's sheet or manual." },
    ],
  },
  {
    id: "089cdb31-d159-4b9a-9ab7-4c2679a2a4ab",
    deviceType: "amplifier",
    label: "QSC ISA500Ti",
    shortName: "ISA500Ti",
    manufacturer: "QSC", modelNumber: "ISA500Ti",
    referenceUrl: "https://www.qscaudio.com/resource-files/productresources/amp/q_amp_isa_specs.pdf",
    searchTerms: ["isa500ti", "isa 500ti", "isa series", "70v amplifier", "transformer amplifier", "qsc amplifier", "dwav"],
    widthMm: 483, heightMm: 133, depthMm: 400, weightKg: 22.3,
    voltage: "AC 100/120/230 V, 50-60 Hz",
    unitCost: 739,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 2-channel installed amplifier with internal output transformers (Ti), Class AB, 3RU. Per channel, both driven:
    // direct 260 W / 8 Ohm, 425 W / 4 Ohm, 700 W / 2 Ohm; isolated XF outputs 500 W at 70 or 100 V, 300 W at 25 V.
    // Bridge mono 900 W / 8, 1400 W / 4 Ohm, 1000 W at 140 / 200 V. Inputs XLR and Euroblock in parallel per channel,
    // 20k balanced; rear gain knobs, 10-position DIP switch; DataPort V2 (HD-15). 133 H x 483 W x 400 D mm (behind
    // the front rails), 22.3 kg. Discontinued. Verified 2026-09-25 against the QSC ISA Series spec sheet (02/22/06).
    ports: [
      { ...port("INPUT 1", "analog-audio", "input", "xlr-3"), notes: "Active balanced, 20k, pin 2+. XLR and 3-pin Euroblock in parallel: one input, wire one." },
      { ...port("INPUT 2", "analog-audio", "input", "xlr-3"), notes: "Active balanced, 20k, pin 2+. XLR and 3-pin Euroblock in parallel: one input, wire one." },
      { ...port("DataPort V2", "custom", "bidirectional", "db15"), notes: "HD-15 DataPort V2 for DPV2-compatible QSC signal processing accessories." },
      { ...port("OUTPUT 1", "speaker-level", "output", "terminal-block"), notes: "Covered barrier strip: direct (260 W / 8 Ohm) and isolated 25 / 70 / 100 V transformer terminals; the terminals used set the mode." },
      { ...port("OUTPUT 2", "speaker-level", "output", "terminal-block"), notes: "As OUTPUT 1. Bridge mono across both: 900 W / 8 Ohm or 1000 W at 140 / 200 V." },
      { ...port("AC MAINS", "power", "input", "iec"), notes: "100, 120 or 230 VAC, 50-60 Hz (regional). IEC inlet (ISA Series User Manual)." },
    ],
  },
  {
    id: "77426a01-5945-43ff-afd7-8a3c4df75d36",
    deviceType: "ptz-camera",
    label: "Q-SYS NC-12x80",
    shortName: "NC-12x80",
    manufacturer: "QSC", modelNumber: "NC-12x80",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/nc_series/q_dn_qsys_ncseries_specsheet.pdf",
    searchTerms: ["nc-12x80", "nc series", "q-sys camera", "ptz camera", "network camera", "visionsuite", "dwav"],
    widthMm: 142, heightMm: 201, depthMm: 170, weightKg: 1.6,
    powerDrawW: 13,
    voltage: "PoE IEEE 802.3af Type 1 Class 3, or 12 VDC 2 A local",
    unitCost: 4950,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network PTZ camera: 12x optical zoom, 80 deg HFOV wide, 1/2.8 in CMOS, f=3.47-41.65 mm, F1.84-F3.72.
    // Pan +/-170 deg, tilt -30 to +90 deg, flip for ceiling mounting (PTZ-CMB1 ceiling mount, optional; PTZ-WMB1 wall
    // bracket included). Video to Q-SYS bridging endpoints over the network (no USB extenders); HDMI 1.4b 4K30 or 3G-SDI
    // 1080p60 local out. PoE Type 1 Class 3, 12.95 W max, or 12 VDC local.
    // 142 W x 201 H x 170 D mm, 1.6 kg. Verified 2026-09-25 against the NC Series spec sheet (Nov 4, 2025), the NC Series
    // user manual TD-001654-01-C (rear panel, dimension drawing) and QSC's A&E specification (dimension orientation).
    ports: [
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 1.4b, up to 2160p30 (RGB 4:4:4 8-bit). HDMI or 3G-SDI, not both at once. Not needed for Q-SYS bridging, which is over the network." },
      { ...port("3G-SDI Out", "sdi", "output", "bnc"), notes: "3G-SDI up to 1080p60. HDMI or SDI, not both at once." },
      { ...port("LAN / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "Gigabit Q-LAN: video (H.264 / MJPEG / YUY2 to the bridging endpoint), control, PoE Type 1 Class 3 (12.95 W max). Cat5e or better." },
      { ...port("DC 12 V", "power", "input", "barrel"), notes: "Optional local power: 12 VDC 2 A, EIAJ-04, centre positive, class 2 / LPS supply NOT included. PoE alone is enough." },
    ],
  },
  {
    id: "6a4aec71-7bfe-4798-8017-de2e0f14f5da",
    deviceType: "ptz-camera",
    label: "Q-SYS NC-20x60",
    shortName: "NC-20x60",
    manufacturer: "QSC", modelNumber: "NC-20x60",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/nc_series/q_dn_qsys_ncseries_specsheet.pdf",
    searchTerms: ["nc-20x60", "nc series", "q-sys camera", "ptz camera", "network camera", "visionsuite", "dwav"],
    widthMm: 142, heightMm: 201, depthMm: 170, weightKg: 1.6,
    powerDrawW: 13,
    voltage: "PoE IEEE 802.3af Type 1 Class 3, or 12 VDC 2 A local",
    unitCost: 5930,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network PTZ camera: 20x optical zoom, 60 deg HFOV wide, 1/1.8 in CMOS, f=6.25-125 mm, F1.58-F3.95.
    // Pan +/-170 deg, tilt -30 to +90 deg, flip for ceiling mounting (PTZ-CMB1 ceiling mount, optional; PTZ-WMB1 wall
    // bracket included). Video to Q-SYS bridging endpoints over the network (no USB extenders); HDMI 1.4b 4K30 or 3G-SDI
    // 1080p60 local out. PoE Type 1 Class 3, 12.95 W max, or 12 VDC local.
    // 142 W x 201 H x 170 D mm, 1.6 kg. Verified 2026-09-25 against the NC Series spec sheet (Nov 4, 2025), the NC Series
    // user manual TD-001654-01-C (rear panel, dimension drawing) and QSC's A&E specification (dimension orientation).
    ports: [
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 1.4b, up to 2160p30 (RGB 4:4:4 8-bit). HDMI or 3G-SDI, not both at once. Not needed for Q-SYS bridging, which is over the network." },
      { ...port("3G-SDI Out", "sdi", "output", "bnc"), notes: "3G-SDI up to 1080p60. HDMI or SDI, not both at once." },
      { ...port("LAN / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "Gigabit Q-LAN: video (H.264 / MJPEG / YUY2 to the bridging endpoint), control, PoE Type 1 Class 3 (12.95 W max). Cat5e or better." },
      { ...port("DC 12 V", "power", "input", "barrel"), notes: "Optional local power: 12 VDC 2 A, EIAJ-04, centre positive, class 2 / LPS supply NOT included. PoE alone is enough." },
    ],
  },
  {
    id: "9d564526-15ef-456f-bfdd-2804f5df1c31",
    deviceType: "camera",
    label: "Q-SYS NC-110",
    shortName: "NC-110",
    manufacturer: "QSC", modelNumber: "NC-110",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/nc_series/q_dn_qsys_nc-110_specsheet.pdf",
    searchTerms: ["nc-110", "nc series", "q-sys camera", "eptz", "conference camera", "network camera", "wide angle camera", "dwav"],
    widthMm: 194.3, heightMm: 34, depthMm: 41.5, weightKg: 0.4,
    powerDrawW: 6.4,
    voltage: "PoE IEEE 802.3af Type 1 Class 2",
    unitCost: 1550,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network ePTZ conference camera: fixed-focus 110 deg HFOV lens (f=1.86 mm), 1/2.8 in 4K CMOS, 8x digital
    // zoom (2x lossless), electronic pan/tilt. Video to Q-SYS bridging endpoints over the network; no HDMI or SDI out.
    // PoE Type 1 Class 2, 6.4 W max. Removable bracket for monitor or surface mounting, universal mount adapter.
    // Body 194.26 W x 34 H x 41.5 D mm (manual drawing); 194.5 x 54.7 x 95.7 mm and 0.4 kg with the bracket.
    // Verified 2026-09-25 against the NC-110 spec sheet (Feb 12, 2026) and the NC Series user manual TD-001654-01-C.
    ports: [
      { ...port("LAN / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 6.4, linkSpeed: "1G", notes: "The only port: Gigabit Q-LAN (video to the bridging endpoint, control) and PoE Type 1 Class 2, 6.4 W max. Cat5e or better." },
    ],
  },
  {
    id: "ea06d9d4-6694-436f-b678-ee8dd257e981",
    deviceType: "wall-plate",
    label: "Q-SYS QIO-WP-BT-NA",
    shortName: "QIO-WP-BT",
    manufacturer: "QSC", modelNumber: "QIO-WP-BT-NA",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/io_peripherals/wall_plate/qio-wp-bt/q_dn_io_wallplate_qio-wp-bt_specs.pdf",
    searchTerms: ["qio-wp-bt", "qio", "bluetooth wall plate", "bluetooth", "auracast", "q-sys wall plate", "dwav"],
    widthMm: 69.9, heightMm: 117.1, depthMm: 39.5, weightKg: 0.17,
    powerDrawW: 3,
    voltage: "PoE IEEE 802.3af Class 0, 3 W max",
    unitCost: 980,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network Bluetooth audio wall plate, North American 1-gang Decora: Bluetooth 5.4 - A2DP/AVRCP receive,
    // HFP two-way calls, Auracast broadcast (LE PBP), SBC / AAC / aptX / aptX HD / LC3; NFC tap-to-pair, pairing button,
    // RGB status LED. Two Q-LAN channels to/from Q-SYS. PoE Class 0, 3 W max, 10.24 BTU/h; no fan.
    // 69.9 W x 117.1 H x 39.5 D mm with the 1-gang cover plate; fits a single- or dual-gang box >= 1.50 in deep. 170 g.
    // White and black faceplates included. Verified 2026-09-25 against the QIO-WP-BT spec sheet (Sep 24, 2026).
    ports: [
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Bluetooth 5.4, >25 m line of sight. Receive A2DP stereo media; HFP two-way for call bridging; transmit Auracast (PBP, LC3). Up to 10 paired devices remembered." },
      { ...port("LAN (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 3, linkSpeed: "1G", notes: "1 Gbps Q-LAN: two audio channels each way, control; PoE 802.3af Class 0, 3 W max." },
      { ...port("Link", "ethernet", "bidirectional", "rj45"), notes: "Second RJ45 link port - not active yet: supported in a future Q-SYS Designer Software release." },
    ],
  },
  {
    id: "dbec9b64-c39a-4326-9c03-eed2caef4cc9",
    deviceType: "speaker",
    label: "Martin Audio CDD6",
    shortName: "CDD6",
    manufacturer: "Martin Audio", modelNumber: "CDD6W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD6datasheet.pdf",
    searchTerms: ["cdd6", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 210, heightMm: 325, depthMm: 210, weightKg: 5.69,
    unitCost: 550,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ultra-compact passive two-way Coaxial Differential Dispersion system, 9 litre composite enclosure.
    // LF 6.5 in (165 mm) with 1.5 in voice coil, long excursion, ferrite motor; HF 1 in (25 mm) voice coil fabric dome, neodymium motor.
    // Dispersion 110-80 deg horizontal x 80 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 2.5 kHz passive crossover.
    // 150 W AES / 600 W peak, 8 ohms nominal, 91 dB sensitivity, 113 dB continuous / 119 dB peak max SPL. 80 Hz - 20 kHz +/-3 dB (-10 dB at 70 Hz).
    // 4 x M6 inserts for wall / ceiling brackets. Accessories: CDDWB6/8B/W wall bracket, CDDCB6/8B/W ceiling bracket.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: white (RAL9016) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 13A push-lock, pluggable 4-pole Euroblock (user guide: 12 A). Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "ac8870b4-f3d9-4ab0-8b3c-8e3f2d439c5b",
    deviceType: "speaker",
    label: "Martin Audio CDD6",
    shortName: "CDD6",
    manufacturer: "Martin Audio", modelNumber: "CDD6B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD6datasheet.pdf",
    searchTerms: ["cdd6", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 210, heightMm: 325, depthMm: 210, weightKg: 5.69,
    unitCost: 550,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ultra-compact passive two-way Coaxial Differential Dispersion system, 9 litre composite enclosure.
    // LF 6.5 in (165 mm) with 1.5 in voice coil, long excursion, ferrite motor; HF 1 in (25 mm) voice coil fabric dome, neodymium motor.
    // Dispersion 110-80 deg horizontal x 80 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 2.5 kHz passive crossover.
    // 150 W AES / 600 W peak, 8 ohms nominal, 91 dB sensitivity, 113 dB continuous / 119 dB peak max SPL. 80 Hz - 20 kHz +/-3 dB (-10 dB at 70 Hz).
    // 4 x M6 inserts for wall / ceiling brackets. Accessories: CDDWB6/8B/W wall bracket, CDDCB6/8B/W ceiling bracket.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: black (RAL9005) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 13A push-lock, pluggable 4-pole Euroblock (user guide: 12 A). Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "ce33bec1-2ae7-4767-a209-d046b6952e04",
    deviceType: "speaker",
    label: "Martin Audio CDD8",
    shortName: "CDD8",
    manufacturer: "Martin Audio", modelNumber: "CDD8W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD8datasheet.pdf",
    searchTerms: ["cdd8", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 256, heightMm: 410, depthMm: 252, weightKg: 9.5,
    unitCost: 960,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ultra-compact passive two-way Coaxial Differential Dispersion system, 14 litre composite enclosure.
    // LF 8 in (200 mm) with 2 in voice coil, long excursion, ferrite motor shared with the HF; HF 1 in (25 mm) exit, 1.4 in voice coil polyimide dome compression driver.
    // Dispersion 110-80 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 2.3 kHz passive crossover.
    // 200 W AES / 800 W peak, 8 ohms nominal, 94 dB sensitivity, 117 dB continuous / 123 dB peak max SPL. 70 Hz - 20 kHz +/-3 dB (-10 dB at 55 Hz).
    // 6 x M6 inserts for wall / ceiling brackets. Accessories: CDDWB6/8B/W wall bracket, CDDCB6/8B/W ceiling bracket.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: white (RAL9016) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 13A push-lock, pluggable 4-pole Euroblock (user guide: 12 A). Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "2dd4f5d5-cfd0-48c6-ac86-c17570c9a112",
    deviceType: "speaker",
    label: "Martin Audio CDD8",
    shortName: "CDD8",
    manufacturer: "Martin Audio", modelNumber: "CDD8B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD8datasheet.pdf",
    searchTerms: ["cdd8", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 256, heightMm: 410, depthMm: 252, weightKg: 9.5,
    unitCost: 960,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ultra-compact passive two-way Coaxial Differential Dispersion system, 14 litre composite enclosure.
    // LF 8 in (200 mm) with 2 in voice coil, long excursion, ferrite motor shared with the HF; HF 1 in (25 mm) exit, 1.4 in voice coil polyimide dome compression driver.
    // Dispersion 110-80 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 2.3 kHz passive crossover.
    // 200 W AES / 800 W peak, 8 ohms nominal, 94 dB sensitivity, 117 dB continuous / 123 dB peak max SPL. 70 Hz - 20 kHz +/-3 dB (-10 dB at 55 Hz).
    // 6 x M6 inserts for wall / ceiling brackets. Accessories: CDDWB6/8B/W wall bracket, CDDCB6/8B/W ceiling bracket.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: black (RAL9005) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 13A push-lock, pluggable 4-pole Euroblock (user guide: 12 A). Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "95df4260-64d6-416c-87bb-55fd5ecb40c8",
    deviceType: "speaker",
    label: "Martin Audio CDD10",
    shortName: "CDD10",
    manufacturer: "Martin Audio", modelNumber: "CDD10W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD10datasheet.pdf",
    searchTerms: ["cdd10", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 323, heightMm: 513, depthMm: 310, weightKg: 15.3,
    unitCost: 1400,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact passive two-way Coaxial Differential Dispersion system, 28 litre composite enclosure.
    // LF 10 in (250 mm) with 2.5 in voice coil, long excursion, ferrite motor shared with the HF; HF 1 in (25 mm) exit, 1.4 in voice coil polyimide dome compression driver.
    // Dispersion 110-75 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 2 kHz passive crossover.
    // 250 W AES / 1000 W peak, 8 ohms nominal, 96 dB sensitivity, 120 dB continuous / 126 dB peak max SPL. 65 Hz - 20 kHz +/-3 dB (-10 dB at 55 Hz).
    // 6 x M8 inserts for wall bracket, 10 x M8 fly points. Accessories: CDDWB10/12B/W wall bracket, CDDY10B/W yoke.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: white (RAL9016) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 20A push-lock, pluggable 4-pole Euroblock. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "5f82a369-0e6a-4a8c-822a-044419e60349",
    deviceType: "speaker",
    label: "Martin Audio CDD10",
    shortName: "CDD10",
    manufacturer: "Martin Audio", modelNumber: "CDD10B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD10datasheet.pdf",
    searchTerms: ["cdd10", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 323, heightMm: 513, depthMm: 310, weightKg: 15.3,
    unitCost: 1400,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact passive two-way Coaxial Differential Dispersion system, 28 litre composite enclosure.
    // LF 10 in (250 mm) with 2.5 in voice coil, long excursion, ferrite motor shared with the HF; HF 1 in (25 mm) exit, 1.4 in voice coil polyimide dome compression driver.
    // Dispersion 110-75 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 2 kHz passive crossover.
    // 250 W AES / 1000 W peak, 8 ohms nominal, 96 dB sensitivity, 120 dB continuous / 126 dB peak max SPL. 65 Hz - 20 kHz +/-3 dB (-10 dB at 55 Hz).
    // 6 x M8 inserts for wall bracket, 10 x M8 fly points. Accessories: CDDWB10/12B/W wall bracket, CDDY10B/W yoke.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA2004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: black (RAL9005) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 20A push-lock, pluggable 4-pole Euroblock. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "2e4e304a-092c-4820-be51-2d4168feda84",
    deviceType: "speaker",
    label: "Martin Audio CDD12",
    shortName: "CDD12",
    manufacturer: "Martin Audio", modelNumber: "CDD12W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD12datasheet.pdf",
    searchTerms: ["cdd12", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 360, heightMm: 560, depthMm: 350, weightKg: 19,
    unitCost: 1750,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact high-output passive two-way Coaxial Differential Dispersion system, 38 litre birch plywood enclosure.
    // LF 12 in (300 mm) with 2.5 in voice coil, long excursion, ferrite motor shared with the HF; HF 1 in (25 mm) exit, 1.7 in voice coil polyimide dome compression driver.
    // Dispersion 110-60 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 1.9 kHz passive crossover.
    // 300 W AES / 1200 W peak, 8 ohms nominal, 97 dB sensitivity, 122 dB continuous / 128 dB peak max SPL. 62 Hz - 20 kHz +/-3 dB (-10 dB at 50 Hz).
    // 6 x M8 inserts for wall bracket, 10 x M8 fly points. Accessories: CDDWB10/12B/W wall bracket, CDDY12B/W yoke.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA5002, VIA5004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: white (RAL9016) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 20A push-lock, pluggable 4-pole Euroblock. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "1579294f-a37d-4c84-84fe-ab0554e684d2",
    deviceType: "speaker",
    label: "Martin Audio CDD12",
    shortName: "CDD12",
    manufacturer: "Martin Audio", modelNumber: "CDD12B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD12datasheet.pdf",
    searchTerms: ["cdd12", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 360, heightMm: 560, depthMm: 350, weightKg: 19,
    unitCost: 1750,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact high-output passive two-way Coaxial Differential Dispersion system, 38 litre birch plywood enclosure.
    // LF 12 in (300 mm) with 2.5 in voice coil, long excursion, ferrite motor shared with the HF; HF 1 in (25 mm) exit, 1.7 in voice coil polyimide dome compression driver.
    // Dispersion 110-60 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 1.9 kHz passive crossover.
    // 300 W AES / 1200 W peak, 8 ohms nominal, 97 dB sensitivity, 122 dB continuous / 128 dB peak max SPL. 62 Hz - 20 kHz +/-3 dB (-10 dB at 50 Hz).
    // 6 x M8 inserts for wall bracket, 10 x M8 fly points. Accessories: CDDWB10/12B/W wall bracket, CDDY12B/W yoke.
    // Recommended amplifiers: iK41, iK81, VIA2502, VIA5002, VIA5004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: black (RAL9005) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 20A push-lock, pluggable 4-pole Euroblock. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "fd85533e-439e-4798-b28b-52478253aedb",
    deviceType: "speaker",
    label: "Martin Audio CDD15",
    shortName: "CDD15",
    manufacturer: "Martin Audio", modelNumber: "CDD15W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD15datasheet.pdf",
    searchTerms: ["cdd15", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 432, heightMm: 685, depthMm: 413, weightKg: 26,
    unitCost: 2500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // High-output passive two-way Coaxial Differential Dispersion system, 68 litre birch plywood enclosure.
    // LF 15 in (380 mm) with 3 in voice coil, long excursion, ferrite motor shared with the HF; HF 1.4 in (36 mm) exit, 3 in voice coil titanium dome compression driver.
    // Dispersion 100-60 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 1.6 kHz passive crossover.
    // 400 W AES / 1600 W peak, 8 ohms nominal, 100 dB sensitivity, 126 dB continuous / 132 dB peak max SPL. 55 Hz - 18 kHz +/-3 dB (-10 dB at 45 Hz).
    // 10 x M8 fly points. Accessories: CDDY15B/W yoke, WB15B/W wall bracket.
    // Recommended amplifiers: iK41, iK81, VIA5002, VIA5004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: white (RAL9016) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 20A push-lock, pluggable 4-pole Euroblock. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "c7c12800-7470-4d1c-818e-d7d4f01bbc4d",
    deviceType: "speaker",
    label: "Martin Audio CDD15",
    shortName: "CDD15",
    manufacturer: "Martin Audio", modelNumber: "CDD15B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/CDD15datasheet.pdf",
    searchTerms: ["cdd15", "martin audio cdd", "coaxial differential dispersion", "on-wall speaker", "dwav"],
    widthMm: 432, heightMm: 685, depthMm: 413, weightKg: 26,
    unitCost: 2500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // High-output passive two-way Coaxial Differential Dispersion system, 68 litre birch plywood enclosure.
    // LF 15 in (380 mm) with 3 in voice coil, long excursion, ferrite motor shared with the HF; HF 1.4 in (36 mm) exit, 3 in voice coil titanium dome compression driver.
    // Dispersion 100-60 deg horizontal x 60 deg vertical, -6 dB; the coaxial driver is USER-ROTATABLE, so the wide axis can go either way round. 1.6 kHz passive crossover.
    // 400 W AES / 1600 W peak, 8 ohms nominal, 100 dB sensitivity, 126 dB continuous / 132 dB peak max SPL. 55 Hz - 18 kHz +/-3 dB (-10 dB at 45 Hz).
    // 10 x M8 fly points. Accessories: CDDY15B/W yoke, WB15B/W wall bracket.
    // Recommended amplifiers: iK41, iK81, VIA5002, VIA5004. No 70/100 V tap on this model (the TX versions are separate products) - a low-Z amplifier load.
    // Finish: black (RAL9005) textured paint, perforated steel grille with scrim; any RAL to order.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Low-profile 20A push-lock, pluggable 4-pole Euroblock. Pins left to right: Input+, Input-, Link-, Link+." },
      { ...port("LINK", "speaker-level", "output", "terminal-block"), notes: "Parallel link on the same 4-pole push-lock block, for daisy-chain wiring." },
    ],
  },
  {
    id: "2990b44d-d93e-4579-ab63-339cec445720",
    deviceType: "speaker",
    label: "Martin Audio FP4",
    shortName: "FP4",
    manufacturer: "Martin Audio", modelNumber: "FP4",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/FP4datasheet.pdf",
    searchTerms: ["fp4", "flexpoint", "martin audio fp4", "miniature point source", "fill speaker", "dwav"],
    widthMm: 130, heightMm: 130, depthMm: 126, weightKg: 1.9,
    unitCost: 650,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Miniature passive two-way coaxial point-source loudspeaker for short-throw fill and spot coverage.
    // LF 4 in with 1.25 in voice coil, ferrite motor; HF 0.7 in exit, 1 in voice coil HT polymer dome compression driver, coaxial.
    // 110 deg conical dispersion (-6 dB). 2.6 kHz crossover. 142 Hz - 18 kHz +/-3 dB (-10 dB at 103 Hz) with preset.
    // 60 W AES / 240 W peak, 16 ohms nominal, 84 dB sensitivity (4 V, 1 m), 102 dB continuous / 108 dB peak max SPL.
    // 0.8 litre birch plywood enclosure, black hardwearing paint, steel grille with triple-layer polyester backing.
    // 4 x M6 inserts and one 3/8 in mic-stand fixing; touring & install yoke accessory.
    // Powered by iKON amplifiers, or VIA amplifiers with a DX4.0 / DX0.4 / DX0.6 controller. No 70/100 V tap - low-Z load.
    ports: [
      { ...port("INPUT (NL4)", "speaker-level", "input", "speakon"), notes: "Neutrik NL4MP, input on 1+ / 1-." },
      { ...port("LINK (NL4)", "speaker-level", "output", "speakon"), notes: "Neutrik NL4MP link, passes 1+/- and 2+/- through." },
      { ...port("INPUT (Phoenix)", "speaker-level", "input", "phoenix"), notes: "Phoenix terminal block 1725302 (datasheet). The sheet does not say whether it is in parallel with the NL4 input." },
    ],
  },
  {
    id: "57611a55-9dfc-47ea-87b5-11c8d01ea3b1",
    deviceType: "led-fixture",
    label: "Chauvet Professional Maverick Force X Spot",
    shortName: "Maverick Force X Spot",
    manufacturer: "Chauvet Professional", modelNumber: "MAVERICKFORCEXSPOT",
    referenceUrl: "https://chauvetprofessional.com/wp-content/uploads/2025/07/Maverick_Force_X_Spot_UM_Rev5.pdf",
    searchTerms: ["maverick force x spot", "chauvet professional", "moving head", "spot", "cmy", "520 w led", "dwav"],
    widthMm: 361, heightMm: 646, depthMm: 239, weightKg: 20,
    powerDrawW: 565,
    voltage: "100 - 240 V AC, 50/60 Hz auto-ranging",
    unitCost: 4280,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 520 W LED yoke spot: CMY, colour wheel, rotating + static gobo wheels, zoom 3.5-57.7 deg, 16-bit dimming.
    // Beam 3.5-51.3 deg, field 3.7-56.3 deg, cutoff 3.9-57.7 deg. 93,084 lux at 5 m narrow, 1,135 lux wide.
    // Output 17,325 (the UM table prints the unit as lux; it is the lumens row). 6462 K, CRI 72.2 (90 with the filter).
    // 361 (L) x 239 (W) x 646 (H) mm, 44.2 lb (20 kg). Recorded W 361 x H 646 x D 239: across the yoke arms, overall height
    // (head vertical), head depth. UM p. 6 drawing: head 276 W x 457 long x 239 deep, tilt axis 356 mm above the base
    // bottom, base 330 W x 106 H x 231 D.
    // Consumption 565 W @100 V, 554 W @120 V, 541 W @208 V, 542 W @230 V, 541 W @240 V; current 5.66 / 4.64 / 2.68 / 2.44 / 2.34 A.
    // Power_Max_W 565 (the 100 V figure), Power_Typ_W 554 (120 V, what a US circuit sees). Current_120V_A 4.6 (4.64, CRM
    // takes one decimal).
    // Power link 12 A at every voltage: at 120 V two fixtures per link (2 x 4.64 = 9.3 A).
    // F 10 A 250 V fuse. Max ambient 45 C, fan-assisted. No IP rating stated for the fixture (the Powerkon connectors are IP65).
    // Control: 3- and 5-pin DMX, Art-Net, sACN, CRMX, RDM; 22 or 29 channels. UL 1573, CSA C22.2 No. 166.
    // Chauvet item code 08012672, UPC 781462230203.
    ports: [
      { ...port("DMX IN (3-pin)", "dmx", "input", "xlr-3"), notes: "3-pin XLR. DMX personalities 22 or 29 channels; RDM." },
      { ...port("DMX OUT (3-pin)", "dmx", "output", "xlr-3"), notes: "3-pin XLR through." },
      { ...port("DMX IN (5-pin)", "dmx", "input", "xlr-5"), notes: "5-pin XLR, same DMX input as the 3-pin (use one)." },
      { ...port("DMX OUT (5-pin)", "dmx", "output", "xlr-5"), notes: "5-pin XLR through." },
      { ...port("Ethernet 1", "ethernet", "bidirectional", "ethercon"), addressable: true, notes: "Seetronic Etherkon (etherCON-compatible) through port. Art-Net / sACN, web server." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "ethercon"), notes: "Seetronic Etherkon through port (daisy chain)." },
      { ...port("CRMX", "dmx", "input", "wireless"), notes: "Built-in LumenRadio CRMX receiver, up to 300 m from the transmitter." },
      { ...port("USB-C", "usb", "input", "usb-c"), notes: "Software update only (FAT32 flash drive)." },
      { ...port("AC IN", "power", "input", "powercon-true1"), notes: "Seetronic Powerkon IP65 (TRUE1-compatible). 554 W / 4.64 A at 120 V 60 Hz; 541 W / 2.68 A at 208 V." },
      { ...port("AC OUT", "power", "output", "powercon-true1"), notes: "Seetronic Powerkon IP65 power link out, 12 A max at every voltage (2 units at 120 V incl. this one)." },
    ],
  },
  {
    id: "bdfc16da-87bb-47b5-b3f5-befc4189f694",
    deviceType: "network-switch",
    label: "Netgear M4250-9G1F-PoE+",
    shortName: "M4250-9G1F-PoE+",
    manufacturer: "Netgear", modelNumber: "M4250-9G1F-PoE+ (GSM4210PD)",
    referenceUrl: "https://www.netgear.com/business/wired/switches/fully-managed/gsm4210pd/",
    searchTerms: ["m4250", "gsm4210pd", "av line switch", "poe switch", "netgear av", "dante switch", "dwav"],
    widthMm: 210, heightMm: 40, depthMm: 140, weightKg: 0.965,
    powerDrawW: 132.3,
    voltage: "54 V DC 2.4 A, ext. adapter",
    unitCost: 714.01,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 110,
    dwavVerified: true,
    // Netgear AV Line M4250 desktop switch, fanless: 8 x 1G PoE+ (110 W budget, 30 W/port), 1 x 1G, 1 x SFP.
    // Rear 1G out-of-band management port and USB 2.0; front USB-C console. External 54 V adapter.
    // Desk / under-table / wall mount with the included brackets - not rack-mountable (HIG).
    // Max 132.25 W / 451.5 BTU/hr with PoE, 9.88 W without. 210 x 140 x 40 mm (W x D x H), 965 g. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Port 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 5 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 6 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 7 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 8 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 9", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000BASE-T, no PoE." },
      { ...port("Port 10 (SFP)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP fibre uplink; transceiver sold separately." },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1000BASE-T out-of-band management port." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Front USB Type-C, console access only." },
      { ...port("USB", "usb", "bidirectional", "usb-a"), notes: "Rear USB 2.0 port (storage)." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "Rear DC receptacle 54 V 2.4 A from the included external adapter (130 W per the M4250 product brief)." },
    ],
  },
  {
    id: "53804e65-29d2-43ab-874c-1332658aa294",
    deviceType: "power-distribution",
    label: "Furman M-8x2",
    shortName: "M-8x2",
    manufacturer: "Furman", modelNumber: "M-8x2",
    referenceUrl: "https://furmanpower.com/products/m-8x2",
    searchTerms: ["m-8x2", "merit series", "power conditioner", "rack power", "furman", "dwav"],
    widthMm: 482.6, heightMm: 44.5, depthMm: 95.3, weightKg: 2.268,
    voltage: "120 V AC, 15 A",
    unitCost: 139.95,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Furman Merit Series 15 A standard power conditioner, 1U: 8 rear + 1 front outlets, 6 ft 14 AWG captive cord.
    // Spike protection line-neutral, 150 J, 12,000 A peak. 19 W x 3.75 D x 1.75 H in, 5 lb, rack ears included. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Outlet 1 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 2 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 3 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 4 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 5 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 6 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 7 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 8 (rear)", "power", "output", "edison"), notes: "15 A Edison outlet, rear; 15 A total across all nine." },
      { ...port("Outlet 9 (front)", "power", "output", "edison"), notes: "15 A Edison convenience outlet on the front panel." },
      { ...port("AC IN", "power", "input", "edison"), notes: "6 ft captive 14 AWG cord, 3-conductor Edison plug; 15 A max." },
    ],
  },
  {
    id: "4b895c8f-aac3-46ff-8848-c8da1920f0cb",
    deviceType: "audio-mixer",
    label: "Shure SCM410",
    shortName: "SCM410",
    manufacturer: "Shure", modelNumber: "SCM410",
    referenceUrl: "https://www.canford.de/Products/ManufacturerInformation/Shure/ss/us_pro_scm410_specsheet.pdf",
    searchTerms: ["scm410", "automatic mixer", "automixer", "shure mixer", "gated mixer", "dwav"],
    widthMm: 219, heightMm: 44, depthMm: 267, weightKg: 1.75,
    powerDrawW: 12,
    voltage: "100-120 V AC, 100 mA",
    unitCost: 1459,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure SCM410 four-channel automatic mic mixer (IntelliMix), half-rack 1U; long / short rack brackets and straddle bracket included.
    // 4 balanced XLR mic inputs with 12 V phantom, XLR mic/line out, phono aux out, DB-15 logic, link in/out.
    // 44 H x 219 W x 267 D mm, 1.75 kg. 100-120 V AC, 100 mA max. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC IN 1", "analog-audio", "input", "xlr-3"), notes: "Active balanced mic-level XLR; 12 V phantom (DIP switch)." },
      { ...port("MIC IN 2", "analog-audio", "input", "xlr-3"), notes: "Active balanced mic-level XLR; 12 V phantom (DIP switch)." },
      { ...port("MIC IN 3", "analog-audio", "input", "xlr-3"), notes: "Active balanced mic-level XLR; 12 V phantom (DIP switch)." },
      { ...port("MIC IN 4", "analog-audio", "input", "xlr-3"), notes: "Active balanced mic-level XLR; 12 V phantom (DIP switch)." },
      { ...port("OUTPUT", "analog-audio", "output", "xlr-3"), notes: "Balanced XLR, mic or line level by DIP switch." },
      { ...port("AUX OUT", "analog-audio", "output", "rca"), notes: "Unbalanced aux-level phono output, unaffected by the mic/line switch." },
      { ...port("LOGIC", "gpio", "bidirectional", "db15"), channelCount: 4, notes: "High-density DB-15 male: per channel gate out, mute in and override in, logic ground (pins in the user guide)." },
      { ...port("LINK IN", "analog-audio", "input", "other"), notes: "Unbalanced link to other SCM410 / FP410 / SCM810 / SCM800 / AMS8100; link cable 95A8889 supplied. Jack type not printed in the guide." },
      { ...port("LINK OUT", "analog-audio", "output", "other"), notes: "Unbalanced link out; see LINK IN. Jack type not printed in the guide." },
      { ...port("AC POWER", "power", "input", "other"), notes: "100-120 V AC 50/60 Hz, 100 mA max; power cord supplied. Inlet type not printed in the guide." },
    ],
  },
  {
    id: "df8f6320-9391-4e55-878d-8aeaabd3cd62",
    deviceType: "wireless-mic-receiver",
    label: "Audio-Technica ATW-R1440",
    shortName: "ATW-R1440",
    manufacturer: "Audio-Technica", modelNumber: "ATW-R1440 (ATW-RC14 + ATW-RU14)",
    referenceUrl: "https://docs.audio-technica.com/all/System20PRO_Datasheet_EN_v7.pdf",
    searchTerms: ["atw-r1440", "system 20 pro", "wireless receiver", "2.4 ghz wireless", "audio-technica wireless", "dwav"],
    widthMm: 209.8, heightMm: 42.5, depthMm: 165.6, weightKg: 0.74,
    powerDrawW: 6,
    voltage: "12 V DC 0.5 A, AC adapter",
    unitCost: 923,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Audio-Technica System 20 PRO 2.4 GHz receiver: half-rack chassis ATW-RC14 with removable receiver unit ATW-RU14
    // (front-mounted or remote on Cat5e). 2 channels Standard / 4 channels HD; 4 XLR outs, ch 4 doubles as mix.
    // RJ45 network, RJ12 link in/out (up to 5 receivers). 209.8 W x 165.6 D x 42.5 H mm, 740 g; RU14 86 x 70.2 x 18.7 mm, 77 g. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("CH 1 OUT", "analog-audio", "output", "xlr-3"), notes: "Balanced XLR-3M, mic or line level (line max +22 dBu)." },
      { ...port("CH 2 OUT", "analog-audio", "output", "xlr-3"), notes: "Balanced XLR-3M, mic or line level (line max +22 dBu)." },
      { ...port("CH 3 OUT", "analog-audio", "output", "xlr-3"), notes: "Balanced XLR-3M, mic or line level (line max +22 dBu)." },
      { ...port("CH 4 / MIX OUT", "analog-audio", "output", "xlr-3"), notes: "Balanced XLR-3M; channel 4 or a mix of all channels (setting). Two channels in Standard mode, four in HD mode." },
      { ...port("RF IN", "rf", "input", "wireless"), notes: "2.4 GHz diversity on the ATW-RU14 receiver unit (half-wave dipoles). Receives ATW-T1401 / T1402." },
      { ...port("RECEIVER UNIT", "custom", "bidirectional", "rj45"), notes: "RJ45 to the ATW-RU14 when it is mounted remotely, Cat5e or better; one receiver unit per chassis." },
      { ...port("NETWORK", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "RJ45 Fast Ethernet: Wireless Manager and IP control." },
      { ...port("LINK IN", "custom", "input", "rj12"), notes: "RX-link, up to five receivers, link cable included." },
      { ...port("LINK OUT", "custom", "output", "rj12"), notes: "RX-link out to the next receiver." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "12 V DC 0.5 A from the included AC adapter; 3.7 W." },
    ],
  },
  {
    id: "5bd0791b-e83a-4a05-85ae-52dafd68914f",
    deviceType: "wired-mic",
    label: "Audio-Technica ATW-T1401",
    shortName: "ATW-T1401",
    manufacturer: "Audio-Technica", modelNumber: "ATW-T1401",
    referenceUrl: "https://docs.audio-technica.com/all/System20PRO_Datasheet_EN_v7.pdf",
    searchTerms: ["atw-t1401", "system 20 pro", "body-pack transmitter", "bodypack", "wireless lavalier", "dwav"],
    widthMm: 63.7, heightMm: 107.4, depthMm: 22.7, weightKg: 0.08,
    voltage: "3 V DC, 2 x AA",
    unitCost: 377,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Audio-Technica System 20 PRO body-pack transmitter, 2.4 GHz, 10 mW EIRP.
    // Four-pin locking (cW) input: pin 1 GND, 2 instrument in, 3 mic in, 4 +10 V bias. 2 x AA (NiMH chargeable in ATW-CHG3a).
    // 63.7 W x 107.4 H x 22.7 D mm, 80 g without batteries. EasySchematic has no transmitter type - recorded as Wired Mic. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC / INST IN", "analog-audio", "input", "other"), notes: "A-T cW four-pin locking connector: 1 GND, 2 instrument in, 3 mic in, 4 +10 V DC bias. Takes BP892xcW etc." },
      { ...port("RF OUT", "rf", "output", "wireless"), notes: "2.4 GHz, 10 mW EIRP, to an ATW-R1440." },
      { ...port("USB-C", "usb", "input", "usb-c"), notes: "Firmware updates only." },
      { ...port("CHARGE", "power", "input", "other"), notes: "Charging contacts for ATW-CHG3a / CHG3Na (NiMH only). 2 x AA: approx. 15 h alkaline, 14.5 h NiMH, 29 h lithium." },
    ],
  },
  {
    id: "73b98533-2f70-4778-9103-13c461d3b80e",
    deviceType: "wired-mic",
    label: "Audio-Technica ATW-T1402",
    shortName: "ATW-T1402",
    manufacturer: "Audio-Technica", modelNumber: "ATW-T1402",
    referenceUrl: "https://docs.audio-technica.com/all/System20PRO_Datasheet_EN_v7.pdf",
    searchTerms: ["atw-t1402", "system 20 pro", "handheld transmitter", "wireless handheld", "wireless mic", "dwav"],
    widthMm: 53.7, heightMm: 265, depthMm: 53.7, weightKg: 0.3,
    voltage: "3 V DC, 2 x AA",
    unitCost: 405,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Audio-Technica System 20 PRO handheld transmitter, dynamic hypercardioid element, 2.4 GHz, 10 mW EIRP.
    // 265.0 x 53.7 mm (length x head diameter), 300 g. 2 x AA (NiMH chargeable in ATW-CHG3a).
    // EasySchematic has no transmitter type - recorded as Wired Mic. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("RF OUT", "rf", "output", "wireless"), notes: "2.4 GHz, 10 mW EIRP, to an ATW-R1440." },
      { ...port("USB-C", "usb", "input", "usb-c"), notes: "Firmware updates only." },
      { ...port("CHARGE", "power", "input", "other"), notes: "Charging contacts for ATW-CHG3a / CHG3Na (NiMH only). 2 x AA: approx. 18 h alkaline, 16.5 h NiMH, 35 h lithium." },
    ],
  },
  {
    id: "011adec5-e1f4-4c76-a5a4-69de80ad46b3",
    deviceType: "wired-mic",
    label: "Audio-Technica BP892xcW",
    shortName: "BP892xcW",
    manufacturer: "Audio-Technica", modelNumber: "BP892xcW",
    referenceUrl: "https://docs.audio-technica.com/us/p52761_bp892x_spec.pdf",
    searchTerms: ["bp892", "bp892xcw", "microset", "earset", "headworn mic", "dwav"],
    voltage: "Bias 2.5-10 V from transmitter",
    unitCost: 533,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Audio-Technica BP892x MicroSet omnidirectional condenser earset, black, cW termination for A-T wireless body-packs.
    // Sensitivity -43 dB, max 136 dB SPL, 20-20,000 Hz. Capsule 9.5 mm long x 2.6 mm dia; 2.6 g mic, boom and earpiece; 1.4 m detachable cable. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("OUTPUT", "analog-audio", "output", "other"), notes: "cW-style locking 4-pin on a 1.4 m detachable cable; pin 4 bias + in. For ATW-T1401 and other cW body-packs." },
    ],
  },
  {
    id: "a8bb19be-066d-4ae5-86ca-a88be177dd69",
    deviceType: "charging-station",
    label: "Audio-Technica ATW-CHG3aAD",
    shortName: "ATW-CHG3aAD",
    manufacturer: "Audio-Technica", modelNumber: "ATW-CHG3aAD",
    referenceUrl: "https://docs.audio-technica.com/us/ATW-CHG3a_UM_351702570_V1_EN_web_231124.pdf",
    searchTerms: ["atw-chg3a", "charging station", "charger", "system 20 pro", "3000 series", "dwav"],
    widthMm: 185, heightMm: 68.5, depthMm: 99, weightKg: 0.405,
    powerDrawW: 4.9,
    voltage: "12 V DC 3.0 A (AD-SA1230XA)",
    unitCost: 416,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Audio-Technica ATW-CHG3a two-bay charging station with AC adapter (AD-SA1230XA). Charges System 20 PRO / 3000 Series transmitters (NiMH), approx. 6.5 h.
    // Up to five docks linked on one AD-SA1230XA adapter (AT8687 link kit). 4.9 W charging two; 27.4 W for five docks / ten transmitters.
    // 185 W x 99 D x 68.5 H mm, 405 g. Flat surface only. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("BAY 1", "power", "output", "other"), notes: "Charging contacts, 3.6 V 500 mA; takes ATW-T1401 / T1402 and 3000 Series transmitters." },
      { ...port("BAY 2", "power", "output", "other"), notes: "Charging contacts, 3.6 V 500 mA." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "12 V DC 3.0 A from AD-SA1230XA (one adapter feeds up to five linked docks)." },
      { ...port("LINK DC IN", "power", "input", "barrel"), notes: "DC input for linking from the previous dock (AT8687 link kit)." },
      { ...port("LINK DC OUT", "power", "output", "barrel"), notes: "DC output to the next dock (AT8687 link kit), five docks max." },
    ],
  },
  {
    id: "2b31ec6d-606b-46bc-b8bb-b508de47e3f5",
    deviceType: "charging-station",
    label: "Audio-Technica ATW-CHG3aEXP",
    shortName: "ATW-CHG3aEXP",
    manufacturer: "Audio-Technica", modelNumber: "ATW-CHG3aEXP",
    referenceUrl: "https://docs.audio-technica.com/us/ATW-CHG3a_UM_351702570_V1_EN_web_231124.pdf",
    searchTerms: ["atw-chg3a", "charging station", "charger", "system 20 pro", "3000 series", "dwav"],
    widthMm: 185, heightMm: 68.5, depthMm: 99, weightKg: 0.405,
    powerDrawW: 4.9,
    voltage: "12 V DC 3.0 A (AD-SA1230XA)",
    unitCost: 369,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Audio-Technica ATW-CHG3a two-bay charging station with AT8687 link kit (no AC adapter). Charges System 20 PRO / 3000 Series transmitters (NiMH), approx. 6.5 h.
    // Up to five docks linked on one AD-SA1230XA adapter (AT8687 link kit). 4.9 W charging two; 27.4 W for five docks / ten transmitters.
    // 185 W x 99 D x 68.5 H mm, 405 g. Flat surface only. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("BAY 1", "power", "output", "other"), notes: "Charging contacts, 3.6 V 500 mA; takes ATW-T1401 / T1402 and 3000 Series transmitters." },
      { ...port("BAY 2", "power", "output", "other"), notes: "Charging contacts, 3.6 V 500 mA." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "12 V DC 3.0 A from AD-SA1230XA (one adapter feeds up to five linked docks)." },
      { ...port("LINK DC IN", "power", "input", "barrel"), notes: "DC input for linking from the previous dock (AT8687 link kit)." },
      { ...port("LINK DC OUT", "power", "output", "barrel"), notes: "DC output to the next dock (AT8687 link kit), five docks max." },
    ],
  },
  {
    id: "5f6d8804-528f-4374-8a45-9ed9174243c4",
    deviceType: "amplifier",
    label: "Sonance PowerZone Connect PRO 2000.2",
    shortName: "PZC PRO 2000.2",
    manufacturer: "Sonance", modelNumber: "PowerZone Connect PRO 2000.2 (93804)",
    referenceUrl: "https://www.sonance.com/products/93804",
    searchTerms: ["powerzone connect pro", "2000.2", "pzconn", "sonance amplifier", "70v amplifier", "zone amplifier", "dwav"],
    widthMm: 440, heightMm: 88, depthMm: 320, weightKg: 7.4,
    powerDrawW: 700,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 2100,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sonance PowerZone Connect PRO 2000.2, 2 ch DSP zone amplifier, 2U, rack ears included: 2 x 1000 W at 4 / 8 Ohm, 70 V or 100 V
    // (per-channel Hi-Z / Lo-Z, default Hi-Z 70 V). Class D, UREC universal mains with PFC; 700 W consumption, < 0.5 W standby.
    // Full-matrix DSP via the built-in web app; GPIO, S/PDIF I/O, network control. 88 x 440 x 320 mm, 7.4 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT 1", "analog-audio", "input", "phoenix"), notes: "Balanced on Euroblock or unbalanced on RCA phono - one input, wire one (quick start)." },
      { ...port("INPUT 2", "analog-audio", "input", "phoenix"), notes: "Balanced on Euroblock or unbalanced on RCA phono - one input, wire one." },
      { ...port("S/PDIF", "spdif", "bidirectional", "other"), notes: "Configurable S/PDIF audio I/O. Connector not printed for the 2U (RCA phono on the 1U models)." },
      { ...port("OUTPUT 1", "speaker-level", "output", "other"), notes: "Channel 1: 1000 W at 4 / 8 Ohm, 70 V or 100 V, set per channel (default Hi-Z 70 V). Connector type not printed - check the unit." },
      { ...port("OUTPUT 2", "speaker-level", "output", "other"), notes: "Channel 2: as channel 1. Connector type not printed - check the unit." },
      { ...port("NETWORK", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Network control socket: built-in PowerZone Control web app, iOS app, Wall-M controller, open API. RJ45 per the data sheet's wired-connection note." },
      { ...port("GPIO", "gpio", "bidirectional", "other"), notes: "Configurable GPIO socket (web app). Type and pin count not printed in the 2U documents." },
      { ...port("AC MAINS", "power", "input", "other"), notes: "100-240 V 50/60 Hz universal, PFC; 700 W consumption. Mains cable supplied; inlet type not printed." },
    ],
  },
  {
    id: "9ef0d791-ca11-4492-96dd-a7abb764ffa9",
    deviceType: "speaker",
    label: "Sonance IS6T",
    shortName: "IS6T",
    manufacturer: "Sonance", modelNumber: "IS6T (40198)",
    referenceUrl: "https://images.salsify.com/image/upload/s--jn3LAhFi--/l0s6p2z3wnvphnzt2ttu.pdf",
    searchTerms: ["is6t", "invisible series", "invisible speaker", "plaster-in speaker", "sonance", "dwav"],
    widthMm: 409, heightMm: 409, depthMm: 98, weightKg: 8.35,
    unitCost: 682.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sonance Invisible Series IS6T commercial loudspeaker with transformer: installs flush in a ceiling or wall and is finished over
    // (up to 1/8 in of flexible material). 84 dB (2.83 V / 1 m), 50 Hz - 30 kHz +/-3 dB, 170 deg hemispherical to 10 kHz.
    // 100 W RMS, taps 30 / 15 / 7.5 / 3.8 W (70 V) and bypass. 409 x 409 x 98 mm, 86 mm mounting depth, 8.35 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "terminal-block"), notes: "Screw terminals with strain relief. Rear-mounted tap selector 30 / 15 / 7.5 / 3.8 W (70 V) or bypass." },
    ],
  },
  {
    id: "9c977a54-80e5-465c-9e5a-269b7f1cc0ea",
    deviceType: "speaker",
    label: "Martin Audio Blackline Q26",
    shortName: "Q26",
    manufacturer: "Martin Audio", modelNumber: "Q26-W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/Q26datasheet.pdf",
    searchTerms: ["q26", "blacklineq", "blackline q26", "column speaker", "martin audio", "dwav"],
    widthMm: 193, heightMm: 670, depthMm: 218, weightKg: 9.5,
    unitCost: 640,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio BlacklineQ Q26: passive two-way compact column, 2 x 6 in LF + 1 in compression driver, plywood, white.
    // 300 W AES / 1200 W peak, 8 Ohm, 94 dB, 119 dB continuous / 125 dB peak. 69 Hz - 17 kHz +/-3 dB. Dispersion 100-120 x 40 deg.
    // 3 x M8 + 1 x M6 inserts, 4 x M6 for WB6/8, pole socket. Accessories WB6/8, SP6/8, Q26YP yoke, HTKCT05. 193 x 670 x 218 mm, 9.5 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "1 x NL4, pins 1+ / 1-. No link connector." },
    ],
  },
  {
    id: "4eadec1b-4cea-41e5-8c1b-23aa11c92f14",
    deviceType: "digital-signage-player",
    label: "BrightSign LS445",
    shortName: "LS445",
    manufacturer: "BrightSign", modelNumber: "LS445 (LS5)",
    referenceUrl: "https://www.brightsign.biz/wp-content/uploads/2023/04/LS5-datasheet.pdf",
    searchTerms: ["ls445", "ls5", "brightsign", "signage player", "media player", "dwav"],
    widthMm: 126.6, heightMm: 19.4, depthMm: 141.8, weightKg: 0.18,
    powerDrawW: 18,
    voltage: "12 V DC 1.5 A, locking adapter",
    unitCost: 495,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // BrightSign LS5 series LS445: 4K HDMI signage player, HTML5, USB-C (host / device), 10/100 Ethernet, 3.5 mm analog / S/PDIF audio, microSD.
    // GPIO, serial and IR only through BrightSign USB-C adapter cables; optional Wi-Fi / BT module on the internal M.2 slot.
    // 126.6 W x 141.84 D x 19.41 H mm, 0.18 kg, built-in wall mounting, locking 12 V 1.5 A supply. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("HDMI OUT", "hdmi", "output", "hdmi"), notes: "HDMI out, 4K on the LS445." },
      { ...port("AUDIO", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm analog audio; also carries S/PDIF digital audio." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "Host and device mode; BrightSign USB-C adapters add GPIO, serial (3.5 mm) and IR." },
      { ...port("ETHERNET", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 Ethernet. No PoE." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "Locking power input, 12 V 1.5 A supply." },
    ],
  },
  {
    id: "5d05bdeb-783e-4798-b22b-48bf51cda0b8",
    deviceType: "power-distribution",
    label: "SSRC SL-12-2/6-520D",
    shortName: "SL-12-2/6",
    manufacturer: "SSRC", modelNumber: "SL-12-2/6-520D",
    referenceUrl: "https://www.ssrconline.com/",
    searchTerms: ["ssrc", "connector strip", "lightbar", "sl series", "raceway", "dwav"],
    widthMm: 3657.6, heightMm: 85.7, depthMm: 63.5,
    voltage: "2 x 20 A circuits",
    unitCost: 760.76,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // SSRC SL Series connector strip, 12 ft, 2 x 20 A circuits, 6 outlets, type code 520D: extruded aluminium wireway, 2.5 x 3.375 in section,
    // hung on a pipe batten (steel C-channel brackets at 60 in o.c., U-bolts to 2 in O.D.) or wall. Outlets on 6 in increments only.
    // The Room Designer draws it from the library entry SSRC-SL (buildlib.py, sources of 2026-10-05). Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("CIRCUIT 1 FEED", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box (#10 AWG max) at the feed end." },
      { ...port("CIRCUIT 2 FEED", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box (#10 AWG max) at the feed end." },
      { ...port("OUTLET 1", "power", "output", "edison"), notes: "20 A NEMA 5-20 (\"520\" in the part code), circuit 1 of 2 - SSRC assigns circuits; the \"D\" suffix is not on SSRC's order sheet, confirm with SSRC." },
      { ...port("OUTLET 2", "power", "output", "edison"), notes: "20 A NEMA 5-20 (\"520\" in the part code), circuit 1 of 2 - SSRC assigns circuits; the \"D\" suffix is not on SSRC's order sheet, confirm with SSRC." },
      { ...port("OUTLET 3", "power", "output", "edison"), notes: "20 A NEMA 5-20 (\"520\" in the part code), circuit 1 of 2 - SSRC assigns circuits; the \"D\" suffix is not on SSRC's order sheet, confirm with SSRC." },
      { ...port("OUTLET 4", "power", "output", "edison"), notes: "20 A NEMA 5-20 (\"520\" in the part code), circuit 2 of 2 - SSRC assigns circuits; the \"D\" suffix is not on SSRC's order sheet, confirm with SSRC." },
      { ...port("OUTLET 5", "power", "output", "edison"), notes: "20 A NEMA 5-20 (\"520\" in the part code), circuit 2 of 2 - SSRC assigns circuits; the \"D\" suffix is not on SSRC's order sheet, confirm with SSRC." },
      { ...port("OUTLET 6", "power", "output", "edison"), notes: "20 A NEMA 5-20 (\"520\" in the part code), circuit 2 of 2 - SSRC assigns circuits; the \"D\" suffix is not on SSRC's order sheet, confirm with SSRC." },
    ],
  },
  {
    id: "8ff58568-9552-4dc6-92ea-1874509187bf",
    deviceType: "led-fixture",
    label: "Chauvet Professional COLORado 1 Quad Zoom",
    shortName: "COLORado 1 Quad Zoom",
    manufacturer: "Chauvet Professional", modelNumber: "COLORADO1QUADZOOM",
    referenceUrl: "https://chauvetprofessional.com/wp-content/uploads/2018/01/Colorado_1_Quad_Zoom_NG_UM_Rev2.pdf",
    searchTerms: ["colorado 1 quad zoom", "chauvet professional", "par / wash", "dwav"],
    widthMm: 236, heightMm: 334, depthMm: 190, weightKg: 7,
    powerDrawW: 119,
    voltage: "100-240 VAC, 50/60 Hz",
    unitCost: 999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // IP65 RGBW LED wash PAR, 7 x 15 W Osram quad LEDs, motorised zoom 7-45 deg, centre-pixel control, 16-bit dimming.
    // UM Rev. 2 p. 27: 334 L x 236 W x 190 H mm (13.14 x 9.25 x 7.48 in), 15.4 lb (7 kg). Recorded W 236 x H 334 x D 190: across yoke arms + knob, yoke top to lens face (as hung pointing down), body diameter. p. 6 drawing prints the width as 235 mm.
    // UM p. 27: 112 W / 0.97 A at 120 V 60 Hz, 119 W / 0.51 A at 230 V 50 Hz; power link 13.6 A = 14 units at 120 V, 26 at 230 V; p. 7: 23 at 208 V.
    // UM p. 27: beam 7-32 deg, field 13-45 deg (narrow/wide), 4,009 / 324 lux at 5 m. Photometrics Report (2020) p. 2: 2,662 lm full flood at 120 V (all RGBW full).
    // Max ambient 45 C, convection cooled, no fan (UM p. 3, 27). UL 1573, CSA C22.2 No. 166. Chauvet item code 01031243, UPC 781462215910.
    // DMX: 12 personalities FULL 25, TR16 17, STD.Y 17, TOUR 12, C1Q 10, AR2.Z 7, AR2.S 6, AR2.D 5, ARC.2 4, AR1.D 4, ARC.1 3, HSV 3 (UM p. 13-21).
    // Verified 2026-10-21 against Chauvet Colorado 1 Quad Zoom User Manual Rev. 2 (2021-02), pages as cited.
    // Disagreements: POWER: UM Rev. 2 (2021-02) p. 27 = 112 W / 0.97 A at 120 V; the 2026 web spec sheet (pdf/en/COLORADO1QUADZOOM.pdf) = 101 W / 0.861 A (this is where the Jetbuilt 101 W comes from); the 2020 Photometrics Report measured 104.96-105.74 W / 0.875-0.885 A at 119-120 V. UM used (current revisioned manual; also the conservative number for circuit loading). LINKING: UM p. 7/27 = 14 at 120 V, 23 at 208 V, 26 at 230 V; QRG Rev. 3 (2020-07) p. 2 and the web sheet = 15 at 120 V, 27 at 208 V, 28 at 230 V (QRG adds 13 at 100 V, 29 at 240 V). UM (newest revisioned document) used. LENGTH: UM 334 mm (table and p. 6 drawing); web sheet 357 x 236 x 190 mm. UM used (it matches its own dimensioned drawing). WIDTH: table 236 mm vs drawing 235 mm (table used). OPTICS: UM and web sheet beam 7-32 / field 13-45 deg; the 2020 Photometrics Report measured beam 9.3-9.6 / 37.1 deg and field 15.8-15.9 / 52.4 deg (full spot / full flood). UM used. NARROW ILLUMINANCE: UM 4,009 lux at 5 m; web 3,280 lux at 5 m (13 deg). PERSONALITY NAMES: the web sheet spells AR1D, AR2Z, ARC1, ARC2, ARC2D, ARC2S; the UM DMX section prints AR1.D, AR2.Z, ARC.1, ARC.2, AR2.D, AR2.S (UM names used). JETBUILT: CRM 7.0 kg matches the maker (UM 7 kg); CRM 101.0 W matches only the web sheet, not the UM (112 W).
    // Left blank: cct_k and cri: not published (RGBW mixer; the photometric report gives only CIE x 0.246 y 0.191 at full). Fuse: not published. Default DMX personality: not stated. pan/tilt: not a moving head. Lumens per zoom position other than the 2020 report not published (output_lm 2,662 is the report's full-flood figure; full spot 2,354 lm, 50 % zoom 2,650 lm).
    // power.link_units_208: 23
    // power.link_units_230: 26
    // Weight_lb 15.4: as the maker prints it in pounds (the kg figure converts to a hair different).
    ports: [
      { ...port("DMX In (5-pin)", "dmx", "input", "xlr-5"), notes: "Seetronic IP65 5-pin XLR. 12 personalities 3-25 ch. Use IP65 cables or the attached caps to keep IP65 (UM p. 2, 7-8)." },
      { ...port("DMX Out (5-pin)", "dmx", "output", "xlr-5"), notes: "Seetronic IP65 5-pin XLR thru; also carries master/slave (UM p. 5, 8)." },
      { ...port("AC In", "power", "input", "powercon-true1"), notes: "Seetronic Powerkon IP65 (TRUE1-style). 112 W / 0.97 A at 120 V 60 Hz; 119 W / 0.51 A at 230 V 50 Hz. Ships with Powerkon-to-Edison cord (UM p. 7, 27)." },
      { ...port("AC Out", "power", "output", "powercon-true1"), notes: "Power link: 14 units at 120 V (13.6 A), 23 at 208 V, 26 at 230 V (UM p. 7, 27). UM table prints \"Edison\" in the US column for the output; the p. 5 overview, the UK column and the 2026 web sheet show Seetronic Powerkon IP65 - see questions." },
    ],
  },
  {
    id: "ceffe9a4-6b40-4aaf-8831-78e44d8b7b84",
    deviceType: "led-fixture",
    label: "Chauvet Professional Ovation E-160WW",
    shortName: "Ovation E-160WW",
    manufacturer: "Chauvet Professional", modelNumber: "OVATIONE160WW-2",
    referenceUrl: "https://chauvetprofessional.com/wp-content/uploads/2015/01/Ovation-E-160WW_UM_Rev8.pdf",
    searchTerms: ["ovation e-160ww", "chauvet professional", "ellipsoidal", "dwav"],
    widthMm: 285, heightMm: 487, depthMm: 495, weightKg: 6.4,
    powerDrawW: 103,
    voltage: "100-240 VAC, 50/60 Hz",
    unitCost: 1250,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Warm-white LED ellipsoidal light engine (575 W tungsten equivalent), ERS-style barrel, 4 shutters, A/B gobo slot, lens tube sold separately. Model ID OVATIONE160WW-2 (UM Rev. 8, 09/2024).
    // UM Rev. 8 p. 16: fixture only (no lens) 495 L x 285 W x 487 H mm (19.49 x 11.22 x 19.17 in), 14.2 lb (6.4 kg). Recorded W 285 x H 487 x D 495.
    // With the 26 deg lens: 653 mm long on the p. 6 drawing / 658 mm "extended" on the web sheet; 18.4 lb (8.3 kg) (web sheet). OHDLENS26: 245 x 174 x 174 mm, 4.0 lb (1.8 kg).
    // UM p. 16: 103 W / 0.9 A at 120 V 60 Hz, 99 W / 0.5 A at 208 V, 102 W / 0.5 A at 230 V; link 13.6 A = 15 units at 120 V, 26 at 208 V, 28 at 230 V; fuse T 2 A 250 V.
    // With the 26 deg HD lens: beam 16 deg, field 25 deg, 3,189 lux at 5 m, 5,458 lm (UM p. 16). 3031 K, CRI 90 (web sheet; not in the UM).
    // Max ambient 45 C (UM p. 2, 16); fan with Auto/On/Off/Silent modes (UM p. 11, 14) although the spec table says "Convection". IP20 (spec sheet p. 3, web sheet).
    // DMX personalities 1Ch, 2Ch, 3Ch, 6Ch (UM p. 10-12); RDM. Chauvet item code 03032341, UPC 781462226893. UL 1573, CSA C22.2 No. 166.
    // Verified 2026-10-21 against Chauvet Ovation E-160WW User Manual Rev. 8 (09/2024), pages as cited; lens tubes against the OHDLENS / OEZOOM web spec sheets.
    // Disagreements: FUSE: UM Rev. 8 p. 16 spec table T 2 A 250 V; UM p. 7 fuse-replacement text T 3.15 A 250 V. Table value recorded, unresolved. CURRENT: UM p. 16 0.9 A at 120 V; UM p. 7 linking table 0.86 A at 120 V (1.02 / 0.86 / 0.51 / 0.47 / 0.45 A at 100/120/208/230/240 V); web sheet 101 W / 0.86 A. Spec table (103 W / 0.9 A) used. LINKING: UM p. 16 and QRG Rev. 8 = 15 units at 120 V (13.6 A); UM p. 7 says "Never exceed 12 A on a single circuit"; web sheet = 13 units at 120 V, 23 at 208, 25 at 230, 26 at 240 V. UM table + QRG (both Rev. 8) used. LED: UM 88 W / 2.3 A; 2017 spec sheet 90 W (Citizen); web sheet 86 W. UM used. CONNECTORS: 2017 spec sheet says Neutrik powerCON in/thru; UM Rev. 8 ("Updated power connectors") and the web sheet say Seetronic Powerkon IP65 - Rev. 8 used (it is the -2 model). COOLING: UM p. 16 "Convection" vs fan modes on p. 11/14 and the spec sheet ("active cooling via a low noise fan"). PHOTOMETRY: the Photometric Report Rev. 1 (measured 2019-11, original model) gives the 26 deg lens beam 18.5-18.7 / field 26.9-27.3 deg, 6,657 lm, 114.3 W / 0.944 A at 121 V; UM Rev. 8 (the -2 model) gives 16 / 25 deg, 5,458 lm - UM used. Same report, 36 deg lens: 24.3 / 35.2 deg vs UM 20 / 33. HEIGHT: spec table 487 mm vs 506 mm on the p. 6 drawing (yoke top to the lowest shutter handle) - table used for height_mm. LENS TUBE PAGE says "six fixed focal lengths, 5 to 36 deg" but lists seven (5, 10, 14, 19, 26, 36, 50). ZOOM CODES: OHDZOOM1530/2550 (Ovation web sheet) vs OEZOOM1530/2550 (zoom-lens web sheet).
    // Left blank: Lumens for the 5/10/14 deg and zoom lenses: UM prints "N/a". Default DMX personality: not stated. pan/tilt: fixed fixture. Floor/stand use: not described. White-housing lens tube (OHDLENS26WHT): no Chauvet document found (the US lens page and web sheet list only OHDLENS5-50); its row is assumed identical to OHDLENS26 optically - weight/finish of the white version not published. Lens-tube weights of the 12-piece pack: not published.
    // with_26_lens: {"depth_mm_drawing": 653, "depth_mm_web_extended": 658, "height_mm_drawing": 506, "weight_kg": 8.3, "weight_lb": 18.4, "notes": "UM p. 6 drawing (with a 245 mm HD lens tube) prints 653 mm long and 506 mm from yoke top to the lowest shutter handle; web sheet: \"w/ 26 deg Lens Extended 658 x 285 x 487 mm\", 18.4 lb (8.3 kg)."}
    // crm_related: [{"record_id": "6798303000022213005", "product_code": "OHDLENS26WHT", "product_name": "26\u00b0 - Ovation Ellipsoidal HD Lens Tube (WHITE Housing)"}, {"record_id": "6798303000022213003", "product_code": "(12-piece code)", "product_name": "26\u00b0 Ovation Ellipsoidal HD Lens Tube, 12-piece"}]
    // light.lens_for_angles: OHDLENS26 (26 deg HD lens tube) - the angles belong to the lens; see lenses
    // power.link_units_208: 26
    // power.link_units_230: 28
    // Weight_lb 14.1: as the maker prints it in pounds (the kg figure converts to a hair different).
    // 2026-10-21, user: 'use the most conservative numbers' - link 12 A / 13 units (UM p. 7, web sheet) over the table's 13.6 A / 15.
    ports: [
      { ...port("DMX In (3-pin)", "dmx", "input", "xlr-3"), notes: "3-pin XLR; 1/2/3/6 ch personalities; RDM (UM p. 5, 7)." },
      { ...port("DMX In (5-pin)", "dmx", "input", "xlr-5"), notes: "5-pin XLR, same DMX input as the 3-pin (UM p. 5)." },
      { ...port("DMX Out (3-pin)", "dmx", "output", "xlr-3"), notes: "3-pin XLR thru." },
      { ...port("DMX Out (5-pin)", "dmx", "output", "xlr-5"), notes: "5-pin XLR thru." },
      { ...port("AC In", "power", "input", "powercon-true1"), notes: "Seetronic Powerkon IP65 (TRUE1-style; the web sheet lists \"TRUE 1 Style power extension cables\"). 103 W / 0.9 A at 120 V 60 Hz (UM p. 16). Ships with a 5 ft Powerkon-to-Edison cord." },
      { ...port("AC Out", "power", "output", "powercon-true1"), notes: "Seetronic Powerkon IP65 link out: designed to 12 A / 13 units at 120 V (UM p. 7 'never exceed 12 A', web sheet 13) - the conservative figures; UM p. 16 / QRG print 13.6 A / 15 units." },
    ],
  },
  {
    id: "c1db2e4e-f229-4c00-a82e-1a18b429ac5a",
    deviceType: "led-fixture",
    label: "Chauvet Professional Rogue R1X Wash",
    shortName: "Rogue R1X Wash",
    manufacturer: "Chauvet Professional", modelNumber: "ROGUER1XWASH",
    referenceUrl: "https://chauvetprofessional.com/wp-content/uploads/2019/10/Rogue_R1X_Wash_UM_Rev7-2.pdf",
    searchTerms: ["rogue r1x wash", "chauvet professional", "moving head wash", "dwav"],
    widthMm: 265, heightMm: 354, depthMm: 187, weightKg: 6.2,
    powerDrawW: 303,
    voltage: "100-240 VAC, 50/60 Hz",
    unitCost: 1499,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact RGBW LED moving-head wash, 7 x 25 W quad LEDs, motorised zoom 7.9-62.7 deg, 540 / 230 deg pan / tilt, 16-bit dimming.
    // UM Rev. 7 p. 25: 187 L x 265 W x 354 H mm (7.36 x 10.43 x 13.94 in), 13.6 lb (6.2 kg). Recorded W 265 (base incl. handles) x H 354 (overall, head up) x D 187 (base depth).
    // UM p. 25: 160 W @100 V, 157 W @120 V, 152 W @208 V, 153 W @230/240 V; 1.6 / 1.33 / 0.738 / 0.660 / 0.629 A. Power link 12 A at every voltage. Fuse F 3 A 250 V (p. 6, 25).
    // UM p. 25: beam 7.9-35.5 deg, field 11.5-50.8 deg, cutoff 19.3-62.7 deg, zoom range 7.9-62.7 deg; 2,872 lux at 5 m (11 deg), 279 lux (50.8 deg); CCT range 2800-10000 K.
    // Output 2,455 lm (4,000 lm source) and IP20: web spec sheet only (the UM prints neither). Pan 540 deg / tilt 230 deg (UM p. 8 menu; web sheet).
    // DMX personalities 14CH, 15CH, 19CH, 21CH (UM p. 10); RDM. Max ambient 45 C, fan-assisted. Chauvet item code 08011591, UPC 781462219390. UL 1573, CSA C22.2 No. 166.
    // Verified 2026-10-21 against Chauvet Rogue R1X Wash User Manual Rev. 7 (08/2025), pages as cited.
    // Disagreements: POWER: UM Rev. 7 (2025-08) p. 25 = 157 W / 1.33 A at 120 V; the web spec sheet (pdf/en/ROGUER1XWASH.pdf, generated 2026-06) = 303 W / 2.34 A at 120 V, 297 W / 1.35 A at 208 V, 299 W / 1.20 A at 230 V and power linking 5 units at 120 V. UM used (revisioned manual, consistent with the QRG; 303 W is implausible for 7 x 25 W LEDs) - but this must be confirmed. LINKING: UM p. 25 prints "12 A (10 products)" at 120 V, which its own 1.33 A contradicts (10 x 1.33 = 13.3 A); QRG Rev. 6 (2022) p. 2 = 7 / 9 / 16 / 18 / 19 units at 100 / 120 / 208 / 230 / 240 V, which is floor(12 A / current). QRG count (9 at 120 V) recorded as the safe, self-consistent figure; UM p. 6 also says "Never exceed 12 A on a single circuit". DIMENSION LABEL: the p. 5 front view prints "7.81 in / 198.5" on a dimension line that measures 247 mm at the drawing scale (head top to the top of the base); not used.
    // Left blank: cct_k / cri: RGBW mixer - only a 2800-10000 K range and a 7500 K calibrated-white mode are published, no CRI. Head width and tilt-axis height above the base: not printed on the drawing. Default DMX personality: not stated. floor_ok: upright use not described.
    // light.cct_range_k: [2800, 10000]
    // light.pan_tilt_selectable: {"pan": [540, 360, 180], "tilt": [230, 180, 90]}
    // light.parts_note: UM p. 5: front view 230 mm across the yoke arms, 265 mm across the base, 97 mm base height, 354 mm overall; side view 152 mm head depth, 187 mm base depth, 162 mm head length (head top to the bottom of the head, head pointing up). Head width and tilt-axis height are not printed.
    // Weight_lb 13.7: as the maker prints it in pounds (the kg figure converts to a hair different).
    // 2026-10-21, user: 'use the most conservative numbers' - power and link count switched to the web sheet's 303 W / 2.34 A / 5 per link.
    ports: [
      { ...port("DMX In (3-pin)", "dmx", "input", "xlr-3"), notes: "3-pin XLR; 14/15/19/21 ch; RDM (UM p. 4, 6)." },
      { ...port("DMX Out (3-pin)", "dmx", "output", "xlr-3"), notes: "3-pin XLR thru." },
      { ...port("DMX In (5-pin)", "dmx", "input", "xlr-5"), notes: "5-pin XLR, same input as the 3-pin." },
      { ...port("DMX Out (5-pin)", "dmx", "output", "xlr-5"), notes: "5-pin XLR thru." },
      { ...port("AC In", "power", "input", "powercon"), notes: "Neutrik powerCON A (blue). 303 W / 2.34 A at 120 V (2026 web sheet - the conservative figure; UM Rev. 7 p. 25 says 157 W / 1.33 A). Ships with powerCON-to-Edison cord. Fuse F 3 A 250 V." },
      { ...port("AC Out", "power", "output", "powercon"), notes: "Neutrik powerCON B (grey) link out, 12 A max: 5 units at 120 V (2026 web sheet - the conservative count; QRG Rev. 6 says 9, the UM table 10)." },
    ],
  },
  {
    id: "4dc1c064-8a33-4791-83ef-acc6777a157d",
    deviceType: "led-fixture",
    label: "ETC Source 4WRD II Retrofit Kit, 120 V, black",
    shortName: "Source 4WRD II",
    manufacturer: "ETC", modelNumber: "S4WRDT120",
    referenceUrl: "https://www.etcconnect.com/workarea/DownloadAsset.aspx?id=10737484370",
    searchTerms: ["source 4wrd ii", "etc", "ellipsoidal", "dwav"],
    widthMm: 178, heightMm: 142, depthMm: 160, weightKg: 1.69,
    powerDrawW: 150,
    voltage: "114-125 VAC, 60 Hz",
    unitCost: 720,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // LED retrofit that replaces the HPL burner/lamp cap of an existing full-size Source Four ellipsoidal; DMX/RDM over RJ45 or line-dimmable; 3200 K, 80 CRI (standard version).
    // Kit only: 142 H x 178 W x 160 D mm (5.59 x 7.00 x 6.29 in), 1.69 kg (3.73 lb) (datasheet p. 2, 7; UM p. 9). Recorded W 178 x H 142 x D 160.
    // 150 W / 1.26 A at 120 V full, 1.2 W standby in DMX mode, 0 W in AC mode; 114-125 V 60 Hz; inrush 30 A; 14 per 20 A switched circuit, 2 per dimmed circuit (datasheet p. 2; UM p. 9).
    // Output with the existing lens: 8,941 lm with a 26 deg Source Four lens (beam 18.6 / field 25.7 deg), 11,430 lm max with the 26 deg EDLT (Photometry Guide p. 5-6; datasheet p. 2, 5).
    // CRI Ra 81 (R9 9), TLCI 66, TM-30 measured 3233 K (datasheet p. 3-4). Fan cooled, 28 dBA. IP20, indoor only. UL 1598C (retrofit kit), CSA TIL B79-A.
    // DMX: 1 channel (intensity); RDM personalities 1 = DMX, 2 = AC Dimming, 3 = Local Control (UM p. 20).
    // Verified 2026-10-21 against ETC Source 4WRD II datasheet Rev M 2026-02 and Installation and User Manual v2.0 (7067M1230-2.0 Rev D, 2026-01), both from etcconnect.com.
    // Disagreements: Ambient: datasheet p. 2 says 5-50 C ambient operating; UM p. 9 says 5-40 C ambient operating with a 50 C maximum recommended (Ta) - UM wording kept. Power: datasheet / UM 150 W at full; the Photometry Guide tables list 149 W. Weight installed: datasheet "with fixture body (no lens)" 5.99 kg vs UM "installed on 26 deg fixture with yoke and C-clamp" 6.39 kg - different configurations, both recorded. Inrush at 230/240 V: datasheet 12 A at 230 V, UM 12 A at 240 V (the 120 V kit is 114-125 V only).
    // Left blank: Fuse: not published. Beam/field of the kit itself: none - they belong to the Source Four lens tube (lenses table). Lens-tube weights: not in these documents. Default personality: not stated. Power link/thru: none exists. The Gallery / Daylight variants are different part numbers (not these records).
    // what_it_is: LED replacement for the standard Source Four HPL burner assembly (lamp cap/housing): remove the incandescent lamp housing, fit the supplied threaded post and slide the Source 4WRD II onto the existing Source Four body; the fixture's own reflector, shutter barrel and lens tube stay. Fits any full-size Source Four incandescent ellipsoidal (and the Source 4WRD PAR / PARNel fixture bodies); NOT compatible with Source Four LED, Fresnel, PAR, PARNel or jr (UM p. 5, 12-14; datasheet p. 1, 3).
    // part_decoding: S4WRDT120 = "Source 4WRD II, Retrofit Kit, 120 V", ETC part number 7067A1112 (datasheet p. 1; standard 80 CRI 3200 K version - G = Gallery 90+ CRI 7067A1114, DG = Daylight Gallery 5900 K 7067A1116, FB = with Source Four fixture body 7067A1113, 230 V = S4WRDT230 7067A1200). No "-1" = black ("For White please add -1", datasheet p. 1). No connector suffix: the 1 m power lead is supplied bare-ended (UM p. 11: "If you ordered a Source 4WRD II retrofit without a power connector, wire the connector...").
    // installed: {"with_fixture_body_and_26_lens_mm": {"h": 535, "w": 339, "d": 604}, "weight_kg_fixture_body_no_lens": 5.99, "weight_kg_on_26_fixture_with_yoke_and_c_clamp": 6.39, "adds_kg_over_standard_burner": 0.93, "notes": "Datasheet p. 7 (S4WRDFB with 26 deg lens: 535 H x 339 W x 604 D max; body no lens 5.99 kg / 13.20 lb; +0.93 kg / 2.05 lb over a standard burner); UM p. 9 (installed on a 26 deg fixture with yoke and C-clamp: 6.39 kg / 14.08 lb)."}
    // accessory_7067K1001: ETC 7067K1001 = S4WRDACCKIT "Data Accessory Kit": RJ45-to-female 5-pin XLR adapter (W6538), RJ45-to-male 5-pin XLR adapter (W6539) and an RJ45 DMX terminator (N4086) - lets the RJ45-only Source 4WRD II / Color II join a 5-pin XLR DMX line (datasheet p. 6; UM p. 17).
    // weight_lb: 3.73
    // part_number: 7067A1112
    // light.kind: LED retrofit light engine for an existing ETC Source Four (lens and barrel are the fixture's)
    // light.lens_for_angles: ETC 426LT (Source Four 26 deg) - the angles are the existing lens tube's; see lenses
    // light.output_lm_max: 11430
    // light.tlci: 66
    // power.standby_w: 1.2
    // power.inrush_a_120: 30
    // power.per_circuit_120: 14
    // power.per_dimmed_circuit_120: 2
    // power.link: No power thru: one cord per kit. 14 per 20 A switched circuit (R20); 2 per dimmed circuit (D20) recommended.
    // AC In port note, full text: Hardwired 1 m cord, bare end (no connector suffix). Brown live / blue neutral / green-yellow earth. 114-125 V 60 Hz, 150 W / 1.26 A at full; DMX mode needs constant/relay power or a dimmer parked at full; AC mode = line dimming. Inrush 30 A first half-cycle. No power thru. Bare end - recorded as connector "none".
    ports: [
      { ...port("DMX In (RJ45)", "dmx", "input", "rj45"), notes: "DMX512 + RDM on RJ45: pin 1 DMX+, pin 2 DMX-, pin 7 common/shield, others NC. Cat5e or better, 300 m / 32 fixtures per chain; terminate the last with N4086. XLR via W6538/W6539 (kit 7067K1001) or the retrofit-mounted 7067A1118 adapter (UM p. 11, 16-18)." },
      { ...port("DMX Thru (RJ45)", "dmx", "output", "rj45"), notes: "RJ45 DMX/RDM thru (UM p. 11, 16)." },
      { ...port("AC In (1 m cord)", "power", "input", "none"), notes: "1 m cord, bare end (brown L / blue N / green-yellow E). 114-125 V 60 Hz, 150 W / 1.26 A at full, inrush 30 A. DMX mode: constant or relay power (or a dimmer parked at full); AC mode: line dimming. No power thru." },
    ],
  },
  {
    id: "0f9efb17-03c2-4e26-b10b-2df7696aab56",
    deviceType: "led-fixture",
    label: "ETC Source 4WRD II Retrofit Kit, 120 V, black, stage pin",
    shortName: "Source 4WRD II (stage pin)",
    manufacturer: "ETC", modelNumber: "S4WRDT120-B",
    referenceUrl: "https://www.etcconnect.com/workarea/DownloadAsset.aspx?id=10737484370",
    searchTerms: ["source 4wrd ii (stage pin)", "etc", "ellipsoidal", "dwav"],
    widthMm: 178, heightMm: 142, depthMm: 160, weightKg: 1.69,
    powerDrawW: 150,
    voltage: "114-125 VAC, 60 Hz",
    unitCost: 720,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // LED retrofit that replaces the HPL burner/lamp cap of an existing full-size Source Four ellipsoidal; DMX/RDM over RJ45 or line-dimmable; 3200 K, 80 CRI (standard version).
    // Kit only: 142 H x 178 W x 160 D mm (5.59 x 7.00 x 6.29 in), 1.69 kg (3.73 lb) (datasheet p. 2, 7; UM p. 9). Recorded W 178 x H 142 x D 160.
    // 150 W / 1.26 A at 120 V full, 1.2 W standby in DMX mode, 0 W in AC mode; 114-125 V 60 Hz; inrush 30 A; 14 per 20 A switched circuit, 2 per dimmed circuit (datasheet p. 2; UM p. 9).
    // Output with the existing lens: 8,941 lm with a 26 deg Source Four lens (beam 18.6 / field 25.7 deg), 11,430 lm max with the 26 deg EDLT (Photometry Guide p. 5-6; datasheet p. 2, 5).
    // CRI Ra 81 (R9 9), TLCI 66, TM-30 measured 3233 K (datasheet p. 3-4). Fan cooled, 28 dBA. IP20, indoor only. UL 1598C (retrofit kit), CSA TIL B79-A.
    // DMX: 1 channel (intensity); RDM personalities 1 = DMX, 2 = AC Dimming, 3 = Local Control (UM p. 20).
    // Verified 2026-10-21 against ETC Source 4WRD II datasheet Rev M 2026-02 and Installation and User Manual v2.0 (7067M1230-2.0 Rev D, 2026-01), both from etcconnect.com.
    // Disagreements: Ambient: datasheet p. 2 says 5-50 C ambient operating; UM p. 9 says 5-40 C ambient operating with a 50 C maximum recommended (Ta) - UM wording kept. Power: datasheet / UM 150 W at full; the Photometry Guide tables list 149 W. Weight installed: datasheet "with fixture body (no lens)" 5.99 kg vs UM "installed on 26 deg fixture with yoke and C-clamp" 6.39 kg - different configurations, both recorded. Inrush at 230/240 V: datasheet 12 A at 230 V, UM 12 A at 240 V (the 120 V kit is 114-125 V only).
    // Left blank: Fuse: not published. Beam/field of the kit itself: none - they belong to the Source Four lens tube (lenses table). Lens-tube weights: not in these documents. Default personality: not stated. Power link/thru: none exists. The Gallery / Daylight variants are different part numbers (not these records).
    // what_it_is: LED replacement for the standard Source Four HPL burner assembly (lamp cap/housing): remove the incandescent lamp housing, fit the supplied threaded post and slide the Source 4WRD II onto the existing Source Four body; the fixture's own reflector, shutter barrel and lens tube stay. Fits any full-size Source Four incandescent ellipsoidal (and the Source 4WRD PAR / PARNel fixture bodies); NOT compatible with Source Four LED, Fresnel, PAR, PARNel or jr (UM p. 5, 12-14; datasheet p. 1, 3).
    // part_decoding: S4WRDT120 = "Source 4WRD II, Retrofit Kit, 120 V", ETC part number 7067A1112 (datasheet p. 1; standard 80 CRI 3200 K version - G = Gallery 90+ CRI 7067A1114, DG = Daylight Gallery 5900 K 7067A1116, FB = with Source Four fixture body 7067A1113, 230 V = S4WRDT230 7067A1200). No "-1" = black ("For White please add -1", datasheet p. 1). Suffix "-B" = factory-fitted "Two-pin and ground, 20 amp connector" (stage pin) - ETC's connector-designation key on the Source Four datasheets (-A parallel-blade U-ground / Edison, -B two-pin and ground 20 A, -C grounded 20 A twist-lock, -M dimmer doubling NEMA L5-15P); the S4WRD II datasheet only says "1 m cord, bare end or various connector options (120 V)" and does not print the key itself.
    // installed: {"with_fixture_body_and_26_lens_mm": {"h": 535, "w": 339, "d": 604}, "weight_kg_fixture_body_no_lens": 5.99, "weight_kg_on_26_fixture_with_yoke_and_c_clamp": 6.39, "adds_kg_over_standard_burner": 0.93, "notes": "Datasheet p. 7 (S4WRDFB with 26 deg lens: 535 H x 339 W x 604 D max; body no lens 5.99 kg / 13.20 lb; +0.93 kg / 2.05 lb over a standard burner); UM p. 9 (installed on a 26 deg fixture with yoke and C-clamp: 6.39 kg / 14.08 lb)."}
    // accessory_7067K1001: ETC 7067K1001 = S4WRDACCKIT "Data Accessory Kit": RJ45-to-female 5-pin XLR adapter (W6538), RJ45-to-male 5-pin XLR adapter (W6539) and an RJ45 DMX terminator (N4086) - lets the RJ45-only Source 4WRD II / Color II join a 5-pin XLR DMX line (datasheet p. 6; UM p. 17).
    // weight_lb: 3.73
    // part_number: 7067A1112-B
    // light.kind: LED retrofit light engine for an existing ETC Source Four (lens and barrel are the fixture's)
    // light.lens_for_angles: ETC 426LT (Source Four 26 deg) - the angles are the existing lens tube's; see lenses
    // light.output_lm_max: 11430
    // light.tlci: 66
    // power.standby_w: 1.2
    // power.inrush_a_120: 30
    // power.per_circuit_120: 14
    // power.per_dimmed_circuit_120: 2
    // power.link: No power thru: one cord per kit. 14 per 20 A switched circuit (R20); 2 per dimmed circuit (D20) recommended.
    // AC In port note, full text: Hardwired 1 m cord with factory-fitted two-pin-and-ground 20 A ("stage pin") plug - ETC connector suffix -B. Brown live / blue neutral / green-yellow earth. 114-125 V 60 Hz, 150 W / 1.26 A at full; DMX mode needs constant/relay power or a dimmer parked at full; AC mode = line dimming. Inrush 30 A first half-cycle. No power thru. No vocabulary slug for a 2P&G stage-pin plug - recorded as "other".
    ports: [
      { ...port("DMX In (RJ45)", "dmx", "input", "rj45"), notes: "DMX512 + RDM on RJ45: pin 1 DMX+, pin 2 DMX-, pin 7 common/shield, others NC. Cat5e or better, 300 m / 32 fixtures per chain; terminate the last with N4086. XLR via W6538/W6539 (kit 7067K1001) or the retrofit-mounted 7067A1118 adapter (UM p. 11, 16-18)." },
      { ...port("DMX Thru (RJ45)", "dmx", "output", "rj45"), notes: "RJ45 DMX/RDM thru (UM p. 11, 16)." },
      { ...port("AC In (1 m cord)", "power", "input", "other"), notes: "1 m cord, factory 2P&G 20 A stage-pin plug (ETC suffix -B; no slug - 'other'). 114-125 V 60 Hz, 150 W / 1.26 A at full, inrush 30 A. DMX mode: constant or relay power; AC mode: line dimming. No power thru." },
    ],
  },
  {
    id: "0617867d-df7c-4e69-aa39-baba601c9dfc",
    deviceType: "led-fixture",
    label: "ETC Source 4WRD Color II Retrofit Kit, black",
    shortName: "Source 4WRD Color II",
    manufacturer: "ETC", modelNumber: "S4WRDCII",
    referenceUrl: "https://www.etcconnect.com/WorkArea/DownloadAsset.aspx?id=10737513601",
    searchTerms: ["source 4wrd color ii", "etc", "ellipsoidal", "dwav"],
    widthMm: 178, heightMm: 142, depthMm: 160, weightKg: 1.63,
    powerDrawW: 148,
    voltage: "100-240 VAC, 50/60 Hz",
    unitCost: 720,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // RGBA LED retrofit that replaces the HPL burner/lamp cap of an existing full-size Source Four; 6-channel DMX/RDM over RJ45; switched power, not line-dimmable.
    // Kit only: 142 H x 178 W x 160 D mm (5.59 x 7.00 x 6.29 in), 1.63 kg (3.6 lb) (datasheet p. 2, 6; UM p. 30). Recorded W 178 x H 142 x D 160.
    // 146 W / 1.25 A at 120 V typical, 3 W standby; 148 W / 1.5 A at 100 V; 143 W / 0.67 A at 230 V; inrush 32 A; 10 per 20 A non-dim circuit (datasheet p. 2; UM p. 30).
    // With the existing lens: 4,505 lm Full ON with a Source Four 26 deg (beam 20.0 / field 25.8 deg), 6,042 lm max with the 26 deg EDLT (datasheet p. 2, 4; photometry workbook).
    // CRI Ra 88 (R9 96) at 3200 K, 80 (63) at 5600 K; 2200-6500 K; camera flicker 1.2 / 20 kHz; 27 dBA; IP20 indoor (datasheet p. 2, 4).
    // Verified 2026-10-21 against ETC Source 4WRD Color II datasheet Rev E 2026-02 and Installation and User Manual v3.0 (7068M1220-3.0 Rev D, 2026-01), both from etcconnect.com.
    // Disagreements: Weight: datasheet p. 2 and UM p. 30 = 1.63 kg (3.6 lb); datasheet p. 6 weight table = 1.69 kg (3.73 lb), the same figure as the white-light S4WRD II - p. 2 / UM used. Power: datasheet / UM 146 W at 120 V; the photometry workbook lists 143 W Full ON. Installed weight: UM 8.98 kg on a 26 deg fixture with yoke and C-clamp vs datasheet 5.99 kg "with fixture body" (no lens) - different configurations; the 8.98 kg looks high next to the S4WRD II's 6.39 kg for the same build, flag only. The 2020 Photometry Guide's "Source 4WRD Color" pages are the first-generation Color retrofit, not Color II - not used.
    // Left blank: Fuse: not published. Kit beam/field: none (lens tube's). Default mode: only one mode. cct_k: RGBA, range only. Power thru: none.
    // what_it_is: RGBA (red, green, blue, amber) LED replacement for the standard Source Four HPL burner assembly; installs on the existing Source Four body with the supplied threaded post, plus a reflector insert placed over the Source Four reflector. Switched (non-dim) power, DMX dimming. Not compatible with Source Four LED, Fresnel, PAR, PARNel or jr; can also go in a Source 4WRD PAR / PARNel fixture body (UM p. 5, 9-14).
    // part_decoding: S4WRDCII = "Source 4WRD Color II Retrofit Kit, Black": UL part number 7068A1011, CE part number 7068A1211; "-1" for white (datasheet p. 1). No connector suffix: 1 m cord, bare end (datasheet p. 2 "Hardwired, 1 m cord, bare end or various connector options (120 V)"; UM p. 9).
    // installed: {"with_fixture_body_and_26_lens_mm": {"h": 535, "w": 339, "d": 604}, "weight_kg_fixture_body": 5.99, "weight_kg_on_26_fixture_with_yoke_and_c_clamp": 8.98, "adds_kg_over_standard_burner": 0.93, "notes": "Datasheet p. 6; UM p. 30 (installed on a 26 deg fixture with yoke and C-clamp: 8.98 kg / 19.8 lb)."}
    // accessory_7067K1001: ETC 7067K1001 = S4WRDACCKIT "Data Accessory Kit": RJ45-to-female 5-pin XLR adapter (W6538), RJ45-to-male 5-pin XLR adapter (W6539) and an RJ45 DMX terminator (N4086) (Color II datasheet p. 5; Color II UM p. 17).
    // weight_lb: 3.6
    // part_number: 7068A1011
    // light.kind: RGBA LED retrofit light engine for an existing ETC Source Four (lens and barrel are the fixture's)
    // light.lens_for_angles: ETC 426LT (Source Four 26 deg) - the angles are the existing lens tube's; see lenses
    // light.output_lm_max: 6042
    // light.cct_range_k: [2200, 6500]
    // light.cri_note: Ra 88 (R9 96) at 3200 K; Ra 80 (R9 63) at 5600 K; TLCI 78 / 83
    // power.standby_w: 3.0
    // power.inrush_a_120: 32
    // power.per_circuit_120: 10
    // power.link: No power thru. Max 10 per non-dimmed 20 A circuit (R20).
    // AC In port note, full text: Hardwired 1 m cord, bare end (black live / white neutral / green + drain earth). 100-240 V 50/60 Hz switched (non-dim) power; 146 W / 1.25 A at 120 V, 148 W / 1.5 A at 100 V, 143 W / 0.67 A at 230 V; inrush 32 A at 120 V. No power thru. Bare end - recorded as connector "none".
    // Beam / field with the 26 deg tube are ETC's 20.02 / 25.83 deg, carried to one decimal in CRM.
    ports: [
      { ...port("DMX In (RJ45)", "dmx", "input", "rj45"), notes: "DMX512 + RDM on RJ45: pin 1 DMX+, pin 2 DMX-, pins 3/6 DMX2 (pass-thru), pins 7/8 common. 32 fixtures / 300 m per chain; 6-ch footprint. XLR via 7067K1001 or 7067A1118 (UM p. 9, 17-18)." },
      { ...port("DMX Thru (RJ45)", "dmx", "output", "rj45"), notes: "RJ45 DMX/RDM thru (UM p. 9)." },
      { ...port("AC In (1 m cord)", "power", "input", "none"), notes: "1 m cord, bare end (black L / white N / green E). 100-240 V 50/60 Hz switched (non-dim) power: 146 W / 1.25 A at 120 V, 143 W / 0.67 A at 230 V; inrush 32 A at 120 V. No power thru." },
    ],
  },
  {
    id: "a18c441f-fb48-48cd-a78f-a4097f6a3339",
    deviceType: "avoip-encoder",
    label: "Extron NAV E 201 D",
    shortName: "NAV E 201 D",
    manufacturer: "Extron", modelNumber: "NAV E 201 D (60-1525-06 White / 60-1525-05 Black)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/nav_e_201_d_5816_D4.pdf",
    searchTerms: ["nav e 201 d", "nave201d", "60-1525-06", "60-1525-05", "extron nav", "navigator encoder", "av over ip encoder", "avoip encoder", "hdmi wall plate encoder", "decorator wallplate", "3-gang wall plate", "pure3", "dwav"],
    widthMm: 134.4, heightMm: 69, depthMm: 46, weightKg: 0.68,
    powerDrawW: 19.5,
    voltage: "External PSU: 100-240 VAC 50-60 Hz in, 12 VDC 2.0 A (24 W) out; or PoE+ IEEE 802.3at Type 2 class 4. Device 19.5 W, device + PSU 22.1 W",
    unitCost: 3719.52,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // NAV 1G Pro AV over IP encoder in a 3-gang decorator-style wallplate: HDMI in + HDMI loop out on the face, PURE3 video and
    // audio (LPCM and AES67) out over one 1GbE RJ-45 (SRTP AES-128, multicast), PoE+ class 4 or a 12 VDC 2 A external PSU.
    // Up to 4096x2160 @60 Hz 4:4:4 8-bit, HDMI 2.0 / HDCP 2.3, 18 Gbps; 250-900 Mbps stream, <1 frame encode/decode.
    // Device 5.29 W x 2.72 H x 1.81 D in (134.4 x 69.0 x 46.0 mm; depth excludes connectors; 4.12 in tall with mounting tabs);
    // faceplate 6.38 W x 4.50 H x 0.72 D in. Fits a US 3-gang box or the included 3-gang bracket; wider than a standard 3-gang
    // device, so nothing may sit immediately beside it. 1.5 lb. Fan cooled, bottom to top - keep vents clear. 0-40 C.
    // White 60-1525-06, Black 60-1525-05. Same as the NAV E 401 D minus its LAN-EXT switch port. Verified 2026-12-15 against
    // Extron spec sheet 5816-D4 (Dec 2022) and setup guide 68-2978-50 Rev. B.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "Front panel, HDMI type A female. HDMI 1.4/2.0, DVI 1.0 (adapter), HDCP 1.4/2.3, 18 Gbps; up to 4096x2160 @60 Hz. 2-ch LPCM audio de-embedded for the stream. LockIt lacing bracket." },
      { ...port("HDMI Out (loop)", "hdmi", "output", "hdmi"), notes: "Front panel, HDMI type A female. Loop-through of the HDMI input for a local monitor." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front, behind the faceplate. Ethernet over USB for setup: fixed IP 203.0.113.22, found by Toolbelt / PCS." },
      { ...port("NAV 1G / PoE+", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 19.5, linkSpeed: "1G", notes: "Rear RJ-45, 1GbE to the managed NAV network: PURE3 video + LPCM / AES67 audio out (SRTP, multicast UDP, IGMPv2/v3, PTPv2), control. PoE+ 802.3at class 4; device draws 19.5 W. 330 ft CAT 5e/6/6a/7." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "Rear 3.5 mm 5-pole captive screw (Tx Rx G), shared with IR. 300-115200 baud, 9600 default. Bidirectional to a controlled device over the NAV network." },
      { ...port("IR", "ir", "output", "phoenix"), notes: "Rear, same 3.5 mm 5-pole captive screw as RS-232 (S G). TTL 0-5 V IR, carrier and non-carrier, 30-300 kHz, to a controlled device." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "Rear 2-pole captive screw, 12 V 1.7 A max. Included external PSU 100-240 VAC in, 12 VDC 2.0 A (24 W) out. Optional when PoE+ powers the unit." },
    ],
  },
  {
    id: "91ad2bc0-df09-4d1d-93e7-baf839298669",
    deviceType: "av-over-ip",
    label: "Aurora VPX-TC1-LT",
    shortName: "VPX-TC1-LT",
    manufacturer: "Aurora Multimedia", modelNumber: "VPX-TC1-LT",
    referenceUrl: "https://www.markertek.com/Attachments/Manuals/Aurora/VPX-TC1-WP2-PROB_User_Manual.pdf",
    searchTerms: ["vpx-tc1-lt", "aurora vpx", "mimix", "dwav"],
    widthMm: 174.8, heightMm: 26.7, depthMm: 150.7, weightKg: 0.454,
    voltage: "PoE / PoE+ or 48 VDC",
    unitCost: 1098,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 1G AV over IP transceiver, set as encoder or decoder. Rack and under-table ears included. Optional rack kits: RK2-1-K (1RU, holds 2) and RK2-5-K (5RU, holds 12).
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "Decoder output, or loop out of the input when encoding." },
      { ...port("Audio In", "analog-audio", "input", "other"), channelCount: 2, notes: "Analog stereo." },
      { ...port("Audio Out", "analog-audio", "output", "other"), channelCount: 2, notes: "Analog stereo, de-embedded." },
      { ...port("LAN (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 8, linkSpeed: "1G", notes: "RJ-45, 1GbE. 8 W; PoE+ when USB devices need more." },
      { ...port("SFP", "fiber", "bidirectional", "sfp"), linkSpeed: "1G", notes: "Cage for a fiber or RJ-45 module, sold separately." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral." },
      { ...port("USB-C Host", "usb", "input", "usb-c"), notes: "USB 2.0 to the host PC." },
      { ...port("RS-232", "serial", "bidirectional", "trs-eighth"), notes: "3.5 mm TRS." },
      { ...port("IR In", "ir", "input", "trs-eighth"), notes: "3.5 mm TRS, 5 V receiver." },
      { ...port("IR Out", "ir", "output", "trs-eighth"), notes: "3.5 mm mono." },
      { ...port("Power 48 VDC", "power", "input", "other"), notes: "Optional when PoE powers the unit." },
    ],
  },
  {
    id: "2093ce19-b87e-45c3-bbce-9d1d883c37f4",
    deviceType: "av-over-ip",
    label: "Aurora VPX-TC1-Pro",
    shortName: "VPX-TC1-Pro",
    manufacturer: "Aurora Multimedia", modelNumber: "VPX-TC1-Pro",
    referenceUrl: "https://www.markertek.com/Attachments/Manuals/Aurora/VPX-TC1-WP2-PROB_User_Manual.pdf",
    searchTerms: ["vpx-tc1-pro", "aurora vpx", "mimix", "dwav"],
    widthMm: 174.8, heightMm: 26.7, depthMm: 150.7, weightKg: 0.454,
    powerDrawW: 20,
    voltage: "PoE / PoE+ or 48 VDC",
    unitCost: 1548,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 1G AV over IP transceiver, set as encoder or decoder. Rack and under-table ears included. Optional rack kits: RK2-1-K (1RU, holds 2) and RK2-5-K (5RU, holds 12).
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "Decoder output, or loop out of the input when encoding." },
      { ...port("Audio In", "analog-audio", "input", "other"), channelCount: 2, notes: "Analog stereo." },
      { ...port("Audio Out", "analog-audio", "output", "other"), channelCount: 2, notes: "Analog stereo, de-embedded." },
      { ...port("LAN (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 8, linkSpeed: "1G", notes: "RJ-45, 1GbE. 8 W; PoE+ when USB devices need more." },
      { ...port("SFP", "fiber", "bidirectional", "sfp"), linkSpeed: "1G", notes: "Cage for a fiber or RJ-45 module, sold separately." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral." },
      { ...port("USB-C Host", "usb", "input", "usb-c"), notes: "USB 2.0 to the host PC." },
      { ...port("RS-232", "serial", "bidirectional", "trs-eighth"), notes: "3.5 mm TRS." },
      { ...port("IR In", "ir", "input", "trs-eighth"), notes: "3.5 mm TRS, 5 V receiver." },
      { ...port("IR Out", "ir", "output", "trs-eighth"), notes: "3.5 mm mono." },
      { ...port("Power 48 VDC", "power", "input", "other"), notes: "Optional when PoE powers the unit." },
    ],
  },
  {
    id: "b600c402-eaa8-4b4b-bea1-be5a8e070b1f",
    deviceType: "audio-interface",
    label: "Extron AXI 22 AT",
    shortName: "AXI 22 AT",
    manufacturer: "Extron", modelNumber: "AXI 22 AT (60-1627-11)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/AXI_22_AT_5810-D11.pdf",
    searchTerms: ["axi 22 at", "60-1627-11", "dante interface", "extron", "dwav"],
    widthMm: 110, heightMm: 43, depthMm: 153, weightKg: 0.318,
    powerDrawW: 5,
    voltage: "PoE or 12 VDC 1 A PSU",
    unitCost: 1040,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 2x2 Dante / AES67 audio interface. 4.4 W on 12 VDC, 5.0 W on PoE. 0.65 lb published, 0.7 entered (CRM takes one decimal). Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("Mic/Line In 1-2", "analog-audio", "input", "phoenix"), channelCount: 2, notes: "3.5 mm 6-pole captive screw, 2 mono, balanced/unbalanced." },
      { ...port("Line Out 1-2", "analog-audio", "output", "phoenix"), channelCount: 2, notes: "3.5 mm 6-pole captive screw, 2 mono or 1 stereo." },
      { ...port("Dante / AES67 (PoE)", "dante", "bidirectional", "rj45"), addressable: true, channelCount: 2, poeDrawW: 5, notes: "RJ-45, 2x2 channels. Takes PoE." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. Optional when PoE powers the unit." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front panel USB mini-B, setup and firmware only." },
    ],
  },
  {
    id: "0ded0b0c-d349-44c2-a6fe-7a6144edcf2f",
    deviceType: "hdmi-splitter",
    label: "Extron DA2 HD 4K PLUS",
    shortName: "DA2 HD 4K PLUS",
    manufacturer: "Extron", modelNumber: "DA2 HD 4K PLUS (60-1607-01)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/da_hd_4K_plus_6355-D11.pdf",
    searchTerms: ["da2 hd 4k plus", "60-1607-01", "hdmi splitter", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 76, weightKg: 0.181,
    powerDrawW: 3.6,
    voltage: "12 VDC 0.5 A external PSU",
    unitCost: 880.53,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 1x2 HDMI distribution amplifier, 4K60 4:4:4. 0.35 lb published, 0.4 entered (CRM takes one decimal). Quarter rack wide: optional 1U rack shelf.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 3-pole captive screw." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front panel USB mini-B, setup only." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw." },
    ],
  },
  {
    id: "a941e2e7-8eec-40d4-8139-240f433c43fd",
    deviceType: "hdmi-splitter",
    label: "Extron DTP HD DA4 4K 330",
    shortName: "DTP HD DA4 4K 330",
    manufacturer: "Extron", modelNumber: "DTP HD DA4 4K 330 (60-1437-51)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/DTP_HD_DA4_DA8_4K_330_series_5714-D10.pdf",
    searchTerms: ["dtp hd da4 4k 330", "60-1437-51", "dtp distribution amplifier", "extron", "dwav"],
    widthMm: 444, heightMm: 44, depthMm: 268, weightKg: 2.223,
    powerDrawW: 46.3,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 4360,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // HDMI to four DTP 330 outputs. Full rack width, 1U, rack ears included.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("Audio In", "analog-audio", "input", "trs-eighth"), channelCount: 2, notes: "3.5 mm stereo jack." },
      { ...port("HDMI Out (local)", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("DTP Out 1", "hdbaset", "output", "rj45"), notes: "RJ-45, DTP 330, 330 ft (100 m). Not a network port." },
      { ...port("DTP Out 2", "hdbaset", "output", "rj45"), notes: "RJ-45, DTP 330, 330 ft (100 m). Not a network port." },
      { ...port("DTP Out 3", "hdbaset", "output", "rj45"), notes: "RJ-45, DTP 330, 330 ft (100 m). Not a network port." },
      { ...port("DTP Out 4", "hdbaset", "output", "rj45"), notes: "RJ-45, DTP 330, 330 ft (100 m). Not a network port." },
      { ...port("Audio Out (local)", "analog-audio", "output", "trs-eighth"), channelCount: 2, notes: "3.5 mm stereo jack." },
      { ...port("RS-232 (unit)", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 3-pole captive screw." },
      { ...port("RS-232 / IR over DTP 1", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR, to the receiver on DTP 1." },
      { ...port("RS-232 / IR over DTP 2", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR, to the receiver on DTP 2." },
      { ...port("RS-232 / IR over DTP 3", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR, to the receiver on DTP 3." },
      { ...port("RS-232 / IR over DTP 4", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR, to the receiver on DTP 4." },
      { ...port("AC Mains", "power", "input", "iec"), notes: "Internal supply." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Rear RJ-45, 10/100Base-T. Control and the internal web page." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front panel USB mini-B, setup only." },
    ],
  },
  {
    id: "644230cb-fe22-40ab-b554-2e936f5695b3",
    deviceType: "hdbaset-extender",
    label: "Extron DTP HDMI 4K 230 Rx",
    shortName: "DTP HDMI 4K 230 Rx",
    manufacturer: "Extron", modelNumber: "DTP HDMI 4K 230 Rx (60-1271-13)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/dtp_hdmi_4k_230tr_5453-D20.pdf",
    searchTerms: ["dtp hdmi 4k 230", "60-1271-13", "dtp receiver", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 152, weightKg: 0.454,
    powerDrawW: 4.2,
    voltage: "12 VDC ext. PSU or over DTP",
    unitCost: 539.97,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // DTP HDMI 4K 230 receiver, up to 230 ft (70 m). UL 2043 plenum rated, power supply excluded. Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("DTP In", "hdbaset", "input", "rj45"), notes: "RJ-45, 230 ft (70 m) over shielded twisted pair from a DTP transmitter. Not a network port. Can be powered over this cable." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("Audio Out", "analog-audio", "output", "phoenix"), channelCount: 2, notes: "3.5 mm 5-pole captive screw, stereo, balanced/unbalanced." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "Captive screw. Pass-through over DTP." },
      { ...port("IR", "ir", "bidirectional", "phoenix"), notes: "Captive screw. Pass-through over DTP." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. One supply at either end can power both units." },
    ],
  },
  {
    id: "15122957-1052-4731-8cdb-0b3525382a04",
    deviceType: "hdbaset-extender",
    label: "Extron DTP HDMI 4K 230 Tx",
    shortName: "DTP HDMI 4K 230 Tx",
    manufacturer: "Extron", modelNumber: "DTP HDMI 4K 230 Tx (60-1271-12)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/dtp_hdmi_4k_230tr_5453-D20.pdf",
    searchTerms: ["dtp hdmi 4k 230", "60-1271-12", "dtp transmitter", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 76, weightKg: 0.227,
    powerDrawW: 2.5,
    voltage: "12 VDC 1.5 A external PSU",
    unitCost: 540,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // DTP HDMI 4K 230 transmitter, up to 230 ft (70 m). Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("Audio In", "analog-audio", "input", "trs-eighth"), channelCount: 2, notes: "3.5 mm stereo jack, unbalanced." },
      { ...port("DTP Out", "hdbaset", "output", "rj45"), notes: "RJ-45, 230 ft (70 m) over shielded twisted pair to a DTP receiver. Not a network port. Remote power in either direction." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR. Pass-through over DTP." },
      { ...port("IR", "ir", "bidirectional", "phoenix"), notes: "Same 5-pole captive screw as RS-232. Pass-through over DTP." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. One supply at either end can power both units." },
    ],
  },
  {
    id: "fb5a8709-2534-441b-8a4b-bc970ef2c660",
    deviceType: "hdbaset-extender",
    label: "Extron DTP HDMI 4K 330 Rx",
    shortName: "DTP HDMI 4K 330 Rx",
    manufacturer: "Extron", modelNumber: "DTP HDMI 4K 330 Rx (60-1331-13)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/dtp_hdmi_330_4ktr_5452-D19.pdf",
    searchTerms: ["dtp hdmi 4k 330", "60-1331-13", "dtp receiver", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 152, weightKg: 0.454,
    powerDrawW: 4.2,
    voltage: "12 VDC ext. PSU or over DTP",
    unitCost: 760,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // DTP HDMI 4K 330 receiver, up to 330 ft (100 m). UL 2043 plenum rated, power supply excluded. Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("DTP In", "hdbaset", "input", "rj45"), notes: "RJ-45, 330 ft (100 m) over shielded twisted pair from a DTP transmitter. Not a network port. Can be powered over this cable." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("Audio Out", "analog-audio", "output", "phoenix"), channelCount: 2, notes: "3.5 mm 5-pole captive screw, stereo, balanced/unbalanced." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "Captive screw. Pass-through over DTP." },
      { ...port("IR", "ir", "bidirectional", "phoenix"), notes: "Captive screw. Pass-through over DTP." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. One supply at either end can power both units." },
    ],
  },
  {
    id: "24e6dc9c-0374-4095-86e1-c6c909cf808f",
    deviceType: "hdbaset-extender",
    label: "Extron DTP HDMI 4K 330 Tx",
    shortName: "DTP HDMI 4K 330 Tx",
    manufacturer: "Extron", modelNumber: "DTP HDMI 4K 330 Tx (60-1331-12)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/dtp_hdmi_330_4ktr_5452-D19.pdf",
    searchTerms: ["dtp hdmi 4k 330", "60-1331-12", "dtp transmitter", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 76, weightKg: 0.227,
    powerDrawW: 2.5,
    voltage: "12 VDC 1.5 A external PSU",
    unitCost: 760,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // DTP HDMI 4K 330 transmitter, up to 330 ft (100 m). Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("Audio In", "analog-audio", "input", "trs-eighth"), channelCount: 2, notes: "3.5 mm stereo jack, unbalanced." },
      { ...port("DTP Out", "hdbaset", "output", "rj45"), notes: "RJ-45, 330 ft (100 m) over shielded twisted pair to a DTP receiver. Not a network port. Remote power in either direction." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR. Pass-through over DTP." },
      { ...port("IR", "ir", "bidirectional", "phoenix"), notes: "Same 5-pole captive screw as RS-232. Pass-through over DTP." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. One supply at either end can power both units." },
    ],
  },
  {
    id: "a1372bd0-6134-41e6-b626-6884b22035d3",
    deviceType: "hdbaset-extender",
    label: "Extron DTP T HD2 4K 330 Tx",
    shortName: "DTP T HD2 4K 330 Tx",
    manufacturer: "Extron", modelNumber: "DTP T HD2 4K 330 Tx (60-1491-52)",
    referenceUrl: "https://media.extron.com/public/download/files/brochure/dtp_t_hd2_4k_330_rev_A1.pdf",
    searchTerms: ["dtp t hd2 4k 330", "60-1491-52", "dtp transmitter", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 152, weightKg: 0.227,
    voltage: "12 VDC 1 A external PSU",
    unitCost: 997.44,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // DTP 330 transmitter with HDMI loop-through. Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out (loop)", "hdmi", "output", "hdmi"), notes: "Loop-through of the HDMI input." },
      { ...port("DTP Out", "hdbaset", "output", "rj45"), notes: "RJ-45, 330 ft (100 m) over shielded twisted pair. Has an HDBaseT output mode. Not a network port." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR." },
      { ...port("IR", "ir", "bidirectional", "phoenix"), notes: "Same 5-pole captive screw as RS-232." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front panel USB mini-B, setup only." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw." },
    ],
  },
  {
    id: "cb78d8ab-8d90-466f-9cab-fb8e2d1754f1",
    deviceType: "switcher",
    label: "Extron DTP T SW4 HD 4K",
    shortName: "DTP T SW4 HD 4K",
    manufacturer: "Extron", modelNumber: "DTP T SW4 HD 4K (60-1625-01)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/dtp_t_sw4_hd_4k_5890-D5.pdf",
    searchTerms: ["dtp t sw4 hd 4k", "60-1625-01", "hdmi switcher", "extron", "dwav"],
    widthMm: 222, heightMm: 44, depthMm: 76, weightKg: 0.227,
    powerDrawW: 7.7,
    voltage: "12 VDC 1.5 A external PSU",
    unitCost: 1365.08,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4x1 HDMI switcher with a DTP 330 / HDBaseT output. Half rack: 1U shelf, under-desk or through-desk kit, all optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("DTP / HDBT Out", "hdbaset", "output", "rj45"), notes: "RJ-45, DTP 330 or HDBaseT, 330 ft (100 m) over shielded twisted pair. 12 W remote power budget. Not a network port." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 3-pole captive screw." },
      { ...port("Contact / Tally", "contact-closure", "bidirectional", "phoenix"), notes: "Six captive screw ports: 1-3 are 2-pole, 4-6 are 4-pole (+5 VDC). 1-4 select inputs, 5 and 6 are for a control processor. Tally +5 VDC 0.2 A." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front panel USB mini-B, setup only." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw." },
      { ...port("RS-232 / IR over DTP", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR, to the receiver." },
      { ...port("Auto Switch", "contact-closure", "input", "phoenix"), notes: "3.5 mm 2-pole captive screw. Short the pins for auto-input switching." },
    ],
  },
  {
    id: "8b412b30-93df-4735-9c68-ead3160c4593",
    deviceType: "control-processor",
    label: "Extron IPCP Pro 255Q xi",
    shortName: "IPCP Pro 255Q xi",
    manufacturer: "Extron", modelNumber: "IPCP Pro 255Q xi (60-1914-01)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/IPCP_Pro_255Q_xi_5895-D5.pdf",
    searchTerms: ["ipcp pro 255q xi", "60-1914-01", "control processor", "extron", "dwav"],
    widthMm: 109, heightMm: 43, depthMm: 152, weightKg: 0.363,
    powerDrawW: 10.6,
    voltage: "12 VDC 1.5 A external PSU",
    unitCost: 2400,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Control processor with an isolated AV LAN. 10.6 W with eBUS loaded, 4.0 W without. Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45, corporate network." },
      { ...port("AV LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45, isolated AV device network." },
      { ...port("COM 1", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw. RS-232, RS-422 or RS-485." },
      { ...port("COM 2", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 3-pole captive screw, RS-232." },
      { ...port("IR / Serial", "ir", "output", "phoenix"), notes: "3.5 mm 2-pole captive screw. IR or one-way RS-232." },
      { ...port("Digital I/O 1-4", "gpio", "bidirectional", "phoenix"), channelCount: 4, notes: "3.5 mm 5-pole captive screw, 4 configurable I/O." },
      { ...port("Relays 1-2", "contact-closure", "output", "phoenix"), channelCount: 2, notes: "3.5 mm 3-pole captive screw, 2 normally open, 24 VDC 1 A." },
      { ...port("Volume", "control-voltage", "output", "phoenix"), notes: "3.5 mm 5-pole captive screw, 0 to +10 VDC." },
      { ...port("eBUS", "ebus", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, 4 poles used. 6 W for panels." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw." },
    ],
  },
  {
    id: "dd6e31ee-eae5-4c0d-849f-4e15cccd9570",
    deviceType: "avoip-encoder",
    label: "Extron NAV E 121",
    shortName: "NAV E 121",
    manufacturer: "Extron", modelNumber: "NAV E 121 (60-2040-01)",
    referenceUrl: "https://media.extron.com/public/download/files/brochure/nave121_revA1.pdf",
    searchTerms: ["nav e 121", "60-2040-01", "avoip encoder", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 152, weightKg: 0.363,
    voltage: "PoE+ class 4 or 12 VDC",
    unitCost: 1583.61,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact 1G HDMI encoder. Four fit on one 1U RSB 126 shelf. ZipClip 200 included for rack rails, tables, shelves and lecterns. Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out (loop)", "hdmi", "output", "hdmi"), notes: "Loop-through of the HDMI input." },
      { ...port("NAV 1G / PoE+", "ethernet", "bidirectional", "rj45"), poeDrawW: 25.5, addressable: true, linkSpeed: "1G", notes: "RJ-45, 1GbE to the NAV network. PoE+ 802.3at class 4." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 3-pole captive screw." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. Optional when PoE+ powers the unit." },
      { ...port("Config (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Front panel USB-C, setup only (IP over USB)." },
    ],
  },
  {
    id: "54177c7e-2a77-4f73-8f1b-5ead27e1004e",
    deviceType: "avoip-decoder",
    label: "Extron NAV SD 121",
    shortName: "NAV SD 121",
    manufacturer: "Extron", modelNumber: "NAV SD 121 (60-2040-02)",
    referenceUrl: "https://media.extron.com/public/download/files/brochure/navsd121_revA.pdf",
    searchTerms: ["nav sd 121", "60-2040-02", "avoip decoder", "extron", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 152, weightKg: 0.363,
    powerDrawW: 15.2,
    voltage: "PoE+ class 4 or 12 VDC",
    unitCost: 2262.3,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact 1G scaling decoder. Extron describes it as mounting behind a display or near a projector. Quarter rack wide.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("NAV 1G / PoE+", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 15.2, linkSpeed: "1G", notes: "RJ-45, 1GbE from the NAV network. PoE+ 802.3at class 4." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3.5 mm 5-pole captive screw, shared with IR." },
      { ...port("IR", "ir", "output", "phoenix"), notes: "On the same 5-pole captive screw as RS-232." },
      { ...port("Digital I/O", "gpio", "bidirectional", "phoenix"), channelCount: 2, notes: "3.5 mm 3-pole captive screw, 2 digital I/O and ground." },
      { ...port("Config (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Front panel USB-C, setup only (IP over USB)." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw, 12 VDC 1.4 A minimum. Optional when PoE+ powers the unit." },
    ],
  },
  {
    id: "e09e96c6-d407-4e76-9dc1-f4fd54efe730",
    deviceType: "controller",
    label: "Extron NAVigator",
    shortName: "NAVigator",
    manufacturer: "Extron", modelNumber: "NAVigator (60-1534-01)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/navigator_5475-D5.pdf",
    searchTerms: ["navigator", "60-1534-01", "nav system manager", "extron", "dwav"],
    widthMm: 222, heightMm: 25, depthMm: 152, weightKg: 0.635,
    powerDrawW: 4.5,
    voltage: "PoE class 3 or 12 VDC 1.5 A",
    unitCost: 2309.9,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // NAV system manager. 2.9 W on 12 VDC, 4.5 W on PoE. Half rack wide, 1 in high; depth includes connectors. Rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("NAV / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 4.5, linkSpeed: "1G", notes: "RJ-45, AV network. PoE 802.3af class 3." },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45, out-of-band management. No PoE. Keep off the NAV network." },
      { ...port("Config (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Front panel USB mini-B, Ethernet over USB." },
      { ...port("Power 12 VDC", "power", "input", "phoenix"), notes: "2-pole captive screw. Optional when PoE powers the unit." },
    ],
  },
  {
    id: "1e93df8d-e3b5-46ed-9316-ebc63e280c47",
    deviceType: "power-supply",
    label: "Extron PS 125",
    shortName: "PS 125",
    manufacturer: "Extron", modelNumber: "PS 125 (60-1954-01)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/ps_125_5147-D1.pdf",
    searchTerms: ["ps 125", "60-1954-01", "12 volt power supply", "extron", "dwav"],
    widthMm: 110, heightMm: 44, depthMm: 216, weightKg: 0.544,
    powerDrawW: 66.7,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 810,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8-output 12 VDC supply, 5 A, 60 W total. Quarter rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("AC Mains", "power", "input", "iec"), notes: "IEC inlet." },
      { ...port("12 VDC Out 1", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 2", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 3", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 4", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 5", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 6", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 7", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
      { ...port("12 VDC Out 8", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 5 A, 60 W total across all outputs." },
    ],
  },
  {
    id: "93b62588-0ca5-427b-aaf2-d9bb894f4aa0",
    deviceType: "power-supply",
    label: "Extron PS 128",
    shortName: "PS 128",
    manufacturer: "Extron", modelNumber: "PS 128 (60-1580-02)",
    referenceUrl: "https://media.extron.com/public/download/files/specs/ps_128_090117_4098-D2.pdf",
    searchTerms: ["ps 128", "60-1580-02", "12 volt power supply", "extron", "dwav"],
    widthMm: 221, heightMm: 42, depthMm: 254, weightKg: 1.361,
    powerDrawW: 109,
    voltage: "AC 100-230 V, 50/60 Hz",
    unitCost: 1040,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 12-output 12 VDC supply, 8 A, 96 W total. Half rack wide: 1U rack shelf or under-desk kit, both optional.
    // Verified 2026-12-15 against the maker sheet. Depth excludes connectors.
    ports: [
      { ...port("AC Mains", "power", "input", "iec"), notes: "IEC inlet." },
      { ...port("12 VDC Out 1", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 2", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 3", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 4", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 5", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 6", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 7", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 8", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 9", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 10", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 11", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
      { ...port("12 VDC Out 12", "power", "output", "phoenix"), notes: "2-pole 3.5 mm captive screw. 8 A, 96 W total across all outputs." },
    ],
  },
  {
    id: "eec3567b-723c-482e-91ef-cd8e4f02b70d",
    deviceType: "hdmi-extender",
    label: "Lightware HDMI-UCX-TPX-RX107",
    shortName: "HDMI-UCX-TPX-RX107",
    manufacturer: "Lightware", modelNumber: "HDMI-UCX-TPX-RX107",
    referenceUrl: "https://assets.prod.pim.lightware.com/assets/File-Downloads/Technical-Documents/A&E-Specifications/HDMI-UCX-TPX-RX107-A&E_specification.pdf",
    searchTerms: ["hdmi-ucx-tpx-rx107", "tpx receiver", "lightware", "taurus ucx", "dwav"],
    widthMm: 104.9, heightMm: 26, depthMm: 151.8, weightKg: 0.544,
    powerDrawW: 24,
    voltage: "12 VDC 2 A or PoE from the Tx",
    unitCost: 1963.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TPX receiver with HDMI out, USB 2.0 and a room sensor input. 24 W is marked "TBC" in the product brief. Rack: Lightware 1U rack shelf; furniture: UD under-desk plate. Both sold separately.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("TPX In", "custom", "input", "rj45"), notes: "Lightware TPX from a TPX transmitter, 100 m CAT6A. Not a network port. Can power this unit." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0 type A, 18 Gbps." },
      { ...port("Audio Out", "analog-audio", "output", "phoenix"), channelCount: 2, notes: "5-pole Phoenix, balanced stereo, de-embedded." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 3", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 4", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("RS-232", "serial", "bidirectional", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("Occupancy Sensor", "sensor", "input", "phoenix"), notes: "OCS port, read by the transmitter." },
      { ...port("Power 12 VDC", "power", "input", "barrel"), notes: "Locking DC barrel, 2.1/5.5 mm. Optional when the transmitter powers it." },
    ],
  },
  {
    id: "9c8b7048-dd26-41ca-ade3-957ca14a3e3a",
    deviceType: "switcher",
    label: "Lightware UCX-2x1-TPX-TX20",
    shortName: "UCX-2x1-TPX-TX20",
    manufacturer: "Lightware", modelNumber: "UCX-2x1-TPX-TX20",
    referenceUrl: "https://assets.prod.pim.lightware.com/assets/File-Downloads/Technical-Documents/A&E-Specifications/UCX-2x1-TPX-TX20-A&E_specification.pdf",
    searchTerms: ["ucx-2x1-tpx-tx20", "tpx transmitter", "lightware", "taurus ucx", "dwav"],
    widthMm: 271, heightMm: 26, depthMm: 140.3, weightKg: 1.043,
    voltage: "External 160 W PSU",
    unitCost: 3448.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Taurus USB-C / HDMI switcher with a TPX transmitter. Rack: Lightware 1U rack shelf; furniture: UD under-desk plate. Both sold separately.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("USB-C In 1", "usb", "input", "usb-c"), usbcPowerSourceW: 100, notes: "DisplayPort Alt Mode video, USB 2.0 data and charging." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("TPX Out", "custom", "output", "rj45"), notes: "Lightware TPX (SDVoE-based, 10G), 100 m CAT6A to a TPX receiver. Not a network port. Can power the receiver (PoE+)." },
      { ...port("Audio Out", "analog-audio", "output", "phoenix"), channelCount: 2, notes: "Balanced stereo, de-embedded." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 3", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 4", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet 3", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("RS-232 1", "serial", "bidirectional", "phoenix"), notes: "Bidirectional." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "At least 6 GPIO." },
      { ...port("Service (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Service only." },
      { ...port("DC Power", "power", "input", "other"), notes: "From the external 160 W supply. Connector type not stated on the sheet." },
    ],
  },
  {
    id: "e7654a37-a29d-4868-9f36-7b71c803ad52",
    deviceType: "switcher",
    label: "Lightware UCX-4x2-HC60",
    shortName: "UCX-4x2-HC60",
    manufacturer: "Lightware", modelNumber: "UCX-4x2-HC60",
    referenceUrl: "https://assets.prod.pim.lightware.com/assets/File-Downloads/Marketing-Literature/Product-Brief/UCX-4x2-HC60_Product_Brief_Online.pdf",
    searchTerms: ["ucx-4x2-hc60", "usb-c switcher", "lightware", "taurus ucx", "dwav"],
    widthMm: 246, heightMm: 26, depthMm: 140.3, weightKg: 0.907,
    powerDrawW: 150,
    voltage: "External 160 W PSU",
    unitCost: 3275,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Taurus 4x2 USB-C / HDMI matrix. Rack: Lightware 1U rack shelf; furniture: UD under-desk plate. Both sold separately.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("USB-C In 1", "usb", "input", "usb-c"), usbcPowerSourceW: 100, notes: "DisplayPort Alt Mode video, data and charging. 100 W max per port, 120 W total." },
      { ...port("USB-C In 2", "usb", "input", "usb-c"), usbcPowerSourceW: 100, notes: "DisplayPort Alt Mode video, data and charging. 100 W max per port, 120 W total." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "Peripheral port." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "Peripheral port." },
      { ...port("USB-C Device 1", "usb", "output", "usb-c"), notes: "Peripheral port, data." },
      { ...port("USB-C Device 2", "usb", "output", "usb-c"), notes: "Peripheral port, data." },
      { ...port("USB-B Host", "usb", "input", "usb-b"), notes: "Host PC data." },
      { ...port("USB-C Host", "usb", "input", "usb-c"), notes: "Host PC data only." },
      { ...port("Ethernet (secure control)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet (utility AV)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet (configurable)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("RS-232 1", "serial", "bidirectional", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("RS-232 2", "serial", "bidirectional", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "8-pole Phoenix." },
      { ...port("Occupancy Sensor", "sensor", "input", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("Service (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Service only." },
      { ...port("DC Power", "power", "input", "other"), notes: "From the external 160 W supply. Connector type not stated on the sheet." },
    ],
  },
  {
    id: "ad7b9803-d37b-416e-a606-5bc72c2adfdc",
    deviceType: "switcher",
    label: "Lightware UCX-4x2-HC60D",
    shortName: "UCX-4x2-HC60D",
    manufacturer: "Lightware", modelNumber: "UCX-4x2-HC60D",
    referenceUrl: "https://assets.prod.pim.lightware.com/assets/File-Downloads/Marketing-Literature/Product-Brief/UCX-4x2-HC60D_Product_Brief_Online.pdf",
    searchTerms: ["ucx-4x2-hc60d", "usb-c switcher", "lightware", "taurus ucx", "dwav"],
    widthMm: 271, heightMm: 26, depthMm: 140.3, weightKg: 0.953,
    powerDrawW: 150,
    voltage: "External 160 W PSU",
    unitCost: 4537.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Taurus 4x2 USB-C / HDMI matrix with Dante / AES67 output. Rack: Lightware 1U rack shelf; furniture: UD under-desk plate. Both sold separately.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("USB-C In 1", "usb", "input", "usb-c"), usbcPowerSourceW: 100, notes: "DisplayPort Alt Mode video, data and charging. 100 W max per port, 120 W total." },
      { ...port("USB-C In 2", "usb", "input", "usb-c"), usbcPowerSourceW: 100, notes: "DisplayPort Alt Mode video, data and charging. 100 W max per port, 120 W total." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "Peripheral port." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "Peripheral port." },
      { ...port("USB-C Device 1", "usb", "output", "usb-c"), notes: "Peripheral port, data." },
      { ...port("USB-C Device 2", "usb", "output", "usb-c"), notes: "Peripheral port, data." },
      { ...port("USB-B Host", "usb", "input", "usb-b"), notes: "Host PC data." },
      { ...port("USB-C Host", "usb", "input", "usb-c"), notes: "Host PC data only." },
      { ...port("Ethernet (secure control)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet (utility AV)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet (configurable)", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ-45. The sheet lists this jack as 100Base-T." },
      { ...port("RS-232 1", "serial", "bidirectional", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("RS-232 2", "serial", "bidirectional", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "8-pole Phoenix." },
      { ...port("Occupancy Sensor", "sensor", "input", "phoenix"), notes: "3-pole Phoenix." },
      { ...port("Service (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Service only." },
      { ...port("DC Power", "power", "input", "other"), notes: "From the external 160 W supply. Connector type not stated on the sheet." },
    ],
  },
  {
    id: "1a741cd3-bbc0-4d04-8fd2-06f0c652ad4e",
    deviceType: "switcher",
    label: "Lightware UCX-4x3-TPX-TX20",
    shortName: "UCX-4x3-TPX-TX20",
    manufacturer: "Lightware", modelNumber: "UCX-4x3-TPX-TX20",
    referenceUrl: "https://assets.prod.pim.lightware.com/assets/File-Downloads/Technical-Documents/A&E-Specifications/UCX-4x3-TPX-TX20-A&E_specification.pdf",
    searchTerms: ["ucx-4x3-tpx-tx20", "tpx transmitter", "lightware", "taurus ucx", "dwav"],
    widthMm: 271, heightMm: 26, depthMm: 140.3, weightKg: 1.043,
    voltage: "External 160 W PSU",
    unitCost: 5032.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Taurus USB-C / HDMI switcher with a TPX transmitter. Rack: Lightware 1U rack shelf; furniture: UD under-desk plate. Both sold separately.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("USB-C In 1", "usb", "input", "usb-c"), notes: "DisplayPort Alt Mode video, USB 2.0 data and charging." },
      { ...port("USB-C In 2", "usb", "input", "usb-c"), notes: "DisplayPort Alt Mode video, USB 2.0 data and charging." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI type A female." },
      { ...port("TPX Out", "custom", "output", "rj45"), notes: "Lightware TPX (SDVoE-based, 10G), 100 m CAT6A to a TPX receiver. Not a network port. Can power the receiver (PoE+)." },
      { ...port("Audio Out", "analog-audio", "output", "phoenix"), channelCount: 2, notes: "Balanced stereo, de-embedded." },
      { ...port("USB-A Device 1", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 2", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 3", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("USB-A Device 4", "usb", "output", "usb-a"), notes: "USB 2.0 peripheral, at least 1 A." },
      { ...port("Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("Ethernet 3", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ-45." },
      { ...port("RS-232 1", "serial", "bidirectional", "phoenix"), notes: "Bidirectional." },
      { ...port("RS-232 2", "serial", "bidirectional", "phoenix"), notes: "Bidirectional." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "At least 6 GPIO." },
      { ...port("Service (USB mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Service only." },
      { ...port("DC Power", "power", "input", "other"), notes: "From the external 160 W supply. Connector type not stated on the sheet." },
    ],
  },
  {
    id: "0dc7e7d9-26df-459a-b223-df168fdaad69",
    deviceType: "network-switch",
    label: "Netgear GS305PP",
    shortName: "GS305PP",
    manufacturer: "Netgear", modelNumber: "GS305PP-300NAS",
    referenceUrl: "https://www.downloads.netgear.com/files/netgear/pdfs/300-Series-Unmanaged-PoE-DS.pdf",
    searchTerms: ["gs305pp", "poe switch", "unmanaged switch", "netgear", "dwav"],
    widthMm: 158, heightMm: 27, depthMm: 101, weightKg: 0.408,
    powerDrawW: 85.8,
    voltage: "54 VDC 1.66 A external PSU",
    unitCost: 153.07,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 83,
    dwavVerified: true,
    // 5-port unmanaged gigabit switch, 4 PoE+ ports, 83 W. Desktop or wall mount. 0.88 lb published, 0.9 entered (CRM takes one decimal).
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("Port 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "RJ-45, PoE+ source, 30 W max per port, 83 W total." },
      { ...port("Port 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "RJ-45, PoE+ source, 30 W max per port, 83 W total." },
      { ...port("Port 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "RJ-45, PoE+ source, 30 W max per port, 83 W total." },
      { ...port("Port 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "RJ-45, PoE+ source, 30 W max per port, 83 W total." },
      { ...port("Port 5", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "RJ-45, no PoE." },
      { ...port("Power 54 VDC", "power", "input", "barrel"), notes: "54 VDC 1.66 A from the external supply." },
    ],
  },
  {
    id: "60f4bef6-3a9c-4f5b-8092-6bcdc1b4c131",
    deviceType: "audio-interface",
    label: "Shure ANI4OUT-BLOCK",
    shortName: "ANI4OUT-BLOCK",
    manufacturer: "Shure", modelNumber: "ANI4OUT-BLOCK",
    referenceUrl: "https://pubs.shure.com/view/guide/ANI4OUT/en-US.pdf",
    searchTerms: ["ani4out", "ani4out-block", "dante output interface", "shure", "dwav"],
    widthMm: 140, heightMm: 40, depthMm: 128, weightKg: 0.68,
    powerDrawW: 10,
    voltage: "PoE class 0",
    unitCost: 1030,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-channel Dante to analog interface. Single under-table tray included. Optional CRT1 19 in tray holds three, in one rack space or under a table.
    // Verified 2026-12-15 against the maker sheet.
    ports: [
      { ...port("Dante (PoE)", "dante", "input", "rj45"), addressable: true, channelCount: 4, poeDrawW: 10, notes: "RJ-45, 4 Dante channels, control and PoE class 0." },
      { ...port("Analog Out 1", "analog-audio", "output", "phoenix"), notes: "3-pin block, impedance balanced, mic/line." },
      { ...port("Analog Out 2", "analog-audio", "output", "phoenix"), notes: "3-pin block, impedance balanced, mic/line." },
      { ...port("Analog Out 3", "analog-audio", "output", "phoenix"), notes: "3-pin block, impedance balanced, mic/line." },
      { ...port("Analog Out 4", "analog-audio", "output", "phoenix"), notes: "3-pin block, impedance balanced, mic/line." },
    ],
  },
  {
    id: "2b821273-1166-4f44-a385-8d02e8677dc3",
    deviceType: "speaker",
    label: "SoundTube RS82-EZ",
    shortName: "RS82-EZ",
    manufacturer: "SoundTube", modelNumber: "RS82-EZ",
    referenceUrl: "https://4792156.app.netsuite.com/c.4792156/Downloads/RS82-EZ%20Tech%20Sheet.pdf",
    searchTerms: ["rs82-ez", "soundtube", "pendant", "open ceiling", "8 in coaxial", "70v", "dwav"],
    widthMm: 325.9, heightMm: 327.7, depthMm: 325.9, weightKg: 3.6,
    unitCost: 292,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // SoundTube RS82-EZ: 8 in coaxial open-ceiling pendant, 325.9 dia x 327.7 mm, 3.6 kg, 16 ohm or 64 W 25/70.7/100 V transformer, 105 deg @ 2 kHz (80 deg avg 2-10 kHz), 92 dB 1W/1m, 110 dB max; cable-hung or direct-to-conduit.
    // verified 2026-10-21 against the SoundTube RS82-EZ Tech Sheet rev. 7.30.26, pages 1-3, and the RS-EZ series Install Instructions INS-RS-EZ Rev 03.01.12, pages 1-3.
    // 2026-10-21, user: 'it doesn't come with a hanging cable' - cable_included_ft 0: every RS82-EZ hangs on an AC-RSEZ-HH-10 / -20 kit.
    ports: [
      { ...port("Speaker In", "speaker-level", "input", "terminal-block"), notes: "4-position ceramic terminal block, (+)/(-), 10-22 AWG. 70.7 V 64/32/16/8/4 W; 100 V 64/32/16/8 W; 25 V 8/4/2/1 W; or 16 ohm bypass. 64 W RMS (EIA-426-B), 128 W program." },
      { ...port("Speaker Thru", "speaker-level", "passthrough", "terminal-block"), notes: "Second (+)/(-) pair on the same 4-position ceramic block, for daisy chaining (manual p.2 step 9)." },
    ],
  },
  {
    id: "ff8dfe6b-0414-4e49-b37d-54c32b49c32f",
    deviceType: "audio-dsp",
    label: "Biamp TesiraFORTÉ X 800",
    shortName: "TesiraFORTE X 800",
    manufacturer: "Biamp", modelNumber: "TesiraFORTÉ X 800",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_tesiraforte-x-800-dsp_nov25.pdf",
    searchTerms: ["tesiraforte x", "tesira", "biamp dsp", "meeting room dsp", "x 800", "dwav"],
    widthMm: 206, heightMm: 37.3, depthMm: 206, weightKg: 0.86,
    powerDrawW: 150,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 4572.31,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp TesiraFORTÉ X 800 meeting-room DSP: 2 mic/line in (48 V), 2 mic/line out, USB 2x2, 5 x 1G (4 with PoE+ 30 W), 4 GPIO, 8 AEC channels.
    // AVB, Dante (per Biamp) and AES67 at once; SIP VoIP. 206 x 37.3 x 206 mm, 0.86 kg, surface bracket included, RMX 100 rack shelf optional. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "Removable screw-down connector; mic / line, 0-66 dB gain, 48 V phantom." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "As input 1." },
      { ...port("MIC/LINE OUT 1", "analog-audio", "output", "phoenix"), notes: "Removable screw-down connector, mic / line level." },
      { ...port("MIC/LINE OUT 2", "analog-audio", "output", "phoenix"), notes: "As output 1." },
      { ...port("USB", "usb", "bidirectional", "usb-b"), notes: "USB 2.0 audio, 2x2 channels, 16 / 24-bit 48 kHz." },
      { ...port("LAN 1 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "1G, PoE+ source 802.3at Class 4 30 W - for Parle / TesiraCONNECT / EX devices. AVB." },
      { ...port("LAN 2 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 3 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 4 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 5", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1G, no PoE: control, SIP VoIP, AVB, Dante, AES67 to the building network." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 4, notes: "4-pin GPIO, 4 software-configurable channels." },
      { ...port("AC IN", "power", "input", "other"), notes: "100-240 V AC 50/60 Hz, < 150 W. Inlet type not printed in the data sheet." },
    ],
  },
  {
    id: "f82050ad-9db0-4aee-ad95-ee4336809bc6",
    deviceType: "amplifier",
    label: "Biamp AMP-A460H",
    shortName: "AMP-A460H",
    manufacturer: "Biamp", modelNumber: "Tesira AMP-A460H",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_amp-a460h_sep22.pdf",
    searchTerms: ["amp-a460h", "biamp amplifier", "half rack amplifier", "tesira amp", "dwav"],
    widthMm: 221, heightMm: 44, depthMm: 266, weightKg: 1.905,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 808.48,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp Tesira AMP-A460H 4-channel analog amplifier, half-rack 1U (kit for one or two side by side): 4 x 60 W at 4 / 8 Ohm;
    // bridged pairs 2 x 120 W at 4 / 8 Ohm or 70 / 100 V (70 / 100 V only bridged). Auto standby, 80 Hz HPF switch. 221 x 44 x 266 mm, 1.91 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT 1", "analog-audio", "input", "terminal-block"), notes: "Balanced line level, screw-down terminal block." },
      { ...port("INPUT 2", "analog-audio", "input", "terminal-block"), notes: "Balanced line level, screw-down terminal block." },
      { ...port("INPUT 3", "analog-audio", "input", "terminal-block"), notes: "Balanced line level, screw-down terminal block." },
      { ...port("INPUT 4", "analog-audio", "input", "terminal-block"), notes: "Balanced line level, screw-down terminal block." },
      { ...port("OUTPUT 1", "speaker-level", "output", "terminal-block"), notes: "Channel 1: 60 W at 4 / 8 Ohm; bridged with channel 2 for 120 W or 70 / 100 V. Screw-down terminal block." },
      { ...port("OUTPUT 2", "speaker-level", "output", "terminal-block"), notes: "Channel 2: 60 W at 4 / 8 Ohm; bridged with channel 1 for 120 W or 70 / 100 V. Screw-down terminal block." },
      { ...port("OUTPUT 3", "speaker-level", "output", "terminal-block"), notes: "Channel 3: 60 W at 4 / 8 Ohm; bridged with channel 4 for 120 W or 70 / 100 V. Screw-down terminal block." },
      { ...port("OUTPUT 4", "speaker-level", "output", "terminal-block"), notes: "Channel 4: 60 W at 4 / 8 Ohm; bridged with channel 3 for 120 W or 70 / 100 V. Screw-down terminal block." },
      { ...port("AC IN", "power", "input", "other"), notes: "100-240 V AC 50/60 Hz. Inlet type not printed." },
    ],
  },
  {
    id: "dede368d-8d07-48e6-b600-35a131c68f04",
    deviceType: "speaker",
    label: "Biamp Desono P6",
    shortName: "Desono P6",
    manufacturer: "Biamp", modelNumber: "920-00921-10000",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_desono_p6-pendant-sep23.pdf",
    searchTerms: ["desono p6", "biamp", "pendant", "6.5 in coaxial", "70v", "ip54", "dwav"],
    widthMm: 238, heightMm: 397, depthMm: 238, weightKg: 5,
    unitCost: 320,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp Desono P6 Black (920-00921-10000): two-way 6.5 in coaxial 'raindrop' pendant, 397 x dia 238 mm, 5.0 kg with cable, 6 ohm or 60 W 70/100 V transformer, 90 deg conical, 86 dB 1W/1m, 104 / 110 dB peak, IP54; hung on 15 ft integral Magic Cable, max drop 14 ft.
    // verified 2026-10-21 against the Biamp Desono P6 data sheet (0823), pages 1-2, and the Desono P6 / P6-SM Installation & Operation Guide v.08JUN2020, pages 2-5 and 10.
    ports: [
      { ...port("Speaker In", "speaker-level", "input", "other"), notes: "Pre-terminated Magic Cable pigtail, 2 x 18 AWG (red +, black -); 2 Scotchlok IDC connectors supplied, joined in a J-box, input/output/pass-through per connector. 70V 60/30/15/7.5/3.75/1.875 W; 100V 60/30/15/7.5/3.75 W; 6 ohm bypass." },
    ],
  },
  {
    id: "824c1e96-5ad1-4dad-91c4-ea0e49a4a68d",
    deviceType: "wired-mic",
    label: "Shure MXW1X/O (Z10)",
    shortName: "MXW1X/O",
    manufacturer: "Shure", modelNumber: "MXW1X/O=-Z10",
    referenceUrl: "https://www.dekom.com/manufacturers/shure/3%20%E2%80%93%C2%A0products/Shure%20MXW%20neXt%204%20&%20neXt%208/MXW%20neXt%20SpecSheet%20EN.pdf",
    searchTerms: ["mxw1x", "mxw next", "bodypack", "microflex wireless", "dwav"],
    widthMm: 47, heightMm: 101.5, depthMm: 23.5, weightKg: 0.091,
    voltage: "SB906 Li-ion",
    unitCost: 726.4,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure MXW neXt bodypack transmitter with internal omni mic, 1.9 GHz DECT. TA4M input for a lavalier / headset. SB906 Li-ion, up to 17 h.
    // 101.5 x 47 x 23.5 mm. EasySchematic has no transmitter type - recorded as Wired Mic. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC IN", "analog-audio", "input", "mini-xlr"), notes: "4-pin male mini (TA4M) for an external lavalier or headset." },
      { ...port("RF", "rf", "output", "wireless"), notes: "1.9 GHz DECT to an MXW neXt access point." },
      { ...port("CHARGE", "power", "input", "other"), notes: "Charging contacts for the MXWNDX dock; SB906 battery." },
    ],
  },
  {
    id: "a76fc1dd-0f99-49f1-acb0-d6356b23df89",
    deviceType: "network-switch",
    label: "Netgear M4250-9G1F-PoE+",
    shortName: "M4250-9G1F-PoE+",
    manufacturer: "Netgear", modelNumber: "M4250-9G1F-PoE+ (GSM4210PD)",
    referenceUrl: "https://www.netgear.com/business/wired/switches/fully-managed/gsm4210pd/",
    searchTerms: ["m4250", "gsm4210pd", "av line switch", "poe switch", "netgear av", "dante switch", "dwav"],
    widthMm: 210, heightMm: 40, depthMm: 140, weightKg: 0.965,
    powerDrawW: 132.3,
    voltage: "54 V DC 2.4 A, ext. adapter",
    unitCost: 730,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 110,
    dwavVerified: true,
    // Netgear AV Line M4250 desktop switch, fanless: 8 x 1G PoE+ (110 W budget, 30 W/port), 1 x 1G, 1 x SFP.
    // Rear 1G out-of-band management port and USB 2.0; front USB-C console. External 54 V adapter.
    // Desk / under-table / wall mount with the included brackets - not rack-mountable (HIG).
    // Max 132.25 W / 451.5 BTU/hr with PoE, 9.88 W without. 210 x 140 x 40 mm (W x D x H), 965 g. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Port 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 5 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 6 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 7 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 8 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; ports 1-8 share the 110 W PoE budget." },
      { ...port("Port 9", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000BASE-T, no PoE." },
      { ...port("Port 10 (SFP)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP fibre uplink; transceiver sold separately." },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1000BASE-T out-of-band management port." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Front USB Type-C, console access only." },
      { ...port("USB", "usb", "bidirectional", "usb-a"), notes: "Rear USB 2.0 port (storage)." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "Rear DC receptacle 54 V 2.4 A from the included external adapter (130 W per the M4250 product brief)." },
    ],
  },
  {
    id: "94833914-fadb-4765-a8b3-8364bf1fca63",
    deviceType: "monitor",
    label: "Wacom Cintiq Pro 27",
    shortName: "Cintiq Pro 27",
    manufacturer: "Wacom", modelNumber: "DTH271K0A (DTH271)",
    referenceUrl: "https://estore.wacom.com/media/sebwite/productdownloads//c/i/cintiqpro_27_technical_specification_2022_en.pdf",
    searchTerms: ["cintiq pro 27", "dth271", "wacom", "pen display", "touch display", "dwav"],
    widthMm: 638, heightMm: 379, depthMm: 31, weightKg: 7.2,
    powerDrawW: 85,
    voltage: "AC adapter (included)",
    unitCost: 3499,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Wacom Cintiq Pro 27 4K pen and touch display. Needs a stand or a VESA 100 x 100 arm (sold separately).
    // 638 x 379 x 31 mm, 7.2 kg without stand / pen tray. 85 W max, 1.5 W asleep. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("USB-C (DP Alt)", "usb", "bidirectional", "usb-c"), notes: "USB-C with DisplayPort Alt Mode: video, pen / touch data and hub on one cable." },
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI video input (pen / touch data then needs the USB-C cable)." },
      { ...port("Mini DP In", "displayport", "input", "mini-displayport"), notes: "Mini DisplayPort video input." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB-C data port." },
      { ...port("USB-A", "usb", "output", "usb-a"), notes: "USB-A hub port." },
      { ...port("DC In", "power", "input", "barrel"), notes: "From the included AC adapter and 1.0 m cord; 85 W max." },
    ],
  },
  {
    id: "eaa3ee28-0eed-421a-87dc-729fa26857c9",
    deviceType: "charging-station",
    label: "Shure MXWNDX4",
    shortName: "MXWNDX4",
    manufacturer: "Shure", modelNumber: "MXWNDX4",
    referenceUrl: "https://www.dekom.com/manufacturers/shure/3%20%E2%80%93%C2%A0products/Shure%20MXW%20neXt%204%20&%20neXt%208/MXW%20neXt%20SpecSheet%20EN.pdf",
    searchTerms: ["mxwndx4", "mxw next", "charging dock", "networked charger", "dwav"],
    voltage: "USB-C, SBC10-USB45WPD",
    unitCost: 1114.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure MXW neXt networked 4-bay charging station for bodypack / handheld / boundary transmitters; dual 10/100 Ethernet with internal switch; powered by the SBC10-USB45WPD USB-C supply. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("BAY 1", "power", "output", "other"), notes: "Charging bay for an MXW neXt transmitter." },
      { ...port("BAY 2", "power", "output", "other") },
      { ...port("BAY 3", "power", "output", "other") },
      { ...port("BAY 4", "power", "output", "other") },
      { ...port("LAN 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100, internal switch: status to the access point / Shure software." },
      { ...port("LAN 2", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", notes: "10/100 through the internal switch." },
      { ...port("POWER (USB-C)", "power", "input", "usb-c"), notes: "SBC10-USB45WPD 45 W USB-C supply." },
    ],
  },
  {
    id: "6476ec14-6a9b-41cc-b2a5-9db425aadd42",
    deviceType: "audio-dsp",
    label: "Biamp TesiraFORTÉ X 1600",
    shortName: "TesiraFORTE X 1600",
    manufacturer: "Biamp", modelNumber: "TesiraFORTÉ X 1600",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_tesiraforte-x1600-dsp_nov25.pdf",
    searchTerms: ["tesiraforte x", "tesira", "biamp dsp", "meeting room dsp", "x 1600", "dwav"],
    widthMm: 206, heightMm: 37.3, depthMm: 206, weightKg: 0.86,
    powerDrawW: 150,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 6822.35,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp TesiraFORTÉ X 1600 meeting-room DSP: 2 mic/line in (48 V), 2 mic/line out, USB 2x2, 5 x 1G (4 with PoE+ 30 W), 4 GPIO, 16 AEC channels.
    // AVB, Dante (32x32) and AES67 at once; SIP VoIP. 206 x 37.3 x 206 mm, 0.86 kg, surface bracket included, RMX 100 rack shelf optional. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "Removable screw-down connector; mic / line, 0-66 dB gain, 48 V phantom." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "As input 1." },
      { ...port("MIC/LINE OUT 1", "analog-audio", "output", "phoenix"), notes: "Removable screw-down connector, mic / line level." },
      { ...port("MIC/LINE OUT 2", "analog-audio", "output", "phoenix"), notes: "As output 1." },
      { ...port("USB", "usb", "bidirectional", "usb-b"), notes: "USB 2.0 audio, 2x2 channels, 16 / 24-bit 48 kHz." },
      { ...port("LAN 1 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "1G, PoE+ source 802.3at Class 4 30 W - for Parle / TesiraCONNECT / EX devices. AVB." },
      { ...port("LAN 2 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 3 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 4 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 5", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1G, no PoE: control, SIP VoIP, AVB 128x128, Dante 32x32, AES67 to the building network." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 4, notes: "4-pin GPIO, 4 software-configurable channels." },
      { ...port("AC IN", "power", "input", "other"), notes: "100-240 V AC 50/60 Hz, < 150 W. Inlet type not printed in the data sheet." },
    ],
  },
  {
    id: "446105f2-b68d-4785-9223-c6763e962b6f",
    deviceType: "network-switch",
    label: "Biamp TesiraCONNECT TC-5",
    shortName: "TC-5",
    manufacturer: "Biamp", modelNumber: "TesiraCONNECT TC-5",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_tesiraconnect_tc-5.pdf",
    searchTerms: ["tesiraconnect", "tc-5", "biamp", "poe hub", "parle hub", "dwav"],
    widthMm: 147, heightMm: 28, depthMm: 147, weightKg: 0.68,
    powerDrawW: 132,
    voltage: "Ext. PSU 100-240 V AC",
    unitCost: 1575,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 120,
    dwavVerified: true,
    // Biamp TesiraCONNECT TC-5 room connection device: 5 x 1G RJ-45, four with PoE+ (802.3at Class 4, 30 W) for Tesira endpoints, 120 W total;
    // the fifth to the DSP or the next TC-5. External universal supply, < 132 W. 147 x 28 x 147 mm, 0.7 kg; wall, under-table, ceiling or credenza. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("PORT 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "1G, PoE+ source 802.3at Class 4 30 W; 120 W total budget." },
      { ...port("PORT 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("PORT 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("PORT 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("PORT 5 (DSP)", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "1G uplink to the TesiraFORTÉ X / Devio or the next TC-5 (daisy chain)." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "External universal power supply, 100-240 V AC; < 132 W incl. PoE." },
    ],
  },
  {
    id: "a1321d70-37fd-4bb0-85ed-90f8ffb37ecc",
    deviceType: "audio-dsp",
    label: "Biamp TesiraFORTÉ X 800",
    shortName: "TesiraFORTE X 800",
    manufacturer: "Biamp", modelNumber: "TesiraFORTÉ X 800",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_tesiraforte-x-800-dsp_nov25.pdf",
    searchTerms: ["tesiraforte x", "tesira", "biamp dsp", "meeting room dsp", "x 800", "dwav"],
    widthMm: 206, heightMm: 37.3, depthMm: 206, weightKg: 0.86,
    powerDrawW: 150,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 4572.31,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp TesiraFORTÉ X 800 meeting-room DSP: 2 mic/line in (48 V), 2 mic/line out, USB 2x2, 5 x 1G (4 with PoE+ 30 W), 4 GPIO, 8 AEC channels.
    // AVB, Dante (per Biamp) and AES67 at once; SIP VoIP. 206 x 37.3 x 206 mm, 0.86 kg, surface bracket included, RMX 100 rack shelf optional. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC/LINE IN 1", "analog-audio", "input", "phoenix"), notes: "Removable screw-down connector; mic / line, 0-66 dB gain, 48 V phantom." },
      { ...port("MIC/LINE IN 2", "analog-audio", "input", "phoenix"), notes: "As input 1." },
      { ...port("MIC/LINE OUT 1", "analog-audio", "output", "phoenix"), notes: "Removable screw-down connector, mic / line level." },
      { ...port("MIC/LINE OUT 2", "analog-audio", "output", "phoenix"), notes: "As output 1." },
      { ...port("USB", "usb", "bidirectional", "usb-b"), notes: "USB 2.0 audio, 2x2 channels, 16 / 24-bit 48 kHz." },
      { ...port("LAN 1 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "1G, PoE+ source 802.3at Class 4 30 W - for Parle / TesiraCONNECT / EX devices. AVB." },
      { ...port("LAN 2 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 3 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 4 (PoE+)", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "As LAN 1." },
      { ...port("LAN 5", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1G, no PoE: control, SIP VoIP, AVB, Dante, AES67 to the building network." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), channelCount: 4, notes: "4-pin GPIO, 4 software-configurable channels." },
      { ...port("AC IN", "power", "input", "other"), notes: "100-240 V AC 50/60 Hz, < 150 W. Inlet type not printed in the data sheet." },
    ],
  },
  {
    id: "7b17ceee-a05d-4f0d-92e4-6aa7cdebd774",
    deviceType: "audio-interface",
    label: "Biamp Tesira EX-UBT",
    shortName: "EX-UBT",
    manufacturer: "Biamp", modelNumber: "Tesira EX-UBT",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_tesira_ex-ubt_feb25.pdf",
    searchTerms: ["ex-ubt", "tesira expander", "usb bluetooth expander", "biamp", "dwav"],
    widthMm: 64, heightMm: 24, depthMm: 106, weightKg: 0.091,
    powerDrawW: 7,
    voltage: "PoE 802.3at Class 2",
    unitCost: 741.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp Tesira EX-UBT PoE AVB expander with USB 2.0 audio (USB-B) and Bluetooth. PoE Class 2, 7 W. 64 x 24 x 106 mm, 0.1 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("AVB / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 7, notes: "AVB audio and PoE power (802.3at Class 2, 7 W) on one Cat5e cable." },
      { ...port("USB", "usb", "bidirectional", "usb-b"), notes: "USB 2.0 audio to a PC." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Bluetooth audio." },
    ],
  },
  {
    id: "ea159f2d-e7fb-40df-90b8-454a05e0eee5",
    deviceType: "speaker",
    label: "Biamp Desono CM60DTD",
    shortName: "CM60DTD",
    manufacturer: "Biamp", modelNumber: "CM60DTD",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_desono_cm60dtd_sep23.pdf",
    searchTerms: ["cm60dtd", "desono", "biamp ceiling speaker", "ceiling speaker", "dwav"],
    widthMm: 258, heightMm: 157, depthMm: 258, weightKg: 3.992,
    unitCost: 180.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp Desono CM60DTD 6.5 in two-way thin-edge ceiling speaker with back can: 60 W @ 16 Ohm (240 W peak), taps 70 V 60/30/15/7.5/3.75, 100 V 60/30/15/7.5.
    // 150 deg conical; 86 dB 1W/1m; 110 dB peak. 258 mm dia x 157 mm deep, 232 mm cutout, 4.0 kg. Clamps 3-65 mm, 2 hang points, 3/4 in conduit knockout. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "phoenix"), notes: "4-way Euroblock with permanent pass-through. 16 Ohm direct or 70 / 100 V taps." },
      { ...port("LOOP", "speaker-level", "passthrough", "phoenix"), notes: "Pass-through on the same 4-way Euroblock." },
    ],
  },
  {
    id: "4c1b7410-66e6-47d7-a3c0-85a91aa4f4ca",
    deviceType: "wireless-mic-receiver",
    label: "Shure MXWAPX4 (Z10)",
    shortName: "MXWAPX4",
    manufacturer: "Shure", modelNumber: "MXWAPX4=-Z10",
    referenceUrl: "https://pubs.shure.com/view/guide/MXWneXt/en-US.pdf",
    searchTerms: ["mxwapx4", "mxw next", "microflex wireless", "access point", "dect", "dwav"],
    widthMm: 252.7, heightMm: 202.7, depthMm: 48.8, weightKg: 1.089,
    powerDrawW: 13,
    voltage: "PoE Class 3, 12.95 W",
    unitCost: 3453.4,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure Microflex Wireless neXt 4 access point transceiver, 1.9 GHz DECT (Z10), 4 channels, DSP, Dante; ceiling or wall.
    // Dual gigabit RJ45 (switched, split or redundant), PoE Class 3 12.95 W on Port 1. 252.7 x 202.7 x 48.8 mm, 1111 g. Verified 2026-12-15 against the Shure MXW neXt user guide.
    ports: [
      { ...port("RF", "rf", "bidirectional", "wireless"), notes: "1.9 GHz DECT to MXW neXt transmitters, 4 channels." },
      { ...port("LAN 1 (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "Gigabit, Dante and control; PoE Class 3, 12.95 W powers the unit." },
      { ...port("LAN 2", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "Gigabit, Dante; switched, split or redundant with LAN 1." },
      { ...port("ANALOG OUT", "analog-audio", "output", "phoenix"), notes: "3-pin block, balanced; line, aux or mic level." },
      { ...port("USB-C AUDIO", "usb", "bidirectional", "usb-c"), notes: "Locking USB-C, audio in and out." },
    ],
  },
  {
    id: "e4943828-dfe4-4f37-be83-7c5f61397ad1",
    deviceType: "display",
    label: "Samsung QM50C",
    shortName: "QM50C",
    manufacturer: "Samsung", modelNumber: "LH50QMCEBGCXGO (QM50C)",
    referenceUrl: "https://image-us.samsung.com/SamsungUS/samsung/us/tvs/decrypted/QMC-Crystal-UHD-Series-Leaflet.pdf",
    searchTerms: ["qm50c", "qmc", "samsung display", "50 inch display", "signage display", "dwav"],
    widthMm: 1124.1, heightMm: 644.8, depthMm: 28.5, weightKg: 11.793,
    powerDrawW: 132,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 1027.6,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Samsung QMC 50 in 4K commercial display. Physical, power and VESA as recorded 2026-10-21 (docs/specs/displays-2026-10-21.json).
    // Ports: the QMC family set (QM43C-QM98C share it; only the QM32C lacks DP) - Samsung QMC leaflet. Device type and ports added 2026-10-27.
    ports: [
      { ...port("DP In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2. Also the daisy-chain input for DP video-wall mode." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0" },
      { ...port("USB 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port: media playback, firmware, peripherals." },
      { ...port("USB 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 host port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "Stereo mini-jack line out. No analog audio input on this series." },
      { ...port("RS232C In", "serial", "input", "trs-eighth"), notes: "RS-232C on a 3.5 mm stereo jack; Samsung ships an RS232C (IN) gender adapter to DB9 in the box." },
      { ...port("RS232C Out", "serial", "output", "trs-eighth"), notes: "RS-232C loop-through to the next display (3.5 mm stereo jack)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", addressable: true, notes: "RJ45 for MagicINFO/SSSP, MDC control and firmware." },
      { ...port("Wi-Fi", "ethernet", "bidirectional", "wireless"), addressable: true, notes: "Built-in Wi-Fi 2.4/5 GHz dual band (SmartView+, network content)." },
      { ...port("Bluetooth", "bluetooth", "bidirectional", "wireless"), notes: "Built-in Bluetooth (SmartView+, BT audio)." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "AC 100-240 V 50/60 Hz, detachable IEC cord included. 132 W max / 84 W typical (Samsung AU / CA / DE sheets; US leaflet lists TBD)." },
    ],
  },
  {
    id: "23476b0a-ff26-4533-a547-3fb005a0e020",
    deviceType: "speaker",
    label: "Biamp Desono CM60DTD",
    shortName: "CM60DTD",
    manufacturer: "Biamp", modelNumber: "CM60DTD",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_desono_cm60dtd_sep23.pdf",
    searchTerms: ["cm60dtd", "desono", "biamp ceiling speaker", "ceiling speaker", "dwav"],
    widthMm: 258, heightMm: 157, depthMm: 258, weightKg: 3.992,
    unitCost: 180.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp Desono CM60DTD 6.5 in two-way thin-edge ceiling speaker with back can: 60 W @ 16 Ohm (240 W peak), taps 70 V 60/30/15/7.5/3.75, 100 V 60/30/15/7.5.
    // 150 deg conical; 86 dB 1W/1m; 110 dB peak. 258 mm dia x 157 mm deep, 232 mm cutout, 4.0 kg. Clamps 3-65 mm, 2 hang points, 3/4 in conduit knockout. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "phoenix"), notes: "4-way Euroblock with permanent pass-through. 16 Ohm direct or 70 / 100 V taps." },
      { ...port("LOOP", "speaker-level", "passthrough", "phoenix"), notes: "Pass-through on the same 4-way Euroblock." },
    ],
  },
  {
    id: "b14b0835-197d-4386-ad88-2ab169e5ec52",
    deviceType: "speaker",
    label: "Biamp Desono DX-IC6LP",
    shortName: "DX-IC6LP",
    manufacturer: "Biamp", modelNumber: "DX-IC6LP",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_desono_dx-ic6lp_may23.pdf",
    searchTerms: ["dx-ic6lp", "desono", "biamp ceiling speaker", "ceiling speaker", "dwav"],
    widthMm: 341, heightMm: 99, depthMm: 341, weightKg: 4.899,
    unitCost: 238,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Biamp Desono DX-IC6LP 6.5 in two-way low-profile high-efficiency ceiling speaker, white: 60 W @ 8 Ohm; 70 V 60/30/15/7.5/3.75, 100 V 60/30/15/7.5.
    // 145 deg conical; 87 dB; 109 dB peak (115 processed). 341 mm bezel x 99 mm deep, 310 mm cutout, 4.9 kg; 3 SpringLock clamps. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "phoenix"), notes: "4-position Euroblock. 8 Ohm direct or 70 / 100 V autoformer taps (loop-through not stated)." },
    ],
  },
  {
    id: "1b20228b-6c4c-46e8-b040-32ac66e1705c",
    deviceType: "wired-mic",
    label: "Shure MXW2X/BETA58 (Z10)",
    shortName: "MXW2X/BETA58",
    manufacturer: "Shure", modelNumber: "MXW2X/BETA58=-Z10",
    referenceUrl: "https://www.dekom.com/manufacturers/shure/3%20%E2%80%93%C2%A0products/Shure%20MXW%20neXt%204%20&%20neXt%208/MXW%20neXt%20SpecSheet%20EN.pdf",
    searchTerms: ["mxw2x", "beta58", "mxw next", "handheld", "microflex wireless", "dwav"],
    widthMm: 51, heightMm: 228.5, depthMm: 51, weightKg: 0.38,
    voltage: "SB908 Li-ion",
    unitCost: 846.4,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure MXW neXt handheld transmitter, BETA 58 cartridge, 1.9 GHz DECT. SB908 Li-ion, up to 39 h.
    // 228.5 x 51 x 51 mm, 0.38 kg with battery (0.33 without). EasySchematic has no transmitter type - recorded as Wired Mic. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("RF", "rf", "output", "wireless"), notes: "1.9 GHz DECT to an MXW neXt access point." },
      { ...port("CHARGE", "power", "input", "other"), notes: "Charging contacts for the MXWNDX dock; SB908 battery." },
    ],
  },
  {
    id: "826c1288-0521-4a88-9430-374cdd81824b",
    deviceType: "speaker",
    label: "Martin Audio Blackline Q15",
    shortName: "Q15",
    manufacturer: "Martin Audio", modelNumber: "Q15-B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/Q15datasheet.pdf",
    searchTerms: ["q15", "blacklineq", "blackline q15", "martin audio", "passive loudspeaker", "dwav"],
    widthMm: 420, heightMm: 695, depthMm: 400, weightKg: 33.8,
    unitCost: 1336.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio BlacklineQ Q15: passive two-way, 15 in LF + 1 in compression driver, symmetrical multi-angle plywood, black textured paint.
    // 800 W AES / 3200 W peak, 8 Ohm, 127 dB continuous / 133 dB peak (139 dB crest factor 4). 51 Hz - 17 kHz +/-3 dB. Dispersion 70-90 x 50 deg.
    // 18 x M8 inserts, 6 x M8 for wall bracket; 2 pocket handles; pole-mount socket. 420 x 695 x 400 mm, 33.8 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4, pins 1+ / 1-." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "NL4 link, 1+/1- to 1+/1-." },
    ],
  },
  {
    id: "886d2f77-cd63-44d1-94d9-b00c4075b6cb",
    deviceType: "speaker",
    label: "Martin Audio Blackline Q44",
    shortName: "Q44",
    manufacturer: "Martin Audio", modelNumber: "Q44-B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/Q44datasheet.pdf",
    searchTerms: ["q44", "blacklineq", "blackline q44", "martin audio", "passive loudspeaker", "dwav"],
    widthMm: 150, heightMm: 800, depthMm: 187, weightKg: 7.5,
    unitCost: 498.46,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio BlacklineQ Q44: passive two-way, 4 x 4 in LF + 1 in compression driver, symmetrical multi-angle plywood, black textured paint.
    // 200 W AES / 800 W peak, 8 Ohm, 113 dB continuous / 119 dB peak (125 dB crest factor 4). 82 Hz - 17 kHz +/-3 dB. Dispersion 100-120 x 40 deg.
    // 3 x M8 + 1 x M6 inserts, 4 x M6 for wall bracket; pocket handle; pole-mount socket. 150 x 800 x 187 mm, 7.5 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4, pins 1+ / 1-." },
    ],
  },
  {
    id: "7beb4080-18f3-4ccf-9286-e25311573087",
    deviceType: "speaker",
    label: "Martin Audio Blackline Q12",
    shortName: "Q12",
    manufacturer: "Martin Audio", modelNumber: "Q12-B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/Q12datasheet.pdf",
    searchTerms: ["q12", "blacklineq", "blackline q12", "martin audio", "passive loudspeaker", "dwav"],
    widthMm: 358, heightMm: 600, depthMm: 321, weightKg: 18.4,
    unitCost: 891,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio BlacklineQ Q12: passive two-way, 12 in LF + 1 in compression driver, symmetrical multi-angle plywood, black textured paint.
    // 300 W AES / 1200 W peak, 8 Ohm, 96.5 dB, 121 dB continuous / 127 dB peak (133 dB crest factor 4). 56 Hz - 17 kHz +/-3 dB. Dispersion 90-110 x 50 deg (user-rotatable differential dispersion horn). Crossover 2.7 kHz passive.
    // 16 x M8 inserts, 6 x M8 for wall bracket; bar handle; pole-mount socket. 358 x 600 x 321 mm, 18.4 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4, pins 1+ / 1-." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "NL4 link, 1+/1- to 1+/1- and 2+/2- to 2+/2- (parallel through)." },
    ],
  },
  {
    id: "1ed4a756-171c-4807-8485-101197e980f1",
    deviceType: "speaker",
    label: "Martin Audio Blackline Q8",
    shortName: "Q8",
    manufacturer: "Martin Audio", modelNumber: "Q8-B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/Q8datasheet.pdf",
    searchTerms: ["q8", "blacklineq", "blackline q8", "martin audio", "passive loudspeaker", "dwav"],
    widthMm: 236, heightMm: 500, depthMm: 250, weightKg: 10.1,
    unitCost: 607.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio BlacklineQ Q8: passive two-way, 8 in LF + 1 in compression driver, symmetrical multi-angle plywood, black textured paint.
    // 200 W AES / 800 W peak, 8 Ohm, 92 dB, 115 dB continuous / 121 dB peak (127 dB crest factor 4). 67 Hz - 17 kHz +/-3 dB. Dispersion 90-110 x 50 deg (user-rotatable differential dispersion horn). Crossover 3 kHz passive.
    // 15 x M8 inserts, 6 x M6 for wall bracket; pocket handle; pole-mount socket. 236 x 500 x 250 mm, 10.1 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4, pins 1+ / 1-." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "NL4 link, 1+/1- to 1+/1- and 2+/2- to 2+/2- (parallel through)." },
    ],
  },
  {
    id: "fd9d1335-ef21-415b-b944-04e9ee3786ca",
    deviceType: "speaker",
    label: "Martin Audio Blackline Q10",
    shortName: "Q10",
    manufacturer: "Martin Audio", modelNumber: "Q10-B",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/Q10datasheet.pdf",
    searchTerms: ["q10", "blacklineq", "blackline q10", "martin audio", "passive loudspeaker", "dwav"],
    widthMm: 300, heightMm: 545, depthMm: 310, weightKg: 15.3,
    unitCost: 769.5,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio BlacklineQ Q10: passive two-way, 10 in LF + 1 in compression driver, symmetrical multi-angle plywood, black textured paint.
    // 250 W AES / 1000 W peak, 8 Ohm, 95 dB, 119 dB continuous / 125 dB peak (131 dB crest factor 4). 63 Hz - 17 kHz +/-3 dB. Dispersion 90-110 x 50 deg (user-rotatable differential dispersion horn). Crossover 3 kHz passive.
    // 15 x M8 inserts, 6 x M8 for wall bracket; bar handle; pole-mount socket. 300 x 545 x 310 mm, 15.3 kg. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4, pins 1+ / 1-." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "NL4 link, 1+/1- to 1+/1- and 2+/2- to 2+/2- (parallel through)." },
    ],
  },
  {
    id: "8a4c3ec6-9e53-4f66-91cc-bbdd95b64dc5",
    deviceType: "network-switch",
    label: "Netgear M4250-26G4XF-PoE+",
    shortName: "M4250-26G4XF-PoE+",
    manufacturer: "Netgear", modelNumber: "M4250-26G4XF-PoE+ (GSM4230PX)",
    referenceUrl: "https://www.netgear.com/ae/business/wired/switches/fully-managed/gsm4230px/",
    searchTerms: ["m4250", "av line switch", "netgear av", "dante switch", "m4250-26g4xf-poe+", "dwav"],
    widthMm: 440, heightMm: 43.2, depthMm: 400, weightKg: 5.45,
    powerDrawW: 614,
    voltage: "AC 100-240 V, internal PSU",
    unitCost: 2389.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 480,
    dwavVerified: true,
    // Netgear AV Line M4250-26G4XF-PoE+, 1U rackmount (standard and recessed ears included).
    // 24 x 1G PoE+ (480 W), 2 x 1G, 4 x SFP+; rear OOB, RJ45 and USB-C console; front USB-A.
    // Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Port 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 480 W budget shared." },
      { ...port("Port 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 5 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 6 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 7 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 8 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 9 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 10 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 11 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 12 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 13 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 14 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 15 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 16 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 17 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 18 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 19 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 20 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 21 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 22 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 23 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 24 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 25", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "1G BASE-T, no PoE." },
      { ...port("Port 26", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G" },
      { ...port("Port 27 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G", notes: "10G SFP+ uplink; transceiver sold separately." },
      { ...port("Port 28 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 29 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 30 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1G out-of-band management port." },
      { ...port("Console (RJ45)", "serial", "bidirectional", "rj45"), notes: "Rear RS-232 console on RJ45." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Rear USB-C console." },
      { ...port("USB", "usb", "bidirectional", "usb-a"), notes: "Front USB-A (storage)." },
      { ...port("AC IN", "power", "input", "iec"), notes: "Internal supply, fixed C14 inlet with on/off switch; power cord included. 614 W max with PoE, 46.8 W without (Netgear labels the row TBD)." },
    ],
  },
  {
    id: "102a62bc-6a08-4e53-8fa8-1d6317552ce2",
    deviceType: "wired-mic",
    label: "Shure WL184m (black, TA4F)",
    shortName: "WL184m",
    manufacturer: "Shure", modelNumber: "WL184MB/S-TQG",
    referenceUrl: "https://www.shure.com/en-US/products/microphones/wl184",
    searchTerms: ["wl184", "lavalier", "supercardioid lavalier", "shure", "dwav"],
    widthMm: 12.7, heightMm: 13.6, depthMm: 12.7,
    unitCost: 151.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure WL184m low-profile supercardioid condenser lavalier, black, TA4F (TQG) for Shure body-packs. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("OUTPUT", "analog-audio", "output", "other"), notes: "TA4F (TQG) 4-pin mini connector, for QLXD1 and other Shure body-packs." },
    ],
  },
  {
    id: "457f1922-3bda-4fd5-8b81-81e7e91987a9",
    deviceType: "wireless-mic-receiver",
    label: "Shure QLXD4 (G50)",
    shortName: "QLXD4",
    manufacturer: "Shure", modelNumber: "QLXD4=-G50",
    referenceUrl: "https://www.prozic.com/www2/media/files/Q/L/553377.pdf",
    searchTerms: ["qlxd4", "qlx-d", "shure wireless", "wireless receiver", "g50", "dwav"],
    widthMm: 197, heightMm: 41, depthMm: 151, weightKg: 0.777,
    powerDrawW: 4.8,
    voltage: "12 V DC 0.4 A, ext. supply",
    unitCost: 795,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure QLX-D single-channel digital wireless receiver, G50 band (470-534 MHz), half-rack.
    // 41 x 197 x 151 mm, 777 g without antennas. 12 V DC 0.4 A from the external supply. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("ANTENNA A", "rf", "input", "bnc"), notes: "BNC antenna input (diversity A)." },
      { ...port("ANTENNA B", "rf", "input", "bnc"), notes: "BNC antenna input (diversity B)." },
      { ...port("XLR OUT", "analog-audio", "output", "xlr-3"), notes: "Balanced XLR output, mic / line." },
      { ...port("1/4 OUT", "analog-audio", "output", "trs-quarter"), notes: "6.35 mm output." },
      { ...port("NETWORK", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Single-port 10/100 Ethernet: control, Wireless Workbench, frequency coordination." },
      { ...port("DC IN", "power", "input", "barrel"), notes: "12 V DC 0.4 A, external supply, tip positive." },
    ],
  },
  {
    id: "15624977-c21a-4995-9185-487e4a7ab5e0",
    deviceType: "network-switch",
    label: "Netgear M4250-40G8XF-PoE+",
    shortName: "M4250-40G8XF-PoE+",
    manufacturer: "Netgear", modelNumber: "M4250-40G8XF-PoE+ (GSM4248PX)",
    referenceUrl: "https://www.netgear.com/business/wired/switches/fully-managed/gsm4248px/",
    searchTerms: ["m4250", "av line switch", "netgear av", "dante switch", "m4250-40g8xf-poe+", "dwav"],
    widthMm: 440, heightMm: 43.2, depthMm: 400, weightKg: 6.31,
    powerDrawW: 1197,
    voltage: "AC 100-240 V, internal PSU",
    unitCost: 3759.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 960,
    dwavVerified: true,
    // Netgear AV Line M4250-40G8XF-PoE+, 1U rackmount (standard and recessed ears included).
    // 40 x 1G PoE+ (960 W), 8 x SFP+; rear OOB, RJ45 and USB-C console; front USB-A.
    // Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Port 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 960 W budget shared." },
      { ...port("Port 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 5 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 6 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 7 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 8 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 9 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 10 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 11 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 12 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 13 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 14 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 15 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 16 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 17 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 18 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 19 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 20 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 21 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 22 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 23 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 24 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 25 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 26 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 27 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 28 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 29 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 30 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 31 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 32 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 33 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 34 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 35 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 36 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 37 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 38 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 39 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 40 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G" },
      { ...port("Port 41 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G", notes: "10G SFP+ uplink; transceiver sold separately." },
      { ...port("Port 42 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 43 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 44 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 45 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 46 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 47 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("Port 48 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G" },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1G out-of-band management port." },
      { ...port("Console (RJ45)", "serial", "bidirectional", "rj45"), notes: "Rear RS-232 console on RJ45." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Rear USB-C console." },
      { ...port("USB", "usb", "bidirectional", "usb-a"), notes: "Front USB-A (storage)." },
      { ...port("AC IN", "power", "input", "iec"), notes: "Internal supply, fixed C14 inlet with on/off switch; power cord included. 1197 W max with PoE, 89.2 W without." },
    ],
  },
  {
    id: "e7340808-2407-43b4-bf17-f9d0acd53e06",
    deviceType: "wired-mic",
    label: "Shure QLXD2/SM58 (G50)",
    shortName: "QLXD2/SM58",
    manufacturer: "Shure", modelNumber: "QLXD2/SM58=-G50",
    referenceUrl: "https://www.prozic.com/www2/media/files/Q/L/553377.pdf",
    searchTerms: ["qlxd2", "sm58", "qlx-d", "handheld transmitter", "shure wireless", "dwav"],
    widthMm: 51, heightMm: 256, depthMm: 51, weightKg: 0.347,
    voltage: "2 x AA or SB900 Li-ion",
    unitCost: 538,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure QLX-D handheld transmitter with SM58 head, G50. SB900 (up to 10 h) or 2 x AA (up to 9 h).
    // 256 mm x 51 mm dia, 347 g without batteries (both depend on the cartridge). EasySchematic has no transmitter type - recorded as Wired Mic. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("RF OUT", "rf", "output", "wireless"), notes: "UHF G50 band, 1 or 10 mW, to a QLXD4." },
    ],
  },
  {
    id: "db5cab0d-495c-49d2-b9a7-fa6dcbbfdd5d",
    deviceType: "speaker",
    label: "Martin Audio SX218 Subwoofer",
    shortName: "SX218",
    manufacturer: "Martin Audio", modelNumber: "SX218-W",
    referenceUrl: "https://martin-audio.com/downloads/datasheets/SX218datasheet.pdf",
    searchTerms: ["sx218", "subwoofer", "2x18", "martin audio", "sx218-w", "dwav"],
    widthMm: 1093, heightMm: 537, depthMm: 792, weightKg: 98.5,
    unitCost: 4200,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Martin Audio SX218: passive dual 18 in subwoofer, polyurea-coated enclosure, perforated Zintec grille. DWAV code SX218-W is the white version.
    // 2000 W AES (1000 W AES per driver) / 8000 W peak, 2 x 8 Ohm (each driver on its own NL4 pair), 105 dB, 144 dB peak at 1 m. 35 - 150 Hz +/-3 dB, -10 dB @ 30 Hz.
    // 1093 x 537 x 792 mm incl. skids (920 mm deep with castors), 98.5 kg without castors / 102 kg with. Accessories SX218FKIT, SX218GRID. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4: LF1 on 1+/1-, LF2 on 2+/2- (8 Ohm each)." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "NL4 link, same pinout as the input (parallel through)." },
    ],
  },
  {
    id: "741c2df9-90cb-4f7c-93bb-d329579078dc",
    deviceType: "wired-mic",
    label: "Shure QLXD1 (G50)",
    shortName: "QLXD1",
    manufacturer: "Shure", modelNumber: "QLXD1=-G50",
    referenceUrl: "https://www.prozic.com/www2/media/files/Q/L/553377.pdf",
    searchTerms: ["qlxd1", "qlx-d", "bodypack transmitter", "shure wireless", "dwav"],
    widthMm: 65, heightMm: 86, depthMm: 23, weightKg: 0.138,
    voltage: "2 x AA or SB900 Li-ion",
    unitCost: 439,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Shure QLX-D bodypack transmitter, G50. 1 / 10 mW. SB900 rechargeable (up to 10 h) or 2 x AA (up to 9 h).
    // 86 x 65 x 23 mm without antenna, 138 g without batteries. EasySchematic has no transmitter type - recorded as Wired Mic. Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("MIC / INST IN", "analog-audio", "input", "other"), notes: "4-pin mini input for lavalier / headset / instrument (TQG); connector not printed on the sheet." },
      { ...port("RF OUT", "rf", "output", "wireless"), notes: "UHF G50 band, 1 or 10 mW, to a QLXD4." },
    ],
  },
  {
    id: "4db7ab4e-fa6b-4c16-9560-9a33550bf4d8",
    deviceType: "network-switch",
    label: "Netgear M4250-10G2XF-PoE+",
    shortName: "M4250-10G2XF-PoE+",
    manufacturer: "Netgear", modelNumber: "M4250-10G2XF-PoE+ (GSM4212PX)",
    referenceUrl: "https://www.netgear.com/business/wired/switches/fully-managed/gsm4212px/",
    searchTerms: ["m4250", "av line switch", "netgear av", "dante switch", "m4250-10g2xf-poe+", "dwav"],
    widthMm: 440, heightMm: 43.2, depthMm: 200, weightKg: 2.9,
    powerDrawW: 306.4,
    voltage: "AC 100-240 V, internal PSU",
    unitCost: 1079.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 240,
    dwavVerified: true,
    // Netgear AV Line M4250-10G2XF-PoE+, 1U rackmount (standard and recessed ears included).
    // 8 x 1G PoE+ (240 W), 2 x 1G, 2 x SFP+; rear OOB, RJ45 and USB-C console; front USB-A.
    // Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Port 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 5 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 6 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 7 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 8 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, PoE+ 802.3at source up to 30 W; 240 W budget shared." },
      { ...port("Port 9", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "1G BASE-T, no PoE." },
      { ...port("Port 10", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "1G BASE-T, no PoE." },
      { ...port("Port 11 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G", notes: "10G SFP+ uplink; transceiver sold separately." },
      { ...port("Port 12 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G", notes: "10G SFP+ uplink; transceiver sold separately." },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1G out-of-band management port." },
      { ...port("Console (RJ45)", "serial", "bidirectional", "rj45"), notes: "Rear RS-232 console on RJ45." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Rear USB-C console." },
      { ...port("USB", "usb", "bidirectional", "usb-a"), notes: "Front USB-A (storage)." },
      { ...port("AC IN", "power", "input", "iec"), notes: "Internal supply, fixed C14 inlet with on/off switch; power cord included. 306.4 W max with PoE, 25 W without." },
    ],
  },
  {
    id: "d8c81a68-025c-452c-a959-e9b65575bf14",
    deviceType: "network-switch",
    label: "Netgear M4250-12M2XF",
    shortName: "M4250-12M2XF",
    manufacturer: "Netgear", modelNumber: "M4250-12M2XF (MSM4214X)",
    referenceUrl: "https://www.netgear.com/business/wired/switches/fully-managed/msm4214x/",
    searchTerms: ["m4250", "av line switch", "netgear av", "dante switch", "m4250-12m2xf", "dwav"],
    widthMm: 440, heightMm: 43.2, depthMm: 100, weightKg: 1.745,
    powerDrawW: 37.9,
    voltage: "AC 100-240 V, internal PSU",
    unitCost: 1169.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 0,
    dwavVerified: true,
    // Netgear AV Line M4250-12M2XF, 1U rackmount (standard and recessed ears included).
    // 12 x 2.5G multi-gig (no PoE), 2 x SFP+; rear OOB, RJ45 and USB-C console; front USB-A.
    // Verified 2026-10-27 against the maker documents listed in sources.
    ports: [
      { ...port("Port 1", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 2", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 3", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 4", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 5", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 6", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 7", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 8", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 9", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 10", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 11", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 12", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "2.5G", notes: "100M / 1G / 2.5G BASE-T, no PoE." },
      { ...port("Port 13 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G", notes: "10G SFP+ uplink; transceiver sold separately." },
      { ...port("Port 14 (SFP+)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "10G", notes: "10G SFP+ uplink; transceiver sold separately." },
      { ...port("OOB", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1G out-of-band management port." },
      { ...port("Console (RJ45)", "serial", "bidirectional", "rj45"), notes: "Rear RS-232 console on RJ45." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Rear USB-C console." },
      { ...port("USB", "usb", "bidirectional", "usb-a"), notes: "Front USB-A (storage)." },
      { ...port("AC IN", "power", "input", "iec"), notes: "Internal supply, fixed C14 inlet with on/off switch; power cord included. 37.9 W full load, 14.1 W standby." },
    ],
  },
  {
    id: "fa90de26-b198-4f11-9b2c-db52d64e27b2",
    deviceType: "speaker",
    label: "Q-SYS AD-S12 (White)",
    manufacturer: "QSC", modelNumber: "AD-S12-WH",
    referenceUrl: "https://jp.qsys.com/resource-files/productresources/spk/ad/ad-s12/q_spk_ads_12_specs.pdf",
    searchTerms: ["ad-s12-wh", "qsc", "speaker", "dwav"],
    widthMm: 354, heightMm: 594, depthMm: 323, weightKg: 15.966,
    unitCost: 1000.35,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Same numbers and ports as the CRM Products record (enriched 2026-10).
    ports: [
      { ...port("INPUT", "speaker-level", "input", "phoenix"), notes: "Euroblock in the sealed input panel, under the weather cup." },
      { ...port("LINK", "speaker-level", "output", "phoenix"), notes: "Parallel output terminals on the same Euroblock." },
    ],
  },
  {
    id: "bd54a093-21fb-4496-bf7e-9b483e3a38f2",
    deviceType: "speaker",
    label: "QSC PL-CA12",
    manufacturer: "QSC", modelNumber: "PL-CA12",
    referenceUrl: "https://in.qsc.com/resource-files/productresources/spk/pl/pl-ca/q_spk_pl-ca12_specsheet.pdf",
    searchTerms: ["pl-ca12", "qsc", "speaker", "dwav"],
    widthMm: 400, heightMm: 597, depthMm: 350.4, weightKg: 19.958,
    unitCost: 1923.75,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Same numbers and ports as the CRM Products record (enriched 2026-10).
    ports: [
      { ...port("INPUT", "speaker-level", "input", "speakon"), notes: "NL4, up to 10 AWG. A 4-pole locking Euroblock (up to 8 AWG, under an IP65 plate) is wired in parallel. Passive or bi-amp." },
      { ...port("LINK", "speaker-level", "output", "speakon"), notes: "Second NL4, parallel with the input." },
    ],
  },
  {
    id: "985f90f3-371c-4218-928c-de83e3c114a3",
    deviceType: "speaker",
    label: "Q-SYS AD-S10T (White)",
    manufacturer: "QSC", modelNumber: "AD-S10T-WH",
    referenceUrl: "https://in.qsc.com/resource-files/productresources/spk/ad/ad-s10t/q_spk_ads_10t_specs.pdf",
    searchTerms: ["ad-s10t-wh", "qsc", "speaker", "dwav"],
    widthMm: 318, heightMm: 516, depthMm: 298, weightKg: 15.014,
    unitCost: 839.79,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Same numbers and ports as the CRM Products record (enriched 2026-10).
    ports: [
      { ...port("INPUT", "speaker-level", "input", "phoenix"), notes: "Euroblock under the weather cup. Tap selector 70 V 100/50/25/12.5 W, 100 V 100/50/25 W, or 8 Ohm bypass." },
      { ...port("LINK", "speaker-level", "output", "phoenix"), notes: "Parallel output terminals on the same Euroblock." },
    ],
  },
  {
    id: "25c58262-f593-44d2-b585-a6699e784121",
    deviceType: "speaker",
    label: "QSC CP8",
    manufacturer: "QSC", modelNumber: "CP8",
    referenceUrl: "https://in.qsc.com/live-sound/products/loudspeakers/powered-loudspeakers/cp-series/cp8/?L=8",
    searchTerms: ["cp8", "qsc", "speaker", "dwav"],
    widthMm: 273, heightMm: 411, depthMm: 256, weightKg: 9.525,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 560.55,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Same numbers and ports as the CRM Products record (enriched 2026-10).
    ports: [
      { ...port("LINE IN", "analog-audio", "input", "combo-xlr-trs"), notes: "Locking XLR / 1/4 in combo, line level." },
      { ...port("MIC/LINE IN", "analog-audio", "input", "combo-xlr-trs"), notes: "Locking XLR / 1/4 in combo, mic or line." },
      { ...port("AUX IN", "analog-audio", "input", "trs-eighth"), notes: "3.5 mm TRS stereo." },
      { ...port("MIX OUT", "analog-audio", "output", "xlr-3"), notes: "XLR male, mix of the inputs." },
      { ...port("AC IN", "power", "input", "iec"), notes: "100-240 VAC, 50/60 Hz." },
    ],
  },
  {
    id: "fb0e8896-34e0-41df-ab1a-5457e6df6fec",
    deviceType: "display",
    label: "Sony FW-65BZ40P",
    shortName: "FW-65BZ40P",
    manufacturer: "Sony", modelNumber: "FW-65BZ40P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/fa09890823c5440faa7bbf5b58f8bdac/sony-bravia-fw-55bz40p-display-data-sheet-1",
    searchTerms: ["fw-65bz40p", "65bz40p", "pro bravia", "bravia bz40p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1459, heightMm: 834, depthMm: 47, weightKg: 23.405,
    powerDrawW: 172,
    unitCost: 2270,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-65BZ40P, 65 in 4K professional display, 24/7. 1459 x 834 x 47 mm set without stand, 23.4 kg.
    // Rated power 172 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "50dd485b-bcc1-4859-adf3-13c923803dd7",
    deviceType: "tv",
    label: "Samsung The Frame 98 (QN98LS03HE)",
    shortName: "QN98LS03HE",
    manufacturer: "Samsung", modelNumber: "QN98LS03HEFXZA",
    referenceUrl: "https://static.pcrichard.com/docs/QN98LS03HE_Specifications-Sheet_01.pdf",
    searchTerms: ["qn98ls03he", "qn98ls03hefxza", "the frame 98", "samsung frame tv", "ls03he", "98 inch frame", "dwav"],
    widthMm: 2195, heightMm: 1250.3, depthMm: 30.9, weightKg: 56.382,
    voltage: "AC 110-120 V, 50/60 Hz",
    unitCost: 4499.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Samsung The Frame LS03HE 98 in (QN98LS03HEFXZA, 2026). TV without stand 86.4 x 49.2 x 1.2 in, 124.3 lb. VESA 600 x 400 (Slim Fit Wall Mount included).
    // AC 110-120 V 50/60 Hz, standby 0.5 W. 4x HDMI (4K144), 2x USB-A, LAN, optical digital audio out. One Connect box is wireless. Sheet read 2026-12-15.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "4K 144 Hz." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "4K 144 Hz." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "4K 144 Hz." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "4K 144 Hz. Sheet lists HDMI audio return channel eARC; port number not stated." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "Two USB-A ports." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "Two USB-A ports." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "LAN port ('Ethernet (LAN): Yes'); speed not published." },
      { ...port("Digital Audio Out (Optical)", "spdif", "output", "toslink"), notes: "Optical digital audio out." },
    ],
  },
  {
    id: "1c7fb55e-94f3-43c3-ae75-ad7ae249528c",
    deviceType: "display",
    label: "Sony FW-85BZ30P",
    shortName: "FW-85BZ30P",
    manufacturer: "Sony", modelNumber: "FW-85BZ30P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/5d95ae116b584f78aa8549de0d87e81e/sony-bravia-fw-75bz30p-display-data-sheet-1",
    searchTerms: ["fw-85bz30p", "85bz30p", "pro bravia", "bravia bz30p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1910, heightMm: 1091, depthMm: 73, weightKg: 41.504,
    powerDrawW: 255,
    unitCost: 3633.97,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-85BZ30P, 85 in 4K professional display, 24/7. 1910 x 1091 x 73 mm set without stand, 41.5 kg.
    // Rated power 255 W, standby 0.5 W. VESA 400 x 400 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "218bd271-ec33-469e-a6e8-f7b95c27237f",
    deviceType: "display",
    label: "Sony FW-55BZ40P",
    shortName: "FW-55BZ40P",
    manufacturer: "Sony", modelNumber: "FW-55BZ40P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/fa09890823c5440faa7bbf5b58f8bdac/sony-bravia-fw-55bz40p-display-data-sheet-1",
    searchTerms: ["fw-55bz40p", "55bz40p", "pro bravia", "bravia bz40p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1240, heightMm: 711, depthMm: 47, weightKg: 17.599,
    powerDrawW: 138,
    unitCost: 1552.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-55BZ40P, 55 in 4K professional display, 24/7. 1240 x 711 x 47 mm set without stand, 17.6 kg.
    // Rated power 138 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "2f381aad-7091-451d-815c-7d129200b5ba",
    deviceType: "display",
    label: "Sony FW-75BZ30P",
    shortName: "FW-75BZ30P",
    manufacturer: "Sony", modelNumber: "FW-75BZ30P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/5d95ae116b584f78aa8549de0d87e81e/sony-bravia-fw-75bz30p-display-data-sheet-1",
    searchTerms: ["fw-75bz30p", "75bz30p", "pro bravia", "bravia bz30p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1684, heightMm: 962, depthMm: 72, weightKg: 29.211,
    powerDrawW: 204,
    unitCost: 2936.7,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-75BZ30P, 75 in 4K professional display, 24/7. 1684 x 962 x 72 mm set without stand, 29.2 kg.
    // Rated power 204 W, standby 0.5 W. VESA 400 x 400 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "6956186a-7259-4775-81d5-936a2b97dd26",
    deviceType: "display",
    label: "Sony FW-50BZ30P",
    shortName: "FW-50BZ30P",
    manufacturer: "Sony", modelNumber: "FW-50BZ30P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/5d95ae116b584f78aa8549de0d87e81e/sony-bravia-fw-75bz30p-display-data-sheet-1",
    searchTerms: ["fw-50bz30p", "50bz30p", "pro bravia", "bravia bz30p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1126, heightMm: 647, depthMm: 47, weightKg: 11.521,
    powerDrawW: 115,
    unitCost: 1041.84,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-50BZ30P, 50 in 4K professional display, 24/7. 1126 x 647 x 47 mm set without stand, 11.5 kg.
    // Rated power 115 W, standby 0.5 W. VESA 200 x 200 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "4aae131b-2978-4b4e-a9ee-88f0fe726b2a",
    deviceType: "display",
    label: "Sony FW-55BZ30L",
    shortName: "FW-55BZ30L",
    manufacturer: "Sony", modelNumber: "FW-55BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-55bz30l", "55bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 1243, heightMm: 721, depthMm: 71, weightKg: 15.694,
    powerDrawW: 202,
    unitCost: 1076.44,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-55BZ30L, 55 in 4K professional display, 24/7. 1243 x 721 x 71 mm set without stand, 15.7 kg.
    // Rated power 202 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "50ccad15-3f44-4e29-8484-8192eec61627",
    deviceType: "display",
    label: "Sony FW-65BZ30L",
    shortName: "FW-65BZ30L",
    manufacturer: "Sony", modelNumber: "FW-65BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-65bz30l", "65bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 1462, heightMm: 842, depthMm: 71, weightKg: 21.183,
    powerDrawW: 230,
    unitCost: 1338.05,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-65BZ30L, 65 in 4K professional display, 24/7. 1462 x 842 x 71 mm set without stand, 21.2 kg.
    // Rated power 230 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "c15977d8-7f6d-424f-9f9f-777e92c3fc28",
    deviceType: "display",
    label: "Sony FW-43BZ30P",
    shortName: "FW-43BZ30P",
    manufacturer: "Sony", modelNumber: "FW-43BZ30P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/5d95ae116b584f78aa8549de0d87e81e/sony-bravia-fw-75bz30p-display-data-sheet-1",
    searchTerms: ["fw-43bz30p", "43bz30p", "pro bravia", "bravia bz30p", "sony professional display", "sony signage", "dwav"],
    widthMm: 972, heightMm: 560, depthMm: 47, weightKg: 8.936,
    powerDrawW: 84,
    unitCost: 932.8,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-43BZ30P, 43 in 4K professional display, 24/7. 972 x 560 x 47 mm set without stand, 8.9 kg.
    // Rated power 84 W, standby 0.5 W. VESA 200 x 200 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "fcad7111-7b58-4712-bdd7-7b4e6a124ae4",
    deviceType: "display",
    label: "Sony FW-43BZ30L",
    shortName: "FW-43BZ30L",
    manufacturer: "Sony", modelNumber: "FW-43BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-43bz30l", "43bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 972, heightMm: 567, depthMm: 70, weightKg: 10.024,
    powerDrawW: 103,
    unitCost: 733.82,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-43BZ30L, 43 in 4K professional display, 24/7. 972 x 567 x 70 mm set without stand, 10.0 kg.
    // Rated power 103 W, standby 0.5 W. VESA 200 x 200 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "53d6138a-8c12-4c7e-88ef-e19a98fbde3b",
    deviceType: "display",
    label: "Sony FW-98BZ53L",
    shortName: "FW-98BZ53L",
    manufacturer: "Sony", modelNumber: "FW-98BZ53L",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/fa09890823c5440faa7bbf5b58f8bdac/sony-bravia-fw-55bz40p-display-data-sheet-1",
    searchTerms: ["fw-98bz53l", "98bz53l", "pro bravia", "bz53l", "sony 98 inch professional display", "sony signage", "dwav"],
    widthMm: 2199, heightMm: 1255, depthMm: 85, weightKg: 67.177,
    powerDrawW: 505,
    unitCost: 10301.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-98BZ53L, 98 in 4K flagship professional display (Deep Black Non-Glare), 24/7. 2199 x 1255 x 85 mm, 67.2 kg (148.1 lb).
    // Rated power 505 W, standby 0.5 W. VESA 600 x 400 mm. 4x HDMI, composite in, analog audio in, optical-type digital audio out, headphone out, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "ff83b334-e17c-4e34-93d0-63f7ed22742b",
    deviceType: "display",
    label: "Sony FW-65BZ30P",
    shortName: "FW-65BZ30P",
    manufacturer: "Sony", modelNumber: "FW-65BZ30P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/5d95ae116b584f78aa8549de0d87e81e/sony-bravia-fw-75bz30p-display-data-sheet-1",
    searchTerms: ["fw-65bz30p", "65bz30p", "pro bravia", "bravia bz30p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1459, heightMm: 834, depthMm: 47, weightKg: 22.997,
    powerDrawW: 148,
    unitCost: 1502.8,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-65BZ30P, 65 in 4K professional display, 24/7. 1459 x 834 x 47 mm set without stand, 23.0 kg.
    // Rated power 148 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "8594ed87-cf47-4bf6-bac6-409d190de8b3",
    deviceType: "display",
    label: "Sony FW-55BZ30P",
    shortName: "FW-55BZ30P",
    manufacturer: "Sony", modelNumber: "FW-55BZ30P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/5d95ae116b584f78aa8549de0d87e81e/sony-bravia-fw-75bz30p-display-data-sheet-1",
    searchTerms: ["fw-55bz30p", "55bz30p", "pro bravia", "bravia bz30p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1240, heightMm: 711, depthMm: 47, weightKg: 17.327,
    powerDrawW: 123,
    unitCost: 1237.6,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-55BZ30P, 55 in 4K professional display, 24/7. 1240 x 711 x 47 mm set without stand, 17.3 kg.
    // Rated power 123 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "77612330-18a8-4160-8aff-b48a123946c5",
    deviceType: "display",
    label: "Newline Q Pro 86 (TT-8624QP)",
    shortName: "TT-8624QP",
    manufacturer: "Newline Interactive", modelNumber: "TT-8624QP",
    referenceUrl: "https://newline-interactive.com/wp-content/uploads/2026/04/Q-Pro-Series-Full-Specifications.pdf",
    searchTerms: ["tt-8624qp", "tt-8624qpro", "newline q pro 86", "q pro series", "newline interactive 86", "dwav"],
    widthMm: 1978.7, heightMm: 1191.3, depthMm: 119.4, weightKg: 65,
    powerDrawW: 650,
    voltage: "AC 100-240 V, max 6.5 A",
    unitCost: 6787.69,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Newline Q Pro 86 in 4K IR touch display, 400 nit, Android 14 (2026 sheet; 2024 sheet says Android 13). Outline 77.9 x 46.9 x 4.7 in without wall bracket (1978.7 x 1191.3 x 119.4 mm), 143.3 lb net.
    ports: [
      { ...port("HDMI In 1 (front)", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, front panel." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, rear/side panel." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, rear/side panel." },
      { ...port("DisplayPort In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0 output." },
      { ...port("USB-C In (front, 65 W PD)", "usb", "bidirectional", "usb-c"), usbcPowerSourceW: 65, notes: "Front USB Type-C, 65 W power delivery to a connected laptop." },
      { ...port("USB-C In (rear)", "usb", "bidirectional", "usb-c"), notes: "Rear USB Type-C, no power delivery." },
      { ...port("USB-B Touch (front)", "usb", "output", "usb-b"), notes: "Touch output to a connected PC." },
      { ...port("USB-B Touch 2", "usb", "output", "usb-b"), notes: "One of three rear USB-B touch ports." },
      { ...port("USB-B Touch 3", "usb", "output", "usb-b"), notes: "One of three rear USB-B touch ports." },
      { ...port("USB-B Touch 4", "usb", "output", "usb-b"), notes: "One of three rear USB-B touch ports." },
      { ...port("USB-A 3.0 (front)", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 Type-A, front." },
      { ...port("USB-A 3.0 (rear 1)", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 Type-A, rear." },
      { ...port("USB-A 3.0 (rear 2)", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 Type-A, rear." },
      { ...port("USB-A 3.0 (Android)", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 Type-A wired to the embedded Android system." },
      { ...port("Line Out", "analog-audio", "output"), notes: "Line out; connector type not stated." },
      { ...port("RS-232", "serial", "bidirectional"), notes: "One RS-232 port; connector type not stated." },
      { ...port("Ethernet In", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Gigabit RJ45 IN." },
      { ...port("Ethernet Out", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Gigabit RJ45 OUT." },
    ],
  },
  {
    id: "ee71f4bf-9a05-461f-b8ba-9d4e4e3ab0e1",
    deviceType: "display",
    label: "Sony FW-50BZ30L",
    shortName: "FW-50BZ30L",
    manufacturer: "Sony", modelNumber: "FW-50BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-50bz30l", "50bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 1126, heightMm: 653, depthMm: 70, weightKg: 12.292,
    powerDrawW: 140,
    unitCost: 915,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-50BZ30L, 50 in 4K professional display, 24/7. 1126 x 653 x 70 mm set without stand, 12.3 kg.
    // Rated power 140 W, standby 0.5 W. VESA 200 x 200 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "965168b7-389c-4e84-8baf-661ed66eac07",
    deviceType: "display",
    label: "Sony FW-43BZ35P",
    shortName: "FW-43BZ35P",
    manufacturer: "Sony", modelNumber: "FW-43BZ35P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/383fe468ce2a48da8c2fd1bf363ef9e4/sony-bravia-fw-75bz35p-display-data-sheet-1",
    searchTerms: ["fw-43bz35p", "43bz35p", "pro bravia", "bravia bz35p", "sony professional display", "sony signage", "dwav"],
    widthMm: 972, heightMm: 560, depthMm: 47, weightKg: 8.89,
    powerDrawW: 94,
    unitCost: 1070,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-43BZ35P, 43 in 4K professional display, 24/7. 972 x 560 x 47 mm set without stand, 8.9 kg.
    // Rated power 94 W, standby 0.5 W. VESA 200 x 200 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "cd920255-996d-4170-b71e-348138ed2c22",
    deviceType: "display",
    label: "Sony FW-55BZ35P",
    shortName: "FW-55BZ35P",
    manufacturer: "Sony", modelNumber: "FW-55BZ35P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/383fe468ce2a48da8c2fd1bf363ef9e4/sony-bravia-fw-75bz35p-display-data-sheet-1",
    searchTerms: ["fw-55bz35p", "55bz35p", "pro bravia", "bravia bz35p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1240, heightMm: 711, depthMm: 47, weightKg: 17.282,
    powerDrawW: 110,
    unitCost: 1380,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-55BZ35P, 55 in 4K professional display, 24/7. 1240 x 711 x 47 mm set without stand, 17.3 kg.
    // Rated power 110 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "477c8c2d-b1bb-406e-9e77-f79d80e8a264",
    deviceType: "display",
    label: "Sony FW-50BZ35P",
    shortName: "FW-50BZ35P",
    manufacturer: "Sony", modelNumber: "FW-50BZ35P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/383fe468ce2a48da8c2fd1bf363ef9e4/sony-bravia-fw-75bz35p-display-data-sheet-1",
    searchTerms: ["fw-50bz35p", "50bz35p", "pro bravia", "bravia bz35p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1126, heightMm: 647, depthMm: 47, weightKg: 11.521,
    powerDrawW: 97,
    unitCost: 1170,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-50BZ35P, 50 in 4K professional display, 24/7. 1126 x 647 x 47 mm set without stand, 11.5 kg.
    // Rated power 97 W, standby 0.5 W. VESA 200 x 200 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "cb9d68f4-e3ed-4adb-83ea-f0391b574c4a",
    deviceType: "display",
    label: "Sony FW-65BZ35P",
    shortName: "FW-65BZ35P",
    manufacturer: "Sony", modelNumber: "FW-65BZ35P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/383fe468ce2a48da8c2fd1bf363ef9e4/sony-bravia-fw-75bz35p-display-data-sheet-1",
    searchTerms: ["fw-65bz35p", "65bz35p", "pro bravia", "bravia bz35p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1459, heightMm: 834, depthMm: 47, weightKg: 22.997,
    powerDrawW: 136,
    unitCost: 1940,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-65BZ35P, 65 in 4K professional display, 24/7. 1459 x 834 x 47 mm set without stand, 23.0 kg.
    // Rated power 136 W, standby 0.5 W. VESA 300 x 300 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "83cb0e6f-813f-4be7-8f60-fe1685db1abb",
    deviceType: "display",
    label: "MAXHUB XBoard V7 V865T",
    shortName: "V865T",
    manufacturer: "MAXHUB", modelNumber: "V865T",
    referenceUrl: "https://www.dynamix.co.nz/content/images/PDF/V865T.pdf",
    searchTerms: ["v865t", "maxhub xboard v7", "xboard 86", "maxhub teams room", "v8650", "dwav"],
    widthMm: 1957, heightMm: 1180.1, depthMm: 103, weightKg: 58.015,
    powerDrawW: 465,
    voltage: "AC 100-240 V 50/60 Hz 5.0 A",
    unitCost: 12999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // MAXHUB XBoard V7 V865T, 86 in 4K IPS touch display for Microsoft Teams Rooms, triple 50 MP camera, 16-mic array, 2x10 W + 20 W speakers. 1957 x 1180.1 x 103 mm, 58 kg (127.9 lb). VESA 800 x 400, M8 x 25 mm.
    // Typical 275 W, max 465 W, standby <=0.5 W, AC 100-240 V. Camera FOV: wide 99 deg diag / 86 deg H (V 69 deg from the V7 series brochure); tele pair 68 deg diag combined. Mic best distance 8 m, max 15 m (49.2 ft).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, external source." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, external source." },
      { ...port("USB-A 2.0", "usb", "bidirectional", "usb-a"), notes: "Wireless dongle / keyboard / mouse." },
      { ...port("USB-B Touch", "usb", "output", "usb-b"), notes: "USB-B 2.0 touch/camera/mic link for BYOD laptop." },
      { ...port("Audio In", "analog-audio", "input"), notes: "Audio in; connector type not stated." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm mini-jack to an external speaker system." },
      { ...port("RS-232", "serial", "bidirectional", "db9"), notes: "9-pin RS-232." },
      { ...port("Mic In (RJ45)", "analog-audio", "input", "rj45"), notes: "RJ45 for up to two UC BM45 expansion speakerphones." },
      { ...port("PC Module USB-A 3.0 1", "usb", "bidirectional", "usb-a"), notes: "PC module (slot-in, included)." },
      { ...port("PC Module USB-A 3.0 2", "usb", "bidirectional", "usb-a"), notes: "PC module." },
      { ...port("PC Module USB-A 3.0 3", "usb", "bidirectional", "usb-a"), notes: "PC module." },
      { ...port("PC Module HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, content share in Teams Rooms mode (firmware, Q4 2024)." },
      { ...port("PC Module HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI 2.0; second display not supported in Teams Rooms mode at present." },
      { ...port("PC Module HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI 2.0; for future use." },
      { ...port("Ethernet (PC module)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 Ethernet on the PC module. Speed not published." },
      { ...port("Touch Console RJ45", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for the optional TCP30T touch console." },
    ],
  },
  {
    id: "5a7528b8-c3eb-44b8-a92a-e636d8f51fc9",
    deviceType: "display",
    label: "Samsung QH115FX",
    shortName: "QH115FX",
    manufacturer: "Samsung", modelNumber: "QH115FX",
    referenceUrl: "https://images.samsung.com/is/content/samsung/assets/de/display/pdf/Datenblatt_Smart-Signage_LH115QHFEBGXEN.pdf",
    searchTerms: ["qh115fx", "lh115qhfebgxen", "samsung 115 inch signage", "qhfx", "samsung 115", "dwav"],
    widthMm: 2565.2, heightMm: 1467.6, depthMm: 34.1, weightKg: 83.688,
    unitCost: 18463.81,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Samsung QH115FX 114.5 in 4K signage display, 1000 nit, 24/7, IP5X. 2565.2 x 1467.6 x 34.1 mm without stand, 83.7 kg (184.5 lb).
    // VESA 1000 x 600 mm, M8, thread depth 16-18 mm. Typical on-mode 359 W, standby <0.5 W. 3x HDMI, 1x DP 1.4, 2x USB 2.0, RJ-45, RS-232C in/out. Data sheet (German, Samsung DE) dated Nov 2025.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi") },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi") },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi") },
      { ...port("DisplayPort In", "displayport", "input", "displayport"), notes: "DisplayPort 1.4." },
      { ...port("USB 2.0 A 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0." },
      { ...port("USB 2.0 A 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm stereo jack." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ-45 external control. Speed not published." },
      { ...port("RS-232C In", "serial", "input"), notes: "RS-232C in. Connector type not stated; an RS-232C (In) adapter is supplied in the box." },
      { ...port("RS-232C Out", "serial", "output"), notes: "RS-232C out (for daisy chaining). Connector type not stated." },
    ],
  },
  {
    id: "1797ff57-80c7-4dc2-a4cf-e735cf244444",
    deviceType: "display",
    label: "Sony FW-85BZ30L",
    shortName: "FW-85BZ30L",
    manufacturer: "Sony", modelNumber: "FW-85BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-85bz30l", "85bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 1899, heightMm: 1089, depthMm: 71, weightKg: 44.497,
    powerDrawW: 248,
    unitCost: 3525,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-85BZ30L, 85 in 4K professional display, 24/7. 1899 x 1089 x 71 mm set without stand, 44.5 kg.
    // Rated power 248 W, standby 0.5 W. VESA 400 x 400 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "6f34d4de-6fcd-4798-a2ad-2c5095f5be62",
    deviceType: "display",
    label: "Sony FW-75BZ30L",
    shortName: "FW-75BZ30L",
    manufacturer: "Sony", modelNumber: "FW-75BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-75bz30l", "75bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 1686, heightMm: 969, depthMm: 72, weightKg: 31.706,
    powerDrawW: 306,
    unitCost: 2570,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-75BZ30L, 75 in 4K professional display, 24/7. 1686 x 969 x 72 mm set without stand, 31.7 kg.
    // Rated power 306 W, standby 0.5 W. VESA 400 x 400 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "0f225158-a709-4fe8-af03-28f21f8a5341",
    deviceType: "display",
    label: "Sony FW-98BZ30L",
    shortName: "FW-98BZ30L",
    manufacturer: "Sony", modelNumber: "FW-98BZ30L",
    referenceUrl: "https://avpartsmaster-static.symphonycommerce.io/uploads/ff11b07f24746a2b0176f7432f8e4645/BRAVIA-BZ-L-Series-Specifications.pdf",
    searchTerms: ["fw-98bz30l", "98bz30l", "pro bravia", "bravia bz30l", "sony professional display", "sony signage", "dwav"],
    widthMm: 2199, heightMm: 1255, depthMm: 85, weightKg: 67.177,
    powerDrawW: 328,
    unitCost: 7980,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-98BZ30L, 98 in 4K professional display, 24/7. 2199 x 1255 x 85 mm set without stand, 67.2 kg.
    // Rated power 328 W, standby 0.5 W. VESA 600 x 400 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "Data sheet lists one composite video input (mini jack, side)." },
      { ...port("Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "One analog audio input (mini jack, side) per data sheet." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "One digital audio output (side); connector type not stated on the data sheet." },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "c16f2e54-978b-4fbc-8694-c84a112e92e7",
    deviceType: "display",
    label: "Sony FW-75BZ40P",
    shortName: "FW-75BZ40P",
    manufacturer: "Sony", modelNumber: "FW-75BZ40P",
    referenceUrl: "https://media.bechtle.com/asrc/180712/1c4b3d4ee288fc9434f5175bf56070570/c3/-/fa09890823c5440faa7bbf5b58f8bdac/sony-bravia-fw-55bz40p-display-data-sheet-1",
    searchTerms: ["fw-75bz40p", "75bz40p", "pro bravia", "bravia bz40p", "sony professional display", "sony signage", "dwav"],
    widthMm: 1684, heightMm: 962, depthMm: 72, weightKg: 29.211,
    powerDrawW: 258,
    unitCost: 3620,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Sony Pro BRAVIA FW-75BZ40P, 75 in 4K professional display, 24/7. 1684 x 962 x 72 mm set without stand, 29.2 kg.
    // Rated power 258 W, standby 0.5 W. VESA 400 x 400 mm. 4x HDMI, 2x USB, RJ45, RS-232C. Sheet read 2026-12-15.
    // VESA pattern for this size is read from a merged column cell in the sheet's VESA row (grouped by size pair, 85/75, 65/55, 50/43).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3" },
      { ...port("Headphone Out", "analog-audio", "output"), notes: "One headphone output; connector type not stated on the data sheet." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "Two USB ports (media playback); USB type not stated on the data sheet." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for IP control (IP Control, Control & Monitoring API). Link speed not published on the data sheet." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control, one port. Connector type not stated on the data sheet." },
    ],
  },
  {
    id: "e3588199-9cf8-4e94-9163-84eef18d4c1a",
    deviceType: "display",
    label: "Avocor AVE-8650",
    shortName: "AVE-8650",
    manufacturer: "Avocor", modelNumber: "AVE-8650",
    referenceUrl: "https://www.avocor.com/datasheet/?productid=e50-series",
    searchTerms: ["ave-8650", "avocor e50", "e50 series 86", "avocor 86 inch", "avocor e series", "dwav"],
    widthMm: 1961.8, heightMm: 1169.9, depthMm: 87.7, weightKg: 65.499,
    powerDrawW: 460,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 4999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Avocor E50 series AVE-8650, 86 in 4K 40-point IR touch display, 400 nit, Android 13 (Amlogic 311D2), OPS slot. 1961.8 x 1169.9 x 87.7 mm, 65.5 kg (144 lb).
    // VESA 800 x 600 (wall mount included). Max 460 W without OPS, standby <=0.5 W, AC 100-240 V. Datasheet read from avocor.com 2026-12-15.
    ports: [
      { ...port("HDMI In 1 (front)", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, guest input." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, side input." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, side input." },
      { ...port("DisplayPort In", "displayport", "input", "displayport"), notes: "DisplayPort 1.2." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "4K60 / 1080p60." },
      { ...port("USB-C In (front, 65 W PD)", "usb", "bidirectional", "usb-c"), usbcPowerSourceW: 65, notes: "Front Type-C, 65 W power delivery." },
      { ...port("USB-C In (side, 15 W PD)", "usb", "bidirectional", "usb-c"), usbcPowerSourceW: 15, notes: "Side Type-C, 15 W power delivery." },
      { ...port("USB-B Touch (front)", "usb", "output", "usb-b"), notes: "USB-B 3.0 touch." },
      { ...port("USB-B Touch 2", "usb", "output", "usb-b"), notes: "Side USB-B 3.0 touch." },
      { ...port("USB-B Touch 3", "usb", "output", "usb-b"), notes: "Side USB-B 3.0 touch." },
      { ...port("USB-B Touch 4", "usb", "output", "usb-b"), notes: "Side USB-B 3.0 touch." },
      { ...port("USB-A 3.0 Hub (front 1)", "usb", "bidirectional", "usb-a"), notes: "Front USB-A 3.0 hub." },
      { ...port("USB-A 3.0 Hub (front 2)", "usb", "bidirectional", "usb-a"), notes: "Front USB-A 3.0 hub." },
      { ...port("USB-A 3.0 Hub (side 1)", "usb", "bidirectional", "usb-a"), notes: "Side USB-A 3.0 hub." },
      { ...port("USB-A 3.0 Hub (side 2)", "usb", "bidirectional", "usb-a"), notes: "Side USB-A 3.0 hub." },
      { ...port("USB-A Service", "usb", "bidirectional", "usb-a"), notes: "Service port." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm audio out." },
      { ...port("RS-232", "serial", "bidirectional"), notes: "One RS-232 port; connector type not stated." },
      { ...port("LAN In", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 LAN in. Speed not published." },
      { ...port("LAN Out", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 LAN out. Speed not published." },
    ],
  },
  {
    id: "5f33972b-3212-496c-bcaa-5527baab14e6",
    deviceType: "dock",
    label: "Crestron TSR-302-DS-B Table Dock",
    shortName: "TSR-302-DS-B",
    manufacturer: "Crestron", modelNumber: "TSR-302-DS-B",
    referenceUrl: "https://fr.crestron.com/getmedia/f1a14f1b-2b7d-407a-bf06-292223893656/ss_tsr-302-ds_1",
    searchTerms: ["tsr-302-ds", "tsr-302-ds-b", "table dock", "crestron dock", "tsr-302 charger", "dwav"],
    widthMm: 69, heightMm: 36, depthMm: 186, weightKg: 0.181,
    voltage: "19 V DC, 0.9 A (PW-1909WU)",
    unitCost: 300,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Inductive charging table dock for the TSR-302 remote. 69 W x 36 H x 186 D mm (260 mm deep and 69 mm high with remote docked), 165 g. Power: 19 V DC 0.9 A PW-1909WU power pack included (100-240 V AC). No network port.
    ports: [
      { ...port("DC Power In", "power", "input", "barrel"), notes: "1.7 x 4.0 mm DC connector, 19 V DC, 0.9 A; PW-1909WU power pack included." },
    ],
  },
  {
    id: "c00a6dac-e48a-4d7e-bcfb-837a350041fe",
    deviceType: "access-point",
    label: "Luxul XAP-1510 AC1900 Dual-Band Access Point",
    shortName: "XAP-1510",
    manufacturer: "Luxul", modelNumber: "XAP-1510",
    referenceUrl: "https://content.etilize.com/Manufacturer-Brochure/1032284480.pdf",
    searchTerms: ["xap-1510", "luxul ap", "ac1900 access point", "wireless ap", "xwc-1000", "dwav"],
    widthMm: 184.2, heightMm: 50.8, depthMm: 184.2, weightKg: 0.68,
    powerDrawW: 25.3,
    voltage: "PoE+ 802.3at (injector incl.)",
    unitCost: 460,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // AC1900 concurrent dual-band 802.11ac AP, ceiling/wall mount. 7.25 x 7.25 x 2 in (184.15 x 184.15 x 50.8 mm), 1.5 lb (0.68 kg). Two 10/100/1000 ports, three dual-band antennas, 802.3at PoE+ with injector and power adapter included; consumption 10 W idle, 25.3 W peak. Datasheet is the XWS-2510 kit sheet (page 3 is the XAP-1510 sheet), hosted by Etilize.
    ports: [
      { ...port("Ethernet (PoE+)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 25.3, linkSpeed: "1G", notes: "10/100/1000M, 802.3at PoE+ powered port (10 W idle, 25.3 W peak)." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "Second 10/100/1000M port; datasheet lists two ports and does not say which carries PoE." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "Optional adapter supplied in the box; rating not published on the sheet." },
    ],
  },
  {
    id: "fa361f75-ffd8-4151-aa3c-f0f87d812ea7",
    deviceType: "amplifier",
    label: "Crestron HDI-XSPA 7.1 AV Receiver (International)",
    shortName: "HDI-XSPA",
    manufacturer: "Crestron", modelNumber: "HDI-XSPA",
    referenceUrl: "https://www.crestron.com/Products/Catalog/Inactive/Discontinued/H/HDI-XSPA",
    searchTerms: ["hdi-xspa", "hdi-xsp", "crestron av receiver", "7.1 receiver", "6506418", "dwav"],
    widthMm: 439, heightMm: 89, depthMm: 401, weightKg: 14.515,
    voltage: "220-240 VAC 50/60 Hz, 3 A max",
    unitCost: 5500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4K 7.1 AV receiver with integrated amplifier (international 220-240 V version). 2 RU: 439 W (483 with rack ears) x 89 H (104 with feet) x 401 D mm, 15 kg. Power: 220-240 VAC 50/60 Hz 3 A max (T5AH); 53 W idle, 30 W with power switch off; heat dissipation 300 BTU/hr at 140 W into 8 ohm, 425 BTU/hr at 240 W into 4 ohm. Inputs: 4 HDMI, 1 DM 8G+, 2 analog RCA stereo, 1 balanced stereo, 1 TOSLINK, 2 coax; 1 HDMI output; 8 speaker terminals. Page is the combined HDI-XSP / XSPA entry.
    ports: [
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "Four HDMI Type A inputs (HDMI IN 2-5)." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "Four HDMI Type A inputs (HDMI IN 2-5)." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "Four HDMI Type A inputs (HDMI IN 2-5)." },
      { ...port("HDMI In 5", "hdmi", "input", "hdmi"), notes: "Four HDMI Type A inputs (HDMI IN 2-5)." },
      { ...port("DM 8G+ In (DM 1)", "hdbaset", "input", "rj45"), notes: "8-pin RJ45 DigitalMedia 8G+ / HDBaseT input; carries AV and control." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI Type A output." },
      { ...port("Analog In 9 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "Two unbalanced stereo RCA inputs." },
      { ...port("Analog In 10 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "Two unbalanced stereo RCA inputs." },
      { ...port("Analog In 11 L/R (Balanced)", "analog-audio", "input", "terminal-block"), notes: "One balanced stereo input on a 5-pin 3.5 mm connector." },
      { ...port("Digital In 6 (Optical)", "spdif", "input", "toslink"), notes: "TOSLINK optical." },
      { ...port("Digital In 7 (Coax)", "spdif", "input", "rca"), notes: "Two coaxial RCA digital inputs." },
      { ...port("Digital In 8 (Coax)", "spdif", "input", "rca"), notes: "Two coaxial RCA digital inputs." },
      { ...port("Speaker Out 1", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 2", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 3", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 4", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 5", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 6", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 7", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Speaker Out 8", "speaker-level", "output", "phoenix"), notes: "Eight 2-pin 7.62 mm terminal blocks (7.1, or 5.1 plus stereo downmix)." },
      { ...port("Preamp Out Downmix L", "analog-audio", "output", "rca"), notes: "RCA downmix L/R and subwoofer outputs." },
      { ...port("Preamp Out Downmix R", "analog-audio", "output", "rca"), notes: "RCA downmix L/R and subwoofer outputs." },
      { ...port("Preamp Out Sub", "analog-audio", "output", "rca"), notes: "RCA downmix L/R and subwoofer outputs." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "RJ45 10/100 Mbps auto-negotiating, DHCP." },
      { ...port("COM", "serial", "bidirectional", "phoenix"), notes: "5-pin 3.5 mm RS-232, up to 115.2k baud." },
      { ...port("IR/Serial 1", "ir", "output", "phoenix"), notes: "Four ports on an 8-pin 3.5 mm block." },
      { ...port("IR/Serial 2", "ir", "output", "phoenix"), notes: "Four ports on an 8-pin 3.5 mm block." },
      { ...port("IR/Serial 3", "ir", "output", "phoenix"), notes: "Four ports on an 8-pin 3.5 mm block." },
      { ...port("IR/Serial 4", "ir", "output", "phoenix"), notes: "Four ports on an 8-pin 3.5 mm block." },
      { ...port("Relay 1", "contact-closure", "output", "phoenix"), notes: "Two isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 2", "contact-closure", "output", "phoenix"), notes: "Two isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("SENS 1", "contact-closure", "input", "phoenix"), notes: "Four contact-closure / sensing inputs." },
      { ...port("SENS 2", "contact-closure", "input", "phoenix"), notes: "Four contact-closure / sensing inputs." },
      { ...port("SENS 3", "contact-closure", "input", "phoenix"), notes: "Four contact-closure / sensing inputs." },
      { ...port("SENS 4", "contact-closure", "input", "phoenix"), notes: "Four contact-closure / sensing inputs." },
      { ...port("USB Host (Rear)", "usb", "input", "usb-a"), notes: "USB Type A host for keyboard/mouse over DM." },
      { ...port("USB Setup (Front)", "usb", "bidirectional", "usb-b"), notes: "USB Type B console, setup only." },
      { ...port("AC Power", "power", "input", "iec"), notes: "IEC 60320 C14, 220-240 VAC 50/60 Hz, 3 A max, fuse T5AH." },
    ],
  },
  {
    id: "a1d74248-ab66-4205-a562-83d5f67494e4",
    deviceType: "ups",
    label: "Crestron CEN-UPS1250 UPS",
    shortName: "CEN-UPS1250",
    manufacturer: "Crestron", modelNumber: "CEN-UPS1250",
    referenceUrl: "https://www.crestron.com/Products/Catalog/Inactive/Discontinued/C/CEN-UPS1250",
    searchTerms: ["cen-ups1250", "ups", "crestron ups", "1250w", "uninterruptible power supply", "dwav"],
    widthMm: 433, heightMm: 141, depthMm: 501, weightKg: 28.123,
    voltage: "120 VAC in/out, 1250 W 1440 VA",
    unitCost: 2100,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Rack UPS, 3U 4-post (up to 28 in deep rack). 433 W (486 with ears) x 141 H (133 without feet) x 501 D mm, 62.0 lb (28.12 kg) with internal battery. 1250 W / 1440 VA output at 120 V, input 92-142 VAC 47-63 Hz, 12 A max. 12 NEMA 5-15R outlets in four banks (6 digital switched, 2 display switched, 2 analog delayed, 2 high-current delayed). Runtime about 12 min at 625 W, 2.7 min at 1250 W. Discontinued.
    ports: [
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "8-wire RJ45 10/100BaseT with link/activity LEDs; UPS monitoring and control." },
      { ...port("Computer (USB-B)", "usb", "bidirectional", "usb-b"), notes: "USB Type B console port, cable included." },
      { ...port("Service (USB-B)", "usb", "bidirectional", "usb-b"), notes: "USB Type B, factory configuration only." },
      { ...port("Outlet Bank 1 Digital 1", "power", "output", "edison"), notes: "6 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 1 Digital 2", "power", "output", "edison"), notes: "6 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 1 Digital 3", "power", "output", "edison"), notes: "6 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 1 Digital 4", "power", "output", "edison"), notes: "6 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 1 Digital 5", "power", "output", "edison"), notes: "6 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 1 Digital 6", "power", "output", "edison"), notes: "6 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 2 Displays 1", "power", "output", "edison"), notes: "2 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 2 Displays 2", "power", "output", "edison"), notes: "2 x NEMA 5-15R, switched." },
      { ...port("Outlet Bank 3 Analog 1", "power", "output", "edison"), notes: "2 x NEMA 5-15R, delayed switching 0 to 10 s." },
      { ...port("Outlet Bank 3 Analog 2", "power", "output", "edison"), notes: "2 x NEMA 5-15R, delayed switching 0 to 10 s." },
      { ...port("Outlet Bank 4 Hi-Current 1", "power", "output", "edison"), notes: "2 x NEMA 5-15R, delayed switching 0 to 10 s; 12 A max total across all outlets." },
      { ...port("Outlet Bank 4 Hi-Current 2", "power", "output", "edison"), notes: "2 x NEMA 5-15R, delayed switching 0 to 10 s; 12 A max total across all outlets." },
      { ...port("AC Input", "power", "input", "iec"), notes: "IEC-320 C14 line input, 92-142 VAC, 12 A max from a 15 A circuit." },
      { ...port("Telco In/Out (RJ11)", "pots", "passthrough", "rj11"), notes: "1 RJ11 in, 2 RJ11 out surge-protected." },
      { ...port("Coax In/Out", "rf", "passthrough", "bnc"), notes: "1 F-type cable in/out and 1 F-type satellite in/out surge-protected (F-type, no F connector in vocabulary)." },
      { ...port("Environmental Probe", "sensor", "input", "mini-din-4"), notes: "6-pin mini-DIN environmental probe port, probe included (6-pin; closest connector value)." },
    ],
  },
  {
    id: "2c53b92b-7c63-4aa6-8431-06d878b1f8b9",
    deviceType: "switcher",
    label: "Crestron DM-MD8X8-CPU3 8x8 DigitalMedia Switcher",
    shortName: "DM-MD8X8-CPU3",
    manufacturer: "Crestron", modelNumber: "DM-MD8X8-CPU3",
    referenceUrl: "https://de.crestron.com/getmedia/c145abc1-c7cc-4457-85bb-c96cd6c819bd/ss_dm-md8x8_cpu3",
    searchTerms: ["dm-md8x8-cpu3", "dm-md8x8", "digitalmedia", "dm switcher", "8x8 matrix", "crestron dm", "dwav"],
    widthMm: 439, heightMm: 177, depthMm: 399, weightKg: 9.072,
    voltage: "100-240 VAC 50/60 Hz, 3-1.2 A",
    unitCost: 4300,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Modular 8x8 DigitalMedia chassis: 8 input card slots (DMC series) and 4 dual output card slots (8 outputs). 439 W (485 with rack ears) x 177 H (without feet) x 399 D mm (without cards), 9.1 kg without cards. 4 RU, rack ears and feet included. 220 W typical, 750 BTU/hr. Input/output cards sold separately and set the physical AV ports; PoDM/PoH power available per the card spec sheets. Spec sheet states 12.5 Gbps backplane.
    ports: [
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 100Base-TX/1000Base-T control LAN; integrated Ethernet switch; Private Network Mode needs one IP for the system." },
      { ...port("CONTENT LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 100/1000; dedicated LAN for H.264 streaming only, used in lieu of the LAN port or a card's CONTENT LAN." },
      { ...port("SERVICE", "ethernet", "bidirectional", "rj45"), linkSpeed: "1G", notes: "RJ45 100/1000 Ethernet, factory use only." },
      { ...port("USB Host (Front)", "usb", "input", "usb-a"), notes: "USB 2.0 host port for flash drive, EDID save/load and firmware update." },
      { ...port("USB Console (Computer)", "usb", "bidirectional", "usb-b"), notes: "USB Type B computer console port for setup (6 ft cable included)." },
      { ...port("AC Power", "power", "input", "iec"), notes: "IEC C14 inlet, 100-240 VAC 50/60 Hz, 3-1.2 A. Chassis ground lug (6-32)." },
    ],
  },
  {
    id: "83d11a5b-1909-4517-99a6-cff42a922bb7",
    deviceType: "touch-screen",
    label: "Crestron TST-902 8.7 in. Wireless Touch Screen",
    shortName: "TST-902",
    manufacturer: "Crestron", modelNumber: "TST-902",
    referenceUrl: "https://ko.crestron.com/getmedia/d7f569cb-b9a7-43de-8996-4fa7a3923ef5/ss_tst-902",
    searchTerms: ["tst-902", "8.7 touch screen", "crestron wireless touch screen", "tst-902-ds", "dwav"],
    widthMm: 264, heightMm: 164, depthMm: 19, weightKg: 0.816,
    powerDrawW: 7,
    voltage: "24 V DC, 0.75 A power pack",
    unitCost: 3800,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8.7 in capacitive wireless touch screen, Crestron ER 2.4 GHz RF (required) plus 802.11 b/g/n Wi-Fi. 264 W x 164 H x 19 D mm, 808 g. Power consumption 7 W; Li-Ion 7.4 V 910 mAh battery, charged on TST-902-DS table dock (included) with a 24 V DC 0.75 A power pack. USB Mini-B console only. No wired Ethernet.
    ports: [
      { ...port("DC Power In", "power", "input", "barrel"), notes: "1.7 x 4.0 mm DC connector, 24 V DC from included power pack (0.75 A), directly or via dock." },
      { ...port("USB Console (Mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Mini Type-B USB console behind the battery cover, installer setup and firmware updates only." },
    ],
  },
  {
    id: "7109778f-c202-4304-bbd3-ad4a9b67945f",
    deviceType: "touch-controller",
    label: "Crestron TSR-302 Handheld Touch Screen Remote",
    shortName: "TSR-302",
    manufacturer: "Crestron", modelNumber: "TSR-302-B",
    referenceUrl: "https://fr.crestron.com/getmedia/75a1f509-5c58-4e5e-8aef-371b79f50014/ss_tsr-302_1",
    searchTerms: ["tsr-302", "tsr-302-b", "handheld touch screen", "crestron remote", "touch remote", "dwav"],
    widthMm: 60, heightMm: 256, depthMm: 37, weightKg: 0.272,
    voltage: "Li-Polymer 3.7 V 2260 mAh",
    unitCost: 1300,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Handheld 2.8 in capacitive touch screen remote, Extended Range 2.4 GHz RF (required, needs ER gateway) plus 802.11 b/g/n Wi-Fi. Maker prints Height 37 mm, Width 60 mm, Depth 256 mm for the handheld (length 256 mm) - recorded as W 60 x H 256 (long axis) x D 37 so the symbol reads upright; 266 g. Battery powered, charged via included TSR-302-DS-B dock. Micro-B USB console under the battery cover; no wired Ethernet.
    ports: [
      { ...port("USB Console (Micro-B)", "usb", "bidirectional", "usb-mini"), notes: "Micro-B USB console port behind the battery compartment cover, for installer use only." },
    ],
  },
  {
    id: "a1a01fbb-a134-4f23-89a8-57be7ae7be54",
    deviceType: "network-router",
    label: "Luxul ABR-4500 Epic 4 Multi-WAN Gigabit Router",
    shortName: "ABR-4500",
    manufacturer: "Luxul", modelNumber: "ABR-4500",
    referenceUrl: "https://fullcompass.com/common/files/47236-ABR4500DataSheet.pdf",
    searchTerms: ["abr-4500", "epic 4", "luxul router", "multi-wan router", "av series router", "dwav"],
    widthMm: 294, heightMm: 44.5, depthMm: 178.8, weightKg: 1.315,
    powerDrawW: 12,
    voltage: "AC 100-240 V, 50/60 Hz, 0.3 A",
    unitCost: 310,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 0,
    dwavVerified: true,
    // Epic 4 multi-WAN gigabit router, ports on the back, 11.6 x 7 x 1.75 in (294 x 178.8 x 44.5 mm), 2.85 lb (1.30 kg), 12 W max, AC 100-240 V 0.3 A. One dedicated WAN, one dedicated LAN and three LAN/WAN configurable 10/100/1000 ports, one USB 3.0. 294 mm is the width across the front (corrected 2026-12-28); the 19 in rack mount kit is included. Datasheet LUX-SPEC-ABR-4500-v6 (12/2019).
    ports: [
      { ...port("WAN", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "10/100/1000M dedicated WAN, auto MDI/MDIX." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000M dedicated LAN, auto MDI/MDIX." },
      { ...port("LAN/WAN 1", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000M configurable as LAN or WAN." },
      { ...port("LAN/WAN 2", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000M configurable as LAN or WAN." },
      { ...port("LAN/WAN 3", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000M configurable as LAN or WAN." },
      { ...port("USB 3.0", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 for file sharing and printing." },
      { ...port("AC Power", "power", "input", "iec"), notes: "Internal switched supply, AC 100-240 V 50/60 Hz 0.3 A; power cord included." },
    ],
  },
  {
    id: "7331c873-c4b6-4e2a-ad18-fbf3caf465d0",
    deviceType: "gateway",
    label: "Crestron CEN-GWEXER infiNET EX / ER Wireless Gateway",
    shortName: "CEN-GWEXER",
    manufacturer: "Crestron", modelNumber: "CEN-GWEXER",
    referenceUrl: "https://www.crestron.com/Products/Catalog/Inactive/Discontinued/C/CEN-GWEXER",
    searchTerms: ["cen-gwexer", "infinet ex", "er gateway", "wireless gateway", "crestron gateway", "dwav"],
    widthMm: 128, heightMm: 35, depthMm: 133, weightKg: 0.272,
    powerDrawW: 3.8,
    voltage: "PoE 802.3af Class 1 or 24 V DC",
    unitCost: 450,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // infiNET EX and Extended Range wireless gateway. 128 W x 35 H x 133 D mm without antenna (137 W x 45 H with bracket), 253 g (8.9 oz) without bracket. PoE 802.3at Type 1 / 802.3af compatible, Class 1 (3.84 W), typical 2.1 W; alternatively 24 V DC 0.75 A pack PW-2407WU (sold separately). PWE-4803RU injector only with CEN-GWEXER-PWE variants.
    ports: [
      { ...port("LAN PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 3.8, linkSpeed: "100M", notes: "8-pin RJ45 10/100 auto-negotiating; PoE 802.3af Class 1 (3.84 W), typical 2.1 W." },
      { ...port("Antenna", "rf", "bidirectional", "bnc"), notes: "Connection for the supplied antenna (reverse polarity connector type not stated by maker)." },
      { ...port("Computer (Micro-B USB)", "usb", "bidirectional", "usb-mini"), notes: "Micro-B USB console for installers; 6 ft Micro-B to A cable included." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "2.1 x 5.5 mm, 24 V DC 0.75 A (PW-2407WU sold separately); alternative to PoE." },
    ],
  },
  {
    id: "89d6228f-a79d-4259-8196-530d02800e2a",
    deviceType: "amplifier",
    label: "Crestron C2N-AMP-4X100 4 Room Audio System",
    shortName: "C2N-AMP-4X100",
    manufacturer: "Crestron", modelNumber: "C2N-AMP-4X100",
    referenceUrl: "https://www.crestron.com/Products/Catalog/Inactive/Discontinued/C/C2N-AMP-4X100",
    searchTerms: ["c2n-amp-4x100", "4 room audio", "crestron amp", "cresnet amplifier", "multiroom amplifier", "dwav"],
    widthMm: 429, heightMm: 92, depthMm: 347, weightKg: 9.072,
    powerDrawW: 400,
    voltage: "120 VAC or 230 VAC, 400 W",
    unitCost: 1300,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-zone audio system: six stereo line inputs with loop-thru, four stereo amplified speaker outputs, Cresnet control (2 slave loop-thru, 4 NET distribution ports at 5 W / 24 V DC each). 429 W x 92 H x 347 D mm, 9.0 kg. 400 W consumption at 120 V 60 Hz or 230 V 50/60 Hz; 173.5 BTU/hr. Not networked (Cresnet only). Rack units not published, so not recorded.
    ports: [
      { ...port("Analog In 1 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "12 RCA female, six unbalanced stereo line inputs, 2 Vrms max." },
      { ...port("Analog In 2 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "12 RCA female, six unbalanced stereo line inputs, 2 Vrms max." },
      { ...port("Analog In 3 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "12 RCA female, six unbalanced stereo line inputs, 2 Vrms max." },
      { ...port("Analog In 4 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "12 RCA female, six unbalanced stereo line inputs, 2 Vrms max." },
      { ...port("Analog In 5 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "12 RCA female, six unbalanced stereo line inputs, 2 Vrms max." },
      { ...port("Analog In 6 L/R", "analog-audio", "input", "rca"), channelCount: 2, notes: "12 RCA female, six unbalanced stereo line inputs, 2 Vrms max." },
      { ...port("Analog Loop Out 1 L/R", "analog-audio", "passthrough", "rca"), channelCount: 2, notes: "12 RCA female loop-through outputs of the six line inputs." },
      { ...port("Analog Loop Out 2 L/R", "analog-audio", "passthrough", "rca"), channelCount: 2, notes: "12 RCA female loop-through outputs of the six line inputs." },
      { ...port("Analog Loop Out 3 L/R", "analog-audio", "passthrough", "rca"), channelCount: 2, notes: "12 RCA female loop-through outputs of the six line inputs." },
      { ...port("Analog Loop Out 4 L/R", "analog-audio", "passthrough", "rca"), channelCount: 2, notes: "12 RCA female loop-through outputs of the six line inputs." },
      { ...port("Analog Loop Out 5 L/R", "analog-audio", "passthrough", "rca"), channelCount: 2, notes: "12 RCA female loop-through outputs of the six line inputs." },
      { ...port("Analog Loop Out 6 L/R", "analog-audio", "passthrough", "rca"), channelCount: 2, notes: "12 RCA female loop-through outputs of the six line inputs." },
      { ...port("Speaker Out 1L", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 1R", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 2L", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 2R", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 3L", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 3R", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 4L", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Speaker Out 4R", "speaker-level", "output", "phoenix"), notes: "Four 4-pin 5 mm detachable terminal blocks, up to 14 AWG; one stereo zone each." },
      { ...port("Cresnet Loop A", "cresnet", "bidirectional", "phoenix"), notes: "Two 4-pin 3.5 mm detachable blocks, Cresnet slave, paralleled." },
      { ...port("Cresnet Loop B", "cresnet", "bidirectional", "phoenix"), notes: "Two 4-pin 3.5 mm detachable blocks, Cresnet slave, paralleled." },
      { ...port("NET 1", "cresnet", "bidirectional", "phoenix"), notes: "Four 4-pin 3.5 mm Cresnet distribution ports, 5 W at 24 V DC each." },
      { ...port("NET 2", "cresnet", "bidirectional", "phoenix"), notes: "Four 4-pin 3.5 mm Cresnet distribution ports, 5 W at 24 V DC each." },
      { ...port("NET 3", "cresnet", "bidirectional", "phoenix"), notes: "Four 4-pin 3.5 mm Cresnet distribution ports, 5 W at 24 V DC each." },
      { ...port("NET 4", "cresnet", "bidirectional", "phoenix"), notes: "Four 4-pin 3.5 mm Cresnet distribution ports, 5 W at 24 V DC each." },
      { ...port("AC Power", "power", "input", "iec"), notes: "IEC 60320 C14, 120 V AC 60 Hz or 230 V AC 50/60 Hz, 400 W. 6-32 chassis ground lug." },
    ],
  },
  {
    id: "13fb1f41-b33f-4954-bf26-1a8313d9bd5b",
    deviceType: "control-processor",
    label: "Crestron AV3 3-Series Control System",
    shortName: "AV3",
    manufacturer: "Crestron", modelNumber: "AV3",
    referenceUrl: "https://www.crestron.com/Products/Catalog/Inactive/Discontinued/A/AV3",
    searchTerms: ["av3", "3-series", "crestron av3", "control processor", "6504878", "dwav"],
    widthMm: 439, heightMm: 89, depthMm: 256, weightKg: 1.814,
    voltage: "100-240 VAC 50/60 Hz, 2.4 A",
    unitCost: 4400,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 3-Series control processor, 2 RU, 439 W (483 with rack ears) x 89 H x 256 D mm excl. feet, 4.0 lb (1.9 kg). 100-240 VAC 2.4 A; provides 75 W Cresnet power (24 V DC 3.125 A). 45 BTU/hr no load, 71 BTU/hr full Cresnet load. Discontinued (replacement AV4). Three optional control card slots need CAGE3.
    ports: [
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "8-pin RJ45 10/100/1000 Base-T to the customer LAN." },
      { ...port("Control Subnet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "8-pin RJ45 10/100/1000 Base-T dedicated Crestron device network. Do not connect to the LAN." },
      { ...port("COM 1", "serial", "bidirectional", "phoenix"), notes: "2 x 5-pin 3.5 mm, RS-232/422/485, up to 115.2k baud, hardware and software handshaking." },
      { ...port("COM 2", "serial", "bidirectional", "phoenix"), notes: "2 x 5-pin 3.5 mm, RS-232/422/485, up to 115.2k baud, hardware and software handshaking." },
      { ...port("COM 3", "serial", "bidirectional", "phoenix"), notes: "4 x 3-pin 3.5 mm, RS-232 only, up to 115.2k baud." },
      { ...port("COM 4", "serial", "bidirectional", "phoenix"), notes: "4 x 3-pin 3.5 mm, RS-232 only, up to 115.2k baud." },
      { ...port("COM 5", "serial", "bidirectional", "phoenix"), notes: "4 x 3-pin 3.5 mm, RS-232 only, up to 115.2k baud." },
      { ...port("COM 6", "serial", "bidirectional", "phoenix"), notes: "4 x 3-pin 3.5 mm, RS-232 only, up to 115.2k baud." },
      { ...port("IR/Serial 1", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 2", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 3", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 4", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 5", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 6", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 7", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("IR/Serial 8", "ir", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; IR to 1.2 MHz or 1-way serial TTL/RS-232 (0-5 V) up to 115.2k baud." },
      { ...port("Relay 1", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 2", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 3", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 4", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 5", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 6", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 7", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Relay 8", "contact-closure", "output", "phoenix"), notes: "2 x 8-pin 3.5 mm; 8 isolated normally open relays, 1 A 30 V AC/DC." },
      { ...port("Versiport I/O 1", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 2", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 3", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 4", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 5", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 6", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 7", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Versiport I/O 8", "gpio", "bidirectional", "phoenix"), notes: "1 x 9-pin 3.5 mm; digital in 0-24 V DC, digital out 250 mA sink, analog in 0-10 V DC." },
      { ...port("Cresnet (NET)", "cresnet", "bidirectional", "phoenix"), notes: "4-pin 3.5 mm Cresnet master port; powers Cresnet devices (75 W, 24 V DC 3.125 A)." },
      { ...port("USB Host (Rear)", "usb", "input", "usb-a"), notes: "USB 2.0 Type A host for mass storage up to 1 TB." },
      { ...port("USB Console (Front)", "usb", "bidirectional", "usb-b"), notes: "USB 2.0 Type B computer console, setup only (6 ft cable included)." },
      { ...port("AC Power", "power", "input", "iec"), notes: "IEC 60320 C14 inlet, 100-240 VAC 50/60 Hz, 2.4 A; power cord included." },
    ],
  },
  {
    id: "66ce5d0e-0b4b-4263-9acb-c3948e417f29",
    deviceType: "touch-screen",
    label: "Crestron TST-602 5.7 in. Wireless Touch Screen",
    shortName: "TST-602",
    manufacturer: "Crestron", modelNumber: "TST-602-B-T",
    referenceUrl: "https://ko.crestron.com/getmedia/755f709e-47e4-4978-81bf-2c2502947909/ss_tst-602_1",
    searchTerms: ["tst-602", "tst-602-b-t", "5.7 touch screen", "crestron wireless touch screen", "tst-600-ds", "dwav"],
    widthMm: 206, heightMm: 130, depthMm: 41, weightKg: 0.635,
    powerDrawW: 18,
    voltage: "24 V DC, 0.75 A (PW-2407WU)",
    unitCost: 3200,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 5.7 in capacitive wireless touch screen (black textured). 206 W x 130 H x 41 D mm, 636 g without dock or interface module. Dual-mode ER RF (required) + Wi-Fi; wired 10/100 Ethernet only through the included TST-600-DS table dock and TST-600-IMCW interface module. Powered by 24 V DC pack (0.75 A, 18 W) or Cresnet power, not both; Li-ion battery. TST-600-DS dock: 125 W x 47 H x 149 D mm.
    ports: [
      { ...port("Docking Connector", "power", "bidirectional", "multipin"), notes: "Multi-pin docking connector to TST-600-DS table dock (power charge and wired Ethernet)." },
      { ...port("Ethernet (via dock)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 Mbps, via TST-600-DS table dock and TST-600-IMCW interface module only; requires ER gateway too." },
      { ...port("USB Console (Mini-B)", "usb", "bidirectional", "usb-mini"), notes: "Mini-B USB console port, installer use only." },
    ],
  },
  {
    id: "aee186b8-4efe-4821-9b02-32f3589e73fe",
    deviceType: "network-switch",
    label: "Luxul AGS-1024 24-Port Gigabit Switch",
    shortName: "AGS-1024",
    manufacturer: "Luxul", modelNumber: "AGS-1024",
    referenceUrl: "https://www.fullcompass.com/common/files/44239-AGS1024DataSheet.pdf",
    searchTerms: ["ags-1024", "luxul 24 port", "av series switch", "unmanaged gigabit switch", "luxul switch", "dwav"],
    widthMm: 439.5, heightMm: 44.5, depthMm: 209.5, weightKg: 1.95,
    powerDrawW: 13,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 299.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 0,
    dwavVerified: true,
    // Unmanaged 24-port gigabit AV Series switch, ports on the back, LEDs on the front (user selectable blue/green). 439.5 W x 44.5 H x 209.5 D mm, 4.25 lb (1.94 kg) - recorded 4.3. 48 Gbps switching, fanless, 8K MAC table, 13.0 W max, internal AC 100-240 V supply, rack kit included. No PoE, no SFP. Datasheet LUX-SPEC-AGS-1024-v3 (12/2019) hosted by Full Compass.
    ports: [
      { ...port("Ethernet 1", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 3", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 4", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 5", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 6", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 7", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 8", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 9", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 10", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 11", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 12", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 13", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 14", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 15", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 16", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 17", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 18", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 19", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 20", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 21", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 22", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 23", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("Ethernet 24", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, linkSpeed: "1G", notes: "10/100/1000Base-T, auto MDI/MDI-X." },
      { ...port("AC Power", "power", "input", "iec"), notes: "Internal switched supply, AC 100-240 V 50/60 Hz; power cord included." },
    ],
  },
  {
    id: "b269aaf4-80c8-4f23-b7f7-a4f30213b664",
    deviceType: "gateway",
    label: "Global Cache iTach Flex IP with PoE",
    shortName: "Flex-IP-P",
    manufacturer: "Global Cache", modelNumber: "FLEX-IP-P",
    referenceUrl: "https://www.globalcache.com/wp-content/uploads/2025/04/ds_flex.pdf",
    searchTerms: ["flex-ip-p", "itach flex", "flex ip", "global cache", "ir over ip", "flex link", "dwav"],
    widthMm: 31, heightMm: 20.8, depthMm: 65.5,
    powerDrawW: 1.3,
    voltage: "5 V DC 250 mA or 802.3af PoE",
    unitCost: 118.25,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // iTach Flex wired IP-to-IR/serial/relay/sensor endpoint with PoE (wired model). 2.58 x 1.22 x 0.82 in L x W x H = 65.5 L x 31.0 W x 20.8 H mm. Power input 5 V DC at 250 mA (adapter or USB micro cable) or 802.3af PoE (this model). 10/100 RJ45. One 4-conductor TRRS Flex Link port needs a Flex Link cable (sold separately). Datasheet is the generic iTach Flex sheet (rev 2016) covering wired, PoE and WiFi versions.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "RJ45 10/100 Mbit, DHCP or static IP; 802.3af PoE powers the unit." },
      { ...port("Flex Link", "ir", "bidirectional", "trs-eighth"), notes: "4-conductor (TRRS) 3.5 mm port; function set by Flex Link cable: IR out, IR blaster, tri-port, serial RS-232/485, relay, sensor. Cable sold separately." },
      { ...port("USB Micro Power", "power", "input", "usb-mini"), notes: "Micro USB adapter cable, 5 V DC 250 mA, alternative to PoE." },
    ],
  },
  {
    id: "2ef359e4-a1b5-4bcd-8ec2-dc6c1e4aef43",
    deviceType: "adapter",
    label: "Ubiquiti UACC-OM-MM-10G-D SFP+ Multi-Mode Module (2-pack)",
    shortName: "UACC-OM-MM-10G-D",
    manufacturer: "Ubiquiti", modelNumber: "UACC-OM-MM-10G-D-2",
    referenceUrl: "https://dl.ubnt.com/ds/uacc-om-mm_ds",
    searchTerms: ["uacc-om-mm-10g-d", "10g sfp+ module", "multi-mode sfp+", "ubiquiti fiber module", "10g-d-2", "dwav"],
    powerDrawW: 0.8,
    voltage: "3.3 V from SFP+ cage, 0.8 W",
    unitCost: 38,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 10 Gbps multi-mode duplex LC SFP+ transceiver, sold as a 2-pack (-2): one module record, one fibre port per module. 850 nm TX/RX, up to 300 m (maker datasheet; Ubiquiti tech-specs page says 300 m OM3 / 400 m OM4), max 0.8 W per module (datasheet). Runs at 1 or 10 Gbps. Not rack gear; no published dimensions or weight.
    ports: [
      { ...port("LC Duplex Fibre", "fiber", "bidirectional", "lc"), linkSpeed: "10G", notes: "SFP+ 850 nm multi-mode, LC UPC duplex, 1/10 Gbps, up to 300 m (OM3). One module per sleeve; pack contains two." },
    ],
  },
  {
    id: "b6117ede-f508-4698-a074-cadaaa2ce1b4",
    deviceType: "network-switch",
    label: "Netgear M4250-40G8F-PoE+ (GSM4248P)",
    shortName: "GSM4248P",
    manufacturer: "Netgear", modelNumber: "GSM4248P-100NAS",
    referenceUrl: "https://www.downloads.netgear.com/files/GDC/M4250/M4250_Datasheet.pdf",
    searchTerms: ["gsm4248p", "m4250-40g8f-poe+", "m4250", "av line", "netgear 48 port", "gsm4248p-100nas", "dwav"],
    widthMm: 440, heightMm: 43.2, depthMm: 400, weightKg: 5.851,
    powerDrawW: 624.8,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 3304.46,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 480,
    dwavVerified: true,
    ports: [
      { ...port("Ethernet 1 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 2 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 3 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 4 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 5 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 6 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 7 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 8 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 9 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 10 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 11 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 12 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 13 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 14 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 15 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 16 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 17 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 18 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 19 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 20 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 21 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 22 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 23 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 24 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 25 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 26 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 27 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 28 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 29 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 30 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 31 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 32 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 33 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 34 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 35 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 36 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 37 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 38 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 39 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("Ethernet 40 (PoE+)", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, linkSpeed: "1G", notes: "10/100/1000BASE-T, 802.3at PoE+ source up to 30 W; shared 480 W budget." },
      { ...port("SFP 1", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 2", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 3", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 4", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 5", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 6", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 7", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("SFP 8", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, linkSpeed: "1G", notes: "1000BASE-X SFP slot (1G only)." },
      { ...port("OOB Management", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Rear 1G out-of-band management port." },
      { ...port("Console (RJ45 RS-232)", "serial", "bidirectional", "rj45"), notes: "Rear RJ45 RS-232 console." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Rear USB-C console." },
      { ...port("USB-A Storage", "usb", "output", "usb-a"), notes: "USB-A storage port (config / firmware)." },
      { ...port("AC Power", "power", "input", "iec"), notes: "Fixed C14 inlet, 1 x AC supply." },
    ],
  },
  {
    id: "18f28282-60b3-4fc7-a331-3d17c13ac435",
    deviceType: "adapter",
    label: "Netgear AGM731F 1000BASE-SX SFP Module",
    shortName: "AGM731F",
    manufacturer: "Netgear", modelNumber: "AGM731F",
    referenceUrl: "https://www.netgear.com/business/wired/switches/accessories/agm731f/",
    searchTerms: ["agm731f", "1000base-sx", "sfp gbic", "netgear sfp", "multimode sfp", "dwav"],
    unitCost: 188.26,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    ports: [
      { ...port("LC Duplex Fibre", "fiber", "bidirectional", "lc"), linkSpeed: "1G", notes: "1000BASE-SX 850 nm multimode, LC duplex, 1 Gbps; up to 550 m OM3, 1,000 m OM4, 275 m OM1." },
    ],
  },
  {
    id: "5a7d6af0-2ee1-47e6-a491-b6e445effcab",
    deviceType: "video-bar",
    label: "Cisco Room Bar",
    shortName: "Room Bar",
    manufacturer: "Cisco", modelNumber: "CS-BAR-K9",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-room-series/webex-room-bar-ds.html",
    searchTerms: ["room bar", "cs-bar", "cs-bar-k9", "ttc7-28", "webex room bar", "dwav"],
    widthMm: 534, heightMm: 82, depthMm: 64, weightKg: 1.497,
    voltage: "12 V DC (PSU-12VDC-86W)",
    dwavVerified: true,
    // Room Bar video bar (also BYOD CS-BAR-*-UK9), 534 W x 82 H x 64 D mm, 1.5 kg. 12 MP, 120 x 95 deg FOV, 5x digital zoom, 4-element mic array 3 m, stereo speakers 93 dB SPL. 14.3 W active meeting, 8.2 W idle, 7 W networked standby.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("USB-C In", "usb", "input", "usb-c"), notes: "Video in, up to 3840x2160p30." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("Mic In (analog)", "analog-audio", "input", "trs-eighth"), notes: "One analog microphone input." },
      { ...port("USB-C / DisplayPort", "usb", "bidirectional", "usb-c"), notes: "DisplayPort/USB-C audio/video in and out." },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("Micro-USB (service)", "usb", "bidirectional", "usb-micro"), notes: "Service port." },
      { ...port("Ethernet LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 100/1000, external network." },
      { ...port("Ethernet PoE (Navigator)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 100/1000 PoE source for direct Room Navigator pairing; class not published." },
      { ...port("Ethernet PoE (IP mic)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 100/1000 PoE source for one Cisco IP microphone; class not published." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "12 V DC, PSU-12VDC-86W (100-240 V AC)." },
    ],
  },
  {
    id: "7992386d-a32e-4165-96f9-213347c6cd5d",
    deviceType: "codec",
    label: "Cisco Codec Pro G2",
    shortName: "Codec Pro G2",
    manufacturer: "Cisco", modelNumber: "CS-CPRO-K9",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-room-series/room-kit-pro-g2-ds.html",
    searchTerms: ["codec pro g2", "room kit pro g2", "cs-cpro-k9", "cs-cpro", "dwav"],
    widthMm: 434, heightMm: 66, depthMm: 252, weightKg: 2.812,
    voltage: "AC 100-240 V, 270 W PSU",
    dwavVerified: true,
    // Codec Pro G2: 434 x 66 x 252 mm (16.9 x 2.6 x 9.9 in), 2.8 kg. 66 mm is 1.5 RU; Cisco says rack ears are supported but gives no U figure (u=2 is rounded up). Max/typical power not published.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, EDID, CEC 2.0." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, EDID, CEC 2.0." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, EDID, CEC 2.0." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, EDID, CEC 2.0. HDCP 2.3 on HDMI 4." },
      { ...port("HDMI In 5", "hdmi", "input", "hdmi"), notes: "HDMI 2.0, EDID, CEC 2.0." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI 2.0, CEC 2.0." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI 2.0, CEC 2.0." },
      { ...port("HDMI Out 3", "hdmi", "output", "hdmi"), notes: "HDMI 2.0, CEC 2.0." },
      { ...port("USB-C Video In", "usb", "input", "usb-c"), notes: "DisplayPort Alt mode, up to 5120x2160p30." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 3.2 Gen 2x1." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 3.2 Gen 2x1." },
      { ...port("USB-C Passthrough (BYOD)", "usb", "bidirectional", "usb-c"), notes: "USB 3.2 Gen 1, up to 15 W out." },
      { ...port("Micro-USB (service)", "usb", "bidirectional", "usb-micro"), notes: "Service port." },
      { ...port("Mic In 1", "analog-audio", "input", "phoenix"), notes: "3.5 mm Euroblock, 48 V phantom." },
      { ...port("Mic In 2", "analog-audio", "input", "phoenix"), notes: "3.5 mm Euroblock, 48 V phantom." },
      { ...port("Mic In 3", "analog-audio", "input", "phoenix"), notes: "3.5 mm Euroblock, 48 V phantom." },
      { ...port("Mic In 4", "analog-audio", "input", "phoenix"), notes: "3.5 mm Euroblock, 48 V phantom." },
      { ...port("Line Out 1", "analog-audio", "output", "phoenix"), notes: "3.5 mm Euroblock, balanced." },
      { ...port("Line Out 2", "analog-audio", "output", "phoenix"), notes: "3.5 mm Euroblock, balanced." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "1x4 3.5 mm Euroblock GPIO." },
      { ...port("Ethernet LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000." },
      { ...port("Ethernet IP Peripherals", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "10G", notes: "RJ45 10/100/1000/2.5G/5G/10G for IP peripherals." },
      { ...port("Ethernet PoE 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 3", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 4", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 5", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 6", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 7", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("Ethernet PoE 8", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE/PoE+/PoE++ (802.3bt) source; 120 W total across 8 ports." },
      { ...port("AC Power In", "power", "input", "other"), notes: "100-240 V AC, 50/60 Hz; PSU rated max 270 W." },
    ],
  },
  {
    id: "8caa0a72-db09-466a-bfa1-8d5138f7d9d6",
    deviceType: "ptz-camera",
    label: "Cisco PTZ 4K Camera",
    shortName: "PTZ 4K",
    manufacturer: "Cisco", modelNumber: "CS-CAM-PTZ4K",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/collaboration-peripherals/webex-ptz-4k-camera-ds.html",
    searchTerms: ["ptz 4k", "p4k", "cs-cam-ptz4k", "webex ptz 4k camera", "dwav"],
    widthMm: 158, heightMm: 177, depthMm: 200, weightKg: 1.724,
    voltage: "12 V DC 3 A / AC / PoE+",
    dwavVerified: true,
    // 158 W x 177 H (max tilt) x 200 D mm, 1.7 kg. Tilt -20 to +90 deg.
    ports: [
      { ...port("Ethernet (PoE+)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 25.5, linkSpeed: "100M", notes: "RJ45 10/100, VISCA over IP control; PoE+ 802.3at optional." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0, up to 3840x2160p30 / 1080p60." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "12 V DC, 3 A (or AC adapter / PoE+)." },
    ],
  },
  {
    id: "f65c6c56-02ae-4104-a594-cd72a435d28c",
    deviceType: "codec",
    label: "Cisco Codec EQ",
    shortName: "Codec EQ",
    manufacturer: "Cisco", modelNumber: "CS-CODEC-EQ-K9",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/room-kit-eq-ds.html",
    searchTerms: ["codec eq", "room kit eq", "cs-codec-eq", "cs-codec-eq-k9", "dwav"],
    widthMm: 473, heightMm: 44, depthMm: 202, weightKg: 2.313,
    voltage: "AC 100-240 V, 50/60 Hz",
    dwavVerified: true,
    // Codec EQ for Room Kit EQ: 473 x 44 x 202 mm (18.6 x 1.7 x 8 in), 2.33 kg, rack ears optional (CS-CODEC-EQ-RCK). 18 W active/idle, 15 W standby. Quad Camera is a separate item.
    ports: [
      { ...port("USB-C In", "usb", "input", "usb-c"), notes: "Video in up to 3840x2160p30." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 3", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("Analog In 1", "analog-audio", "input", "trs-eighth"), notes: "Mini-jack analog in." },
      { ...port("Analog In 2", "analog-audio", "input", "trs-eighth"), notes: "Mini-jack analog in." },
      { ...port("Analog In 3", "analog-audio", "input", "trs-eighth"), notes: "Mini-jack analog in." },
      { ...port("Line Out", "analog-audio", "output", "trs-eighth"), notes: "Analog line out." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 3.0, up to 1.5 A charging." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 3.0, up to 1.5 A charging." },
      { ...port("USB-A 3", "usb", "bidirectional", "usb-a"), notes: "USB 3.0, up to 1.5 A charging." },
      { ...port("USB-A 4", "usb", "bidirectional", "usb-a"), notes: "USB 3.0, up to 1.5 A charging." },
      { ...port("USB-C Passthrough (BYOD)", "usb", "bidirectional", "usb-c"), notes: "USB 3.2 Gen 1, up to 15 W out. Same physical connector as USB-C In: the codec has one USB-C port." },
      { ...port("Micro-USB (service)", "usb", "bidirectional", "usb-micro"), notes: "Service port." },
      { ...port("Ethernet LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000." },
      { ...port("Ethernet PoE++ 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE++ (802.3bt) source, 90 W total across 4 ports." },
      { ...port("Ethernet PoE++ 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE++ (802.3bt) source, 90 W total across 4 ports." },
      { ...port("Ethernet PoE++ 3", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE++ (802.3bt) source, 90 W total across 4 ports." },
      { ...port("Ethernet PoE++ 4", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE++ (802.3bt) source, 90 W total across 4 ports." },
      { ...port("AC Power In", "power", "input", "other"), notes: "100-240 V AC, 50/60 Hz." },
    ],
  },
  {
    id: "d84bce38-aa4f-4f33-af2e-2d1eabfa1383",
    deviceType: "video-bar",
    label: "Cisco Room Bar Pro",
    shortName: "Room Bar Pro",
    manufacturer: "Cisco", modelNumber: "CS-BARPRO-K9",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-room-series/room-bar-pro-ds.html",
    searchTerms: ["room bar pro", "cs-barpro", "ttc4-01", "dwav"],
    widthMm: 960, heightMm: 110, depthMm: 90, weightKg: 4.491,
    voltage: "AC 100-240 V, 50/60 Hz",
    dwavVerified: true,
    // Dual camera (112 deg wide + 70 deg tele, 48 MP each, tilt -2 to +20 deg, 5x digital / 10x AI virtual lens). 16-element mic array 4 m, up to 8 IP mics. Avg 20 W, 12.7 W networked standby, 1 W standby. 9.86 lb (4.47 kg).
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("USB-C Video In", "usb", "input", "usb-c"), notes: "Up to 3840x2160p30." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 3", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("Line In 1", "analog-audio", "input", "trs-eighth"), notes: "Analog line/mic in." },
      { ...port("Line In 2", "analog-audio", "input", "trs-eighth"), notes: "Analog line/mic in." },
      { ...port("Line Out", "analog-audio", "output", "trs-eighth"), notes: "Analog line out." },
      { ...port("USB-C / DisplayPort", "usb", "bidirectional", "usb-c"), notes: "DisplayPort/USB-C audio/video in and out." },
      { ...port("USB-C (BYOD)", "usb", "bidirectional", "usb-c"), notes: "BYOD USB-C." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("Micro-USB (service)", "usb", "bidirectional", "usb-micro"), notes: "Service port." },
      { ...port("Ethernet LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, external network." },
      { ...port("Ethernet PoE 1 (Navigator)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, 802.3af 15.4 W source for Room Navigator." },
      { ...port("Ethernet PoE 2 (AV over IP)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, 802.3af 15.4 W source for AV over IP/audio peripherals." },
      { ...port("Ethernet PoE 3 (AV over IP)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, 802.3af 15.4 W source for AV over IP/audio peripherals." },
      { ...port("AC Power In", "power", "input", "other"), notes: "100-240 V AC, 50/60 Hz, built-in supply." },
    ],
  },
  {
    id: "2428897c-f397-4003-8798-29ca399067ef",
    deviceType: "codec",
    label: "Cisco Codec Pro",
    shortName: "Codec Pro",
    manufacturer: "Cisco", modelNumber: "CS-CODEC-PRO-K9",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-room-series/datasheet-c78-741052.html",
    searchTerms: ["codec pro", "room kit pro", "cs-codec-pro", "cs-codec-pro-k9", "ttc6-13", "dwav"],
    widthMm: 436, heightMm: 66, depthMm: 231, weightKg: 3.311,
    voltage: "100-240 V AC, 1.3-0.6 A",
    dwavVerified: true,
    // Codec Pro: 436 x 66 x 231 mm (17.1 x 2.6 x 9.1 in), 3.3 kg. Cisco: 1.5 RU (u=2 is rounded up). Power consumption not listed for the codec.
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "Up to 1080p60." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "Up to 1080p60." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("HDMI In 5", "hdmi", "input", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("SDI In", "sdi", "input", "bnc"), notes: "3G-SDI/HD-SDI up to 1080p60. HD-BNC connector (installation guide)." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p60." },
      { ...port("HDMI Out 3", "hdmi", "output", "hdmi"), notes: "Up to 3840x2160p30." },
      { ...port("Mic In 1", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 2", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 3", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 4", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 5", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 6", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 7", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Mic In 8", "analog-audio", "input", "phoenix"), notes: "Euroblock, 48 V phantom." },
      { ...port("Line Out 1", "analog-audio", "output", "phoenix"), notes: "Balanced line level, Euroblock." },
      { ...port("Line Out 2", "analog-audio", "output", "phoenix"), notes: "Balanced line level, Euroblock." },
      { ...port("Line Out 3", "analog-audio", "output", "phoenix"), notes: "Balanced line level, Euroblock." },
      { ...port("Line Out 4", "analog-audio", "output", "phoenix"), notes: "Balanced line level, Euroblock." },
      { ...port("Line Out 5", "analog-audio", "output", "phoenix"), notes: "Balanced line level, Euroblock." },
      { ...port("Line Out 6", "analog-audio", "output", "phoenix"), notes: "Balanced line level, Euroblock." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB-A." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB-A." },
      { ...port("USB-B", "usb", "bidirectional", "usb-b"), notes: "USB-B." },
      { ...port("Micro-USB (service)", "usb", "bidirectional", "usb-micro"), notes: "Service port." },
      { ...port("Ethernet LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000." },
      { ...port("Ethernet Camera 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, direct pairing with a camera (control)." },
      { ...port("Ethernet Camera 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, direct pairing with a camera (control)." },
      { ...port("Ethernet PoE (Navigator)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE source for Room Navigator." },
      { ...port("Ethernet PoE (IP peripherals)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000 PoE source for IP peripherals incl. Cisco IP mics." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "Euroblock 3.5 mm: +12 V and GPIO 1-4." },
      { ...port("COM", "serial", "bidirectional", "phoenix"), notes: "COM port, Euroblock 3.5 mm." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "100-240 V AC, 50/60 Hz, 1.3-0.6 A." },
    ],
  },
  {
    id: "31cbf245-baed-4f5f-93eb-99eb85fb0de7",
    deviceType: "wired-mic",
    label: "Cisco Ceiling Microphone Pro",
    shortName: "Ceiling Mic Pro",
    manufacturer: "Cisco", modelNumber: "CS-MIC-CLGPRO",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/collaboration-peripherals/ceiling-microphone-pro-ds.html",
    searchTerms: ["ceiling microphone pro", "cs-mic-clgpro", "ttc5-19", "cisco ip microphone", "dwav"],
    widthMm: 420, heightMm: 48, depthMm: 420, weightKg: 2.54,
    powerDrawW: 4.5,
    voltage: "PoE 802.3af Class 2",
    dwavVerified: true,
    // Ceiling Microphone Pro: 420 x 420 mm, 48 mm high, 2.54 kg, 64-element array, 8 adaptive beams, 3.5 m (11.5 ft) radius, up to 8 per host. Built-in 100x100 VESA pattern; wire hanging, ceiling bracket or drop-grid kits. White CS-MIC-CLGPRO, black -C.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 4.5, notes: "RJ45; PoE Class 2, 4.5 W max. Speed not published." },
    ],
  },
  {
    id: "931e0a9e-f37b-40b3-9273-f00ade1c9e07",
    deviceType: "touch-controller",
    label: "Logitech Tap IP",
    shortName: "Tap IP",
    manufacturer: "Logitech", modelNumber: "952-000085",
    referenceUrl: "https://www.logitech.com/content/dam/logitech/en/video-collaboration/pdf/tap-ip.pdf",
    searchTerms: ["tap ip", "952-000085", "logitech tap", "touch controller", "dwav"],
    widthMm: 246.2, heightMm: 56.1, depthMm: 171.3, weightKg: 0.998,
    voltage: "PoE 802.3af Class 3",
    dwavVerified: true,
    // 10.1 in touch controller for Logitech room systems, 246.2 W x 56.1 H x 171.3 D mm, 1.0 kg. Single PoE cable (802.3af Class 3), Ethernet 10/100, Wi-Fi 802.11a/b/g/n/ac, Bluetooth 5.0, 100 x 100 mm VESA FDMI.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "100M", notes: "RJ45 10/100 Mbps; PoE IEEE 802.3af Type 1 Class 3. Only supply." },
    ],
  },
  {
    id: "4031010f-ff88-42ca-92e3-f08c1b3d5417",
    deviceType: "digital-signage-player",
    label: "IAdea XMP-8552",
    shortName: "XMP-8552",
    manufacturer: "IAdea", modelNumber: "XMP-8552",
    referenceUrl: "https://www.iadea.com/wp-content/uploads/XMP-8552_Web-version.pdf",
    searchTerms: ["xmp-8552", "iadea", "signage player", "xmp-8550", "dwav"],
    widthMm: 166, heightMm: 27, depthMm: 125.5, weightKg: 0.454,
    voltage: "12 V DC 1.5 A or PoE 802.3af",
    dwavVerified: true,
    // Android 12 4K kiosk processor / signage player, aluminium case 166 x 27 x 125.5 mm, 460 g. Gigabit Ethernet, dual-band Wi-Fi, HDMI 2.0 4K60.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "Gigabit Ethernet; 802.3af PoE ready." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0 up to 3840x2160p60." },
      { ...port("USB 2.0", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB 3.0", "usb", "bidirectional", "usb-a"), notes: "USB 3.0 Type-A." },
      { ...port("Micro-USB", "usb", "bidirectional", "usb-micro"), notes: "Micro USB." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm analog stereo." },
      { ...port("Antenna", "rf", "bidirectional", "other"), notes: "External antenna port (connector not stated)." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "12 V DC, 1.5 A adapter." },
    ],
  },
  {
    id: "2e7fb49e-c33d-4193-8aa6-1c9366ef0e7c",
    deviceType: "wired-mic",
    label: "Logitech Rally Mic Pod",
    shortName: "Rally Mic Pod",
    manufacturer: "Logitech", modelNumber: "989-000430",
    referenceUrl: "https://www.logitech.com/content/dam/logitech/en/video-collaboration/pdf/rally-accessories-datasheet.pdf",
    searchTerms: ["rally mic pod", "989-000430", "952-000038", "logitech mic pod", "dwav"],
    widthMm: 102, heightMm: 21, depthMm: 102,
    voltage: "Powered from Rally bar/hub",
    dwavVerified: true,
    // Expansion beamforming mic for Rally Bar / Bar Mini / Rally: 4 omni mics forming 8 beams, 4.5 m (15 ft) pickup, 90 Hz-16 kHz, captive 2.95 m 12-pin cable, 12-pin daisy-chain input. Graphite 989-000430, white 952-000038 (plenum rated). Not an Ethernet device.
    ports: [
      { ...port("Output (captive cable)", "analog-audio", "output", "multipin"), notes: "Captive 2.95 m (9.6 ft) 12-pin cable to the bar or a Mic Pod Hub." },
      { ...port("Daisy-chain Input", "analog-audio", "input", "multipin"), notes: "12-pin input to chain further Mic Pods or a Hub." },
    ],
  },
  {
    id: "705c4509-d26a-4ef9-b979-6fe2947669b7",
    deviceType: "wireless-presentation",
    label: "WolfVision Cynap Pro",
    shortName: "Cynap Pro",
    manufacturer: "WolfVision", modelNumber: "Cynap Pro",
    referenceUrl: "https://wolfvision.com/media/2174/download/WolfVision_Cynap_Pro_Product_Sheet_EN.pdf?v=3",
    searchTerms: ["cynap pro", "wolfvision cynap", "vsolution matrix", "dwav"],
    widthMm: 428, heightMm: 88.2, depthMm: 218.7, weightKg: 4.491,
    powerDrawW: 105,
    voltage: "AC mains, max 105 W",
    dwavVerified: true,
    // Cynap Pro: 428 x 218.7 x 88.2 mm (L x W x H), 4.5 kg, max 105 W, rackmount/table mount kit included (2 LAN 1GigE, Wi-Fi 5, Bluetooth).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 1.4, up to 2160p30." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 1.4, up to 2160p30." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDCP 1.4, up to 2160p60/30." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDCP 1.4, up to 2160p60/30." },
      { ...port("Line In", "analog-audio", "input", "other"), notes: "Line in (connector not stated)." },
      { ...port("Line Out", "analog-audio", "output", "other"), notes: "Line out (connector not stated)." },
      { ...port("USB 3.0 Rear 1", "usb", "bidirectional", "usb-a"), notes: "Rear USB 3.0." },
      { ...port("USB 3.0 Rear 2", "usb", "bidirectional", "usb-a"), notes: "Rear USB 3.0." },
      { ...port("USB 3.0 Rear 3", "usb", "bidirectional", "usb-a"), notes: "Rear USB 3.0." },
      { ...port("USB 3.0 Rear 4", "usb", "bidirectional", "usb-a"), notes: "Rear USB 3.0." },
      { ...port("USB 2.0 Front 1", "usb", "bidirectional", "usb-a"), notes: "Front USB 2.0." },
      { ...port("USB 2.0 Front 2", "usb", "bidirectional", "usb-a"), notes: "Front USB 2.0." },
      { ...port("Ethernet LAN 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 1 GbE; LAN 2 reserved for WolfVision identity/protected networks." },
      { ...port("Ethernet LAN 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "RJ45 1 GbE; LAN 2 reserved for WolfVision identity/protected networks." },
      { ...port("AC Power In", "power", "input", "other"), notes: "Power cable supplied; max 105 W." },
    ],
  },
  {
    id: "afd11b11-e8f0-4789-8992-7b74e7008f92",
    deviceType: "video-bar",
    label: "Barco ClickShare Bar Core",
    shortName: "ClickShare Bar Core",
    manufacturer: "Barco", modelNumber: "R9861632USB1",
    referenceUrl: "https://assets.barco.com/m/76d5905aeb50db55/original/ClickShare-Bar-Core-en-Spec-sheet.pdf",
    searchTerms: ["clickshare bar core", "r9861632usb1", "clickshare", "cb core", "dwav"],
    widthMm: 640, heightMm: 98, depthMm: 101, weightKg: 2.495,
    powerDrawW: 65,
    voltage: "110/220 V AC adapter or USB-C",
    unitCost: 2650,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // ClickShare Bar Core (US, 1 button): 98 H x 640 W x 101 D mm, 2.5 kg, 4K camera 3x zoom/ePTZ '120FOV' (axis not stated), 6 MEMS mics 4 m (13 ft), 2x 10 W 8 ohm speakers. Video out 4K30 over USB-C DP Alt (or HDMI 1.4b per sheet).
    ports: [
      { ...port("USB-C Display Out", "usb", "output", "usb-c"), notes: "USB-C 3.1 with DP Alt mode to the screen, up to 3840x2160p30." },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-C (side)", "usb", "bidirectional", "usb-c"), notes: "USB-C 2.0, side." },
      { ...port("Ethernet LAN", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1 Gbit LAN." },
      { ...port("USB-C Power In (back)", "power", "input", "usb-c"), notes: "Alternative to the AC adapter; 5-20 W operational, 65 W max." },
    ],
  },
  {
    id: "09c46f89-5310-4ab8-bd8a-57535fe3306b",
    deviceType: "network-switch",
    label: "Cisco Catalyst C1200-8FP-2G",
    shortName: "C1200-8FP-2G",
    manufacturer: "Cisco", modelNumber: "C1200-8FP-2G",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-1200-series-switches/nb-06-cat1200-ser-data-sheet-cte-en.html",
    searchTerms: ["c1200-8fp-2g", "catalyst 1200", "cisco poe switch", "c1200", "dwav"],
    widthMm: 268, heightMm: 44, depthMm: 185, weightKg: 1.542,
    powerDrawW: 145.4,
    voltage: "145.44 W max incl. PoE load",
    unitCost: 459.58,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    poeBudgetW: 120,
    dwavVerified: true,
    // Catalyst 1200 8-port Gigabit PoE+ managed switch, 268 W x 44 H x 185 D mm, 1.53 kg; optional 19 in bracket kit RCKMNT-CMPCT-1K=. Power worst case 14.59 W system, 145.44 W with PoE (110 V), idle 9.75 W.
    ports: [
      { ...port("PoE+ Port 1", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 2", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 3", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 4", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 5", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 6", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 7", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("PoE+ Port 8", "ethernet", "bidirectional", "rj45"), poeSourceW: 30, addressable: true, linkSpeed: "1G", notes: "RJ45 10/100/1000, PoE+ source (802.3at), up to 30 W; 120 W shared budget." },
      { ...port("Uplink Combo 1 (RJ45)", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Gigabit copper side of a copper/SFP combo; only one of RJ45 or SFP is active." },
      { ...port("Uplink Combo 2 (RJ45)", "ethernet", "bidirectional", "rj45"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "Gigabit copper side of a copper/SFP combo; only one of RJ45 or SFP is active." },
      { ...port("Uplink Combo 1 (SFP)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "SFP (1G) side of the combo port; shares the port with the RJ45." },
      { ...port("Uplink Combo 2 (SFP)", "ethernet", "bidirectional", "sfp"), poeSourceW: 0, addressable: true, linkSpeed: "1G", notes: "SFP (1G) side of the combo port; shares the port with the RJ45." },
      { ...port("Console (RJ45)", "serial", "bidirectional", "rj45"), notes: "Cisco standard RJ-45 console." },
      { ...port("Console (USB-C)", "usb", "bidirectional", "usb-c"), notes: "Front USB-C for console and file/image management." },
      { ...port("AC Power In", "power", "input", "other"), notes: "Mains; max 145.44 W with PoE at 110 V." },
    ],
  },
  {
    id: "44ad184c-0684-43b3-a6fa-4ebe2ca9d711",
    deviceType: "touch-controller",
    label: "Logitech Tap Scheduler",
    shortName: "Tap Scheduler",
    manufacturer: "Logitech", modelNumber: "952-000091",
    referenceUrl: "https://www.logitech.com/content/dam/logitech/en/video-collaboration/pdf/tap-scheduler-datasheet.pdf",
    searchTerms: ["tap scheduler", "952-000091", "room scheduling panel", "dwav"],
    widthMm: 246.2, heightMm: 165, depthMm: 28.5, weightKg: 0.68,
    voltage: "PoE 802.3af Class 3",
    unitCost: 999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 10.1 in room scheduling panel, device only 165 H x 246.2 W x 28.5 D mm, 0.7 kg; surface mounted depth 31.4 mm; mullion mounted 292.6 W x 44.5 D mm. Ethernet 10/100, Wi-Fi 802.11a/b/g/n/ac, 100x100 VESA FDMI.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "100M", notes: "RJ45 10/100 Mbps; PoE 802.3af Type 1 Class 3." },
    ],
  },
  {
    id: "7a6b9256-05c0-43e2-9bac-662fe4b29a63",
    deviceType: "video-bar",
    label: "Logitech MeetUp 2",
    shortName: "MeetUp 2",
    manufacturer: "Logitech", modelNumber: "960-001691",
    referenceUrl: "https://www.logitech.com/content/dam/logitech/en/video-collaboration/pdf/meetup2-datasheet.pdf",
    searchTerms: ["meetup 2", "960-001691", "logitech meetup2", "conference camera", "dwav"],
    widthMm: 469.2, heightMm: 73.3, depthMm: 73, weightKg: 1.814,
    voltage: "19 V DC, 2.1 A (PSU)",
    unitCost: 999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // All-in-one USB conference camera, 469.2 W x 73.3 H x 73 D mm, 1.8 kg. 120/113/80 deg FOV, 4x digital zoom, digital pan +/-48 and tilt +/-32 at 4x; 6 MEMS mics 7 m; 55 mm speaker 8 W 4 ohm. PSU 19 V 2.1 A.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi") },
      { ...port("HDMI Out", "hdmi", "output", "hdmi") },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.1 Type-C to the room PC / laptop." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1G RJ45." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC, 2.1 A, 100-240 V AC supply." },
    ],
  },
  {
    id: "a828a04c-cdad-4d84-80ec-766f4df41064",
    deviceType: "camera",
    label: "Logitech Sight",
    shortName: "Sight",
    manufacturer: "Logitech", modelNumber: "960-001503",
    referenceUrl: "https://futureisnow.logitech.com/content/dam/logitech/en/video-collaboration/pdf/sight-datasheet.pdf",
    searchTerms: ["logitech sight", "960-001503", "tabletop camera", "dwav"],
    widthMm: 169, heightMm: 299, depthMm: 169, weightKg: 1.497,
    voltage: "PoE+ 802.3at Type 2",
    unitCost: 2199,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Tabletop AI companion camera for Rally Bar / Bar Mini, table-mounted 299 H x 169 x 169 mm (grommet mounted 291.2 H x 93.4 x 93.4 mm), 1.5 kg. Dual lens up to 4K, 180x97 deg per lens, 7 mics 2.3 m (7.5 ft) radius. Ships with a Sight dongle and mic pod dongle.
    ports: [
      { ...port("RJ45 Audio/Video (USB over CAT)", "usb", "bidirectional", "rj45"), notes: "Audio/video data over USB on CAT6A to the Sight dongle, max 20 m." },
      { ...port("RJ45 PoE", "power", "input", "rj45"), poeDrawW: 25.5, notes: "802.3at Type 2 PoE+ or equivalent supply." },
      { ...port("RJ45 Mic Pod Daisy-chain", "analog-audio", "bidirectional", "rj45"), notes: "Daisy-chain for Rally Mic Pods." },
    ],
  },
  {
    id: "eab53c2b-3d49-415a-9f1d-9e9339b6b2a3",
    deviceType: "speaker",
    label: "TruAudio GG-8 Ghost 8 in In-Ceiling",
    shortName: "GG-8",
    manufacturer: "TruAudio", modelNumber: "GG-8",
    referenceUrl: "https://www.multithread.co.uk/wp-content/uploads/2020/09/Onesheetghost-series2.compressed.pdf",
    searchTerms: ["gg-8", "truaudio ghost", "8 inch in-ceiling", "glass fiber in-ceiling", "dwav"],
    widthMm: 264, heightMm: 111, depthMm: 264,
    voltage: "Passive speaker, 8 ohm",
    unitCost: 404,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 8 in white glass-fiber woofer + 1 in titanium swivel tweeter, 34-20k Hz, 91 dB (2.83 V/1 m), 5-150 W, 8 ohm. Finish 10.4 in (264 mm) dia, 4.4 in (111 mm) deep; cutout 9.9 in (251 mm) dia; frameless Ghost grill. No 70 V transformer listed.
    ports: [
      { ...port("Speaker Input", "speaker-level", "input", "other"), notes: "8 ohm passive input; terminal type not stated on the one-sheet." },
    ],
  },
  {
    id: "9418c1d0-c250-4305-938f-4e30c8cbc13d",
    deviceType: "subwoofer",
    label: "Fulcrum Acoustic Sub218L Dual 18 in Subwoofer",
    shortName: "Sub218L",
    manufacturer: "Fulcrum Acoustic", modelNumber: "Sub218L",
    referenceUrl: "https://pa-pro.ru/fileadmin/pdf/fulcrum/Prod-Spec-Sub218L-v5.pdf",
    searchTerms: ["sub218l", "fulcrum sub", "dual 18 subwoofer", "dwav"],
    widthMm: 1143, heightMm: 525, depthMm: 762, weightKg: 73.936,
    voltage: "Passive sub, 4 ohm (2x8 ohm)",
    unitCost: 3670,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Dual 18 in direct-radiating sub, 24-152 Hz with DSP, 2400 W @ 4 ohm (2 x 1200 W @ 8 ohm), 143 dB peak half space. 2 Neutrik NL4 Speakon (pin 1 LF1, pin 2 LF2). 12 M10 eye-bolt points. Needs external DSP.
    ports: [
      { ...port("Speakon NL4 A", "speaker-level", "input", "speakon"), notes: "Pin 1+/-: LF1, pin 2+/-: LF2 (single amp: both woofers on one amp channel pair; dual-amp: separate)." },
      { ...port("Speakon NL4 B", "speaker-level", "passthrough", "speakon"), notes: "Second NL4, same pinout (parallel link)." },
    ],
  },
  {
    id: "3fa0f70a-e6f2-4ef6-b68e-c514c9e59268",
    deviceType: "speaker",
    label: "TruAudio AcoustiScape AS-1 Landscape Speaker",
    shortName: "AS-1",
    manufacturer: "TruAudio", modelNumber: "AS-1",
    referenceUrl: "https://www.multithread.co.uk/wp-content/uploads/2020/09/OnesheetAS-1-2-3c_rcWguCE.pdf",
    searchTerms: ["as-1", "acoustiscape", "landscape speaker", "outdoor speaker", "70v landscape", "dwav"],
    widthMm: 137, heightMm: 175, depthMm: 137,
    voltage: "Passive, 8 ohm / 70V / 100V",
    unitCost: 329,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4.5 in polypropylene woofer + 0.75 in silk dome, 80-20k Hz, 85 dB. 80 W RMS, 8 ohm or 70V/100V; 70V taps 2/4/8/15/30 W, 100V '6 W - 30 W selectable' (individual taps not listed). 6.9 in (175 mm) long x 5.4 in (137 mm) dia, ground stake; AS-BASE surface bracket optional.
    ports: [
      { ...port("Speaker Input", "speaker-level", "input", "other"), notes: "Direct-burial lead; 8 ohm or 70V/100V transformer tap selection; terminal type not stated on the one-sheet." },
    ],
  },
  {
    id: "f5d2e419-e1d7-4240-a065-c6376d732ced",
    deviceType: "subwoofer",
    label: "TruAudio SubTerrain ST-SUB-10 Underground Subwoofer",
    shortName: "ST-SUB-10",
    manufacturer: "TruAudio", modelNumber: "ST-SUB-10",
    referenceUrl: "https://www.multithread.co.uk/wp-content/uploads/2020/09/OnesheetSubTerrainFINAL.pdf",
    searchTerms: ["st-sub-10", "subterrain", "underground subwoofer", "10 inch sub", "dwav"],
    widthMm: 420, heightMm: 730, depthMm: 480,
    voltage: "Passive sub, 4 ohm",
    unitCost: 1369,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 10 in injected polypropylene woofer, 250 W, 4 ohm, no 70V taps, 40-80 Hz range as printed (sheet says 'k Hz'), 88 dB. Enclosure 18.9 in (480 mm) L x 16.5 in (420 mm) W, 28.7 in (730 mm) with port, fibreglass-reinforced plastic.
    ports: [
      { ...port("Speaker Input", "speaker-level", "input", "other"), notes: "4 ohm passive input; terminal type not stated on the one-sheet." },
    ],
  },
  {
    id: "166097fc-8707-4e0f-965c-23efe65669ce",
    deviceType: "touch-screen",
    label: "Q-SYS PS-TSCG3-H Paging Station (Handheld)",
    shortName: "PS-TSCG3-H",
    manufacturer: "QSC", modelNumber: "PS-TSCG3-H",
    referenceUrl: "https://qsc.com/resource-files/productresources/dn/page-station_peripherals/ps-tscg3/q_dn_ps_tscg3_specsheet.pdf",
    searchTerms: ["ps-tscg3-h", "page station", "paging station", "q-sys paging", "tsc-70-g3", "dwav"],
    widthMm: 266, heightMm: 116, depthMm: 54.1, weightKg: 2.359,
    voltage: "PoE 802.3af Class 3",
    unitCost: 2165.18,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Wall-mount paging station with handheld omni mic, PTT button and TSC-70-G3 touchscreen. Assembled 10.5 x 4.57 x 2.13 in (266 x 116 x 54.1 mm), taken as W x H x D (sheet gives no axis labels). Weight 3.99 lb excluding screen plus TSC-70-G3 564 g (1.24 lb) = 5.2 lb.
    ports: [
      { ...port("LAN / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "1x RJ45, 1 Gbps; IEEE 802.3af Class 3, powers station and TSC-70-G3." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.1 Type-C (spec sheet)." },
    ],
  },
  {
    id: "d32fd1a2-cbd3-4558-b300-228aab633821",
    deviceType: "audio-interface",
    label: "Q-SYS I/O-USB Bridge",
    shortName: "I/O-USB Bridge",
    manufacturer: "QSC", modelNumber: "I/O-USB Bridge",
    referenceUrl: "https://qsc.com/resource-files/productresources/dn/av_to_usb_bridging/io_usb_bridge/q_dn_qsys_usbiobridge_specs.pdf",
    searchTerms: ["io-usb bridge", "usb bridge", "q-sys usb", "uvc uac", "dwav"],
    widthMm: 85, heightMm: 25, depthMm: 183, weightKg: 0.499,
    voltage: "PoE 802.3af or 12 V DC",
    unitCost: 2100,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-LAN to USB 2.0 (UVC/UAC) bridge. QSC lists 1 x 3.35 x 7.2 in (25 x 85 x 183 mm) without axis labels; mapped as H x W x D. USB-A host ports share 500 mA.
    ports: [
      { ...port("LAN A / PoE", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, notes: "Q-LAN/network and PoE input (802.3af Class 3)." },
      { ...port("LAN B", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Second network port; no PoE listed." },
      { ...port("USB DEVICE", "usb", "bidirectional", "usb-b"), notes: "USB 2.0 to host PC, UAC/UVC driverless." },
      { ...port("USB HOST", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type A host; 500 mA total across host ports." },
      { ...port("HDMI OUT", "hdmi", "output", "hdmi"), notes: "Listed for future functionality." },
      { ...port("RS232", "serial", "bidirectional", "phoenix"), notes: "Present; no detail published." },
      { ...port("12V DC", "power", "input", "barrel"), notes: "12 V DC, min 1 A (2 A for multiple USB devices); alternative to PoE." },
    ],
  },
  {
    id: "ad1fbfdd-4834-43b5-8342-28a200dcb1fd",
    deviceType: "audio-interface",
    label: "Audinate Dante AVIO Analog Output 1ch",
    shortName: "AVIO Out 1ch",
    manufacturer: "Audinate", modelNumber: "ADP-DAO-AU-0X1",
    referenceUrl: "https://www.rentex.com/wp-content/uploads/2022/01/Dante-AVIO-Analog-Datasheet.pdf",
    searchTerms: ["dante avio", "adp-dao-au-0x1", "dante analog output", "avio output adapter", "dwav"],
    voltage: "Class 1 802.3af PoE",
    unitCost: 179,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 1-channel Dante to balanced analog line output adapter (RJ45 in, 1 XLR male out). Levels +18/+4/0 dBu, 0/-10 dBV; 44.1/48/96 kHz, 24-bit. Audinate lists gross (packaged) 202 x 85 x 36 mm, 146 g, not product size.
    ports: [
      { ...port("Dante Network (PoE)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 3.8, notes: "RJ45 to the Dante network; powered by PoE Class 1 (802.3af); no other supply." },
      { ...port("Analog Out", "analog-audio", "output", "xlr-3"), channelCount: 1, gender: "male", notes: "1 balanced XLR male, 150 ohm; level selectable +18/+4/0 dBu, 0/-10 dBV." },
    ],
  },
  {
    id: "566d12c0-0797-4642-9bb8-18b95b35a152",
    deviceType: "stage-box",
    label: "Midas DL32 Stage Box",
    shortName: "DL32",
    manufacturer: "Midas", modelNumber: "DL32",
    referenceUrl: "https://www.la-bs.com/Objets/DL32_me.pdf",
    searchTerms: ["dl32", "midas stage box", "aes50", "m32 stage box", "dwav"],
    widthMm: 483, heightMm: 138, depthMm: 242, weightKg: 5.67,
    powerDrawW: 55,
    voltage: "AC 100-240 V, 50/60 Hz, 55 W",
    unitCost: 1599,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 32 mic / 16 line out stage box, AES50 x2, ULTRANET, 2 ADAT, 2 AES/EBU. Maker prints 483 x 242 x 138 mm (19 x 9.5 x 5.4 in) with no axis labels; mapped as W x D x H since 3U is about 133 mm. 5.7 kg (12.5 lb).
    ports: [
      { ...port("Mic In 1", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 2", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 3", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 4", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 5", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 6", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 7", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 8", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 9", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 10", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 11", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 12", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 13", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 14", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 15", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 16", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 17", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 18", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 19", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 20", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 21", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 22", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 23", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 24", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 25", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 26", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 27", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 28", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 29", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 30", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 31", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Mic In 32", "analog-audio", "input", "xlr-3"), notes: "Midas PRO preamp, switchable 48 V phantom." },
      { ...port("Line Out 1", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 2", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 3", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 4", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 5", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 6", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 7", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 8", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 9", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 10", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 11", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 12", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 13", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 14", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 15", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("Line Out 16", "analog-audio", "output", "xlr-3"), notes: "Balanced line output." },
      { ...port("AES/EBU Out 1", "aes", "output", "xlr-3"), notes: "AES3, 2 channels." },
      { ...port("AES/EBU Out 2", "aes", "output", "xlr-3"), notes: "AES3, 2 channels." },
      { ...port("AES50 A", "aes50", "bidirectional", "ethercon"), channelCount: 48, notes: "SuperMAC, 48 ch bidirectional, shielded Cat5e up to 100 m; clock master port." },
      { ...port("AES50 B", "aes50", "bidirectional", "ethercon"), channelCount: 48, notes: "SuperMAC, 48 ch bidirectional, up to 100 m." },
      { ...port("ULTRANET Out", "ultranet", "output", "rj45"), channelCount: 16, notes: "16 channels, unidirectional, up to 75 m; no power supplied." },
      { ...port("ADAT Out 1", "adat", "output", "toslink"), channelCount: 8, notes: "8 channels." },
      { ...port("ADAT Out 2", "adat", "output", "toslink"), channelCount: 8, notes: "8 channels." },
      { ...port("MIDI In", "midi", "input", "din-5") },
      { ...port("MIDI Out", "midi", "output", "din-5") },
      { ...port("USB (Type B)", "usb", "bidirectional", "usb-b"), notes: "System updates." },
      { ...port("AC In", "power", "input", "iec"), notes: "100-240 V, 50/60 Hz, 55 W." },
    ],
  },
  {
    id: "3290f618-1973-4863-95b4-fdd9f2f837a9",
    deviceType: "audio-mixer",
    label: "Behringer WING",
    shortName: "WING",
    manufacturer: "Behringer", modelNumber: "WING",
    referenceUrl: "https://www.adorama.com/col/productManuals/BEHWING.pdf",
    searchTerms: ["wing", "wing", "behringer digital mixer", "digital console", "dwav"],
    widthMm: 870, heightMm: 201, depthMm: 575, weightKg: 23.95,
    powerDrawW: 130,
    voltage: "AC 100-240 V, 50/60 Hz, 130 W",
    unitCost: 3499,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // WING: 201 H x 870 W x 575 D mm, 24 kg (52.8 lb), 130 W; 8 mic in, 8 XLR out, 8 aux in / 6 aux out + 2 monitor/phones outs, 3 AES50, StageCONNECT.
    ports: [
      { ...port("Mic In 1", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 2", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 3", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 4", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 5", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 6", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 7", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 8", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("XLR Out 1", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 2", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 3", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 4", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 5", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 6", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 7", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 8", "analog-audio", "output", "xlr-3") },
      { ...port("Aux In 1", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 2", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 3", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 4", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 5", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 6", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 7", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux In 8", "analog-audio", "input", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux Out 1", "analog-audio", "output", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux Out 2", "analog-audio", "output", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux Out 3", "analog-audio", "output", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux Out 4", "analog-audio", "output", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux Out 5", "analog-audio", "output", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Aux Out 6", "analog-audio", "output", "trs-quarter"), notes: "Balanced 1/4 in TRS." },
      { ...port("Monitor / Phones Out 1", "analog-audio", "output", "trs-quarter"), notes: "Monitor / phones output, stereo 1/4 in TRS (maker lists 2 monitor/phones outs and 2 phones outs; treated as the same two jacks)." },
      { ...port("Monitor / Phones Out 2", "analog-audio", "output", "trs-quarter"), notes: "Monitor / phones output, stereo 1/4 in TRS (maker lists 2 monitor/phones outs and 2 phones outs; treated as the same two jacks)." },
      { ...port("AES50 A", "aes50", "bidirectional", "ethercon"), linkSpeed: "100M", notes: "KLARK TEKNIK SuperMAC, 100 Mbit/s." },
      { ...port("AES50 B", "aes50", "bidirectional", "ethercon"), linkSpeed: "100M", notes: "KLARK TEKNIK SuperMAC, 100 Mbit/s." },
      { ...port("AES50 C", "aes50", "bidirectional", "ethercon"), linkSpeed: "100M", notes: "KLARK TEKNIK SuperMAC, 100 Mbit/s." },
      { ...port("Ethernet LAN 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1 Gbit/s, internally switched with LAN 2. No PoE." },
      { ...port("Ethernet LAN 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1 Gbit/s, internally switched with LAN 1. No PoE." },
      { ...port("AES/EBU In", "aes", "input", "xlr-3") },
      { ...port("AES/EBU Out", "aes", "output", "xlr-3") },
      { ...port("StageCONNECT", "stageconnect", "bidirectional", "xlr-3"), notes: "Host (master), 32 channels, supplies 12 V / 18 W to the connected stage box." },
      { ...port("Expansion Card Slot", "custom", "bidirectional", "other"), notes: "64 x 64 channel card interface (Dante, AES67 or SoundGrid modules optional)." },
      { ...port("MIDI In", "midi", "input", "din-5") },
      { ...port("MIDI Out", "midi", "output", "din-5") },
      { ...port("USB B (Device)", "usb", "bidirectional", "usb-b"), notes: "48 x 48 ch 24-bit audio and MIDI." },
      { ...port("USB A (Host)", "usb", "bidirectional", "usb-a"), notes: "Audio and data, 5 VDC 1 A." },
      { ...port("AC In", "power", "input", "iec"), notes: "100-240 V, 50/60 Hz, 130 W." },
      { ...port("GPIO 1", "gpio", "bidirectional", "trs-eighth"), notes: "Configurable; 2 x 2 on TRS (2 in/2 out)." },
      { ...port("GPIO 2", "gpio", "bidirectional", "trs-eighth"), notes: "Configurable; 2 x 2 on TRS (2 in/2 out)." },
    ],
  },
  {
    id: "cd6c328f-980c-45e1-b4ff-fea0d916f76b",
    deviceType: "audio-mixer",
    label: "Behringer WING COMPACT",
    shortName: "WING COMPACT",
    manufacturer: "Behringer", modelNumber: "WING COMPACT",
    referenceUrl: "https://www.adorama.com/col/productManuals/BEHWINGCM.pdf",
    searchTerms: ["wing compact", "wing", "behringer digital mixer", "digital console", "dwav"],
    widthMm: 453, heightMm: 225, depthMm: 574, weightKg: 15.422,
    powerDrawW: 130,
    voltage: "AC 100-240 V, 50/60 Hz, 130 W",
    unitCost: 2799,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // WING COMPACT: 225 H x 453 W x 574 D mm, 15.4 kg (34 lb), 130 W, 12+1 motor faders, 24 mic in, 8 XLR out, 3 AES50, StageCONNECT, expansion card.
    ports: [
      { ...port("Mic In 1", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 2", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 3", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 4", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 5", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 6", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 7", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 8", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 9", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 10", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 11", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 12", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 13", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 14", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 15", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 16", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 17", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 18", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 19", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 20", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 21", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 22", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 23", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("Mic In 24", "analog-audio", "input", "xlr-3"), notes: "MIDAS PRO preamp." },
      { ...port("XLR Out 1", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 2", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 3", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 4", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 5", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 6", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 7", "analog-audio", "output", "xlr-3") },
      { ...port("XLR Out 8", "analog-audio", "output", "xlr-3") },
      { ...port("Phones Out 1", "analog-audio", "output", "trs-quarter"), notes: "Stereo." },
      { ...port("Phones Out 2", "analog-audio", "output", "trs-quarter"), notes: "Stereo." },
      { ...port("AES50 A", "aes50", "bidirectional", "ethercon"), linkSpeed: "100M", notes: "KLARK TEKNIK SuperMAC, 100 Mbit/s." },
      { ...port("AES50 B", "aes50", "bidirectional", "ethercon"), linkSpeed: "100M", notes: "KLARK TEKNIK SuperMAC, 100 Mbit/s." },
      { ...port("AES50 C", "aes50", "bidirectional", "ethercon"), linkSpeed: "100M", notes: "KLARK TEKNIK SuperMAC, 100 Mbit/s." },
      { ...port("Ethernet LAN 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1 Gbit/s, internally switched with LAN 2. No PoE." },
      { ...port("Ethernet LAN 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "1 Gbit/s, internally switched with LAN 1. No PoE." },
      { ...port("AES/EBU In", "aes", "input", "xlr-3") },
      { ...port("AES/EBU Out", "aes", "output", "xlr-3") },
      { ...port("StageCONNECT", "stageconnect", "bidirectional", "xlr-3"), notes: "Host (master), 32 channels, supplies 12 V / 18 W to the connected stage box." },
      { ...port("Expansion Card Slot", "custom", "bidirectional", "other"), notes: "64 x 64 channel card interface (Dante, AES67 or SoundGrid modules optional)." },
      { ...port("MIDI In", "midi", "input", "din-5") },
      { ...port("MIDI Out", "midi", "output", "din-5") },
      { ...port("USB B (Device)", "usb", "bidirectional", "usb-b"), notes: "48 x 48 ch 24-bit audio and MIDI." },
      { ...port("USB A (Host)", "usb", "bidirectional", "usb-a"), notes: "Audio and data, 5 VDC 1 A." },
      { ...port("AC In", "power", "input", "iec"), notes: "100-240 V, 50/60 Hz, 130 W." },
      { ...port("GPIO 1", "gpio", "bidirectional", "trs-eighth"), notes: "Configurable; 1 x 2 on TRS." },
      { ...port("GPIO 2", "gpio", "bidirectional", "trs-eighth"), notes: "Configurable; 1 x 2 on TRS." },
    ],
  },
  {
    id: "8720996e-d5f3-45d0-8ad3-d3688bcc6c83",
    deviceType: "wired-mic",
    label: "Shure MXA920 Round Ceiling Array",
    shortName: "MXA920-R",
    manufacturer: "Shure", modelNumber: "MXA920W-R",
    referenceUrl: "https://goknight.com/content/documentation/MXA920_Spec_Sheet_EN%20(1).pdf",
    searchTerms: ["mxa920", "shure ceiling array", "ceiling mic", "dante mic", "mxa920w-r", "dwav"],
    widthMm: 635.4, heightMm: 61.3, depthMm: 635.4, weightKg: 5.761,
    powerDrawW: 10.1,
    voltage: "PoE Class 0, 10.1 W max",
    unitCost: 4632.51,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ceiling array mic, round 635.4 mm OD, 61.3 mm high to eyelets
    // Shure MXA920 spec sheet v0.1 (2022-D) hosted by a distributor; user guide v1.3 (2024-H).
    ports: [
      { ...port("Network (PoE)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 10.1, linkSpeed: "1G", notes: "Single RJ45; Dante/AES67 audio, Shure control and PoE (Class 0, 10.1 W max). Cat5e or better, shielded recommended. Speed LED: on = 1 Gbps." },
    ],
  },
  {
    id: "2ad28d7d-1f26-4bba-ba0d-30ca28337d80",
    deviceType: "expansion-card",
    label: "Allen & Heath SQ Dante Card (64x64)",
    shortName: "SQ Dante 64",
    manufacturer: "Allen & Heath", modelNumber: "AH-M-SQ-SDANTE64-A",
    referenceUrl: "https://www.allen-heath.com/content/uploads/2023/06/SQ-Dante-V2-Cut-Sheet.pdf",
    searchTerms: ["sq dante", "m-sq-dante64", "ah-m-sq-sdante64-a", "ahm dante card", "dwav"],
    voltage: "Powered by host SQ / AHM",
    unitCost: 1225.92,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 64x64 Dante / AES67 card at 48 or 96 kHz for SQ consoles and AHM-64; DDM supported.
    ports: [
      { ...port("Dante Primary", "dante", "bidirectional", "ethercon"), addressable: true, channelCount: 64, linkSpeed: "1G", notes: "Locking etherCON; Gigabit; 64x64 channels at 48/96 kHz." },
      { ...port("Dante Secondary", "dante", "bidirectional", "ethercon"), addressable: true, linkSpeed: "1G", notes: "Locking etherCON; redundant or switched mode." },
    ],
  },
  {
    id: "1c19cbea-1b8c-459f-a4df-8633ba7d2107",
    deviceType: "wired-mic",
    label: "Shure MXA925 Round Ceiling Array",
    shortName: "MXA925-R",
    manufacturer: "Shure", modelNumber: "MXA925W-R",
    referenceUrl: "https://www.fullcompass.com/common/files/94871-MXA925_SpecSheet.pdf",
    searchTerms: ["mxa925", "shure ceiling array", "ai ceiling mic", "dante mic", "mxa925w-r", "dwav"],
    widthMm: 635.4, heightMm: 61.3, depthMm: 635.4, weightKg: 5.761,
    powerDrawW: 12.5,
    voltage: "PoE Class 0, 12.5 W max",
    unitCost: 4700,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Dual RJ45 ceiling array, round 635.4 mm OD. Not plenum rated.
    ports: [
      { ...port("Network 1 (Primary, PoE)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 12.5, notes: "Primary port: Shure control and Dante audio; only port that carries PoE (Class 0, 12.5 W max)." },
      { ...port("Network 2 (Secondary)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Secondary port: Shure control by default (bimodal), or switched. No PoE." },
    ],
  },
  {
    id: "9e53c858-e22d-465d-a97a-a38f3fc0572c",
    deviceType: "audio-dsp",
    label: "Biamp TesiraFORTE X 400",
    shortName: "TesiraFORTE X 400",
    manufacturer: "Biamp", modelNumber: "TesiraFORTE X 400",
    referenceUrl: "https://euro-trend.pl/wp-content/uploads/biamp_data_sheet_tesiraforte_x400_feb22.pdf",
    searchTerms: ["tesiraforte x 400", "tesira forte x", "biamp meeting room dsp", "poe+ dsp", "dwav"],
    widthMm: 206, heightMm: 37.3, depthMm: 206, weightKg: 0.862,
    powerDrawW: 150,
    voltage: "Ext. supply, <150 W incl. PoE",
    unitCost: 3672.9,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4 AEC channels. Five 1G Ethernet ports (4 PoE+), AVB/Dante/AES67, 2 mic/line in, 2 out, USB 2x2, GPIO. Overall 206 x 37.3 x 206 mm (without mounting plate); with plate 206 x 42.3 x 301 mm, 0.99 kg. Hardware identical across X 400/800/1600 per Biamp support.
    ports: [
      { ...port("Ethernet 1 (Control)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Port 1: Tesira discovery/control in all modes; also media. No PoE." },
      { ...port("Ethernet 2 (PoE+)", "dante", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Media port (AVB, Dante, AES67, VoIP); supplies PoE+ IEEE 802.3at Class 4, 30 W max to the connected device." },
      { ...port("Ethernet 3 (PoE+)", "dante", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Media port (AVB, Dante, AES67, VoIP); supplies PoE+ IEEE 802.3at Class 4, 30 W max to the connected device." },
      { ...port("Ethernet 4 (PoE+)", "dante", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Media port (AVB, Dante, AES67, VoIP); supplies PoE+ IEEE 802.3at Class 4, 30 W max to the connected device." },
      { ...port("Ethernet 5 (PoE+)", "dante", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "Media port (AVB, Dante, AES67, VoIP); supplies PoE+ IEEE 802.3at Class 4, 30 W max to the connected device." },
      { ...port("USB", "usb", "bidirectional", "usb-b"), notes: "Up to 2x2 channel USB audio with HID." },
      { ...port("Analog In 1", "analog-audio", "input", "phoenix"), notes: "Balanced mic/line, +48 V phantom, removable screw terminal." },
      { ...port("Analog In 2", "analog-audio", "input", "phoenix"), notes: "Balanced mic/line, +48 V phantom, removable screw terminal." },
      { ...port("Analog Out 1", "analog-audio", "output", "phoenix"), notes: "Balanced mic/line level, removable screw terminal." },
      { ...port("Analog Out 2", "analog-audio", "output", "phoenix"), notes: "Balanced mic/line level, removable screw terminal." },
      { ...port("GPIO", "gpio", "bidirectional", "phoenix"), notes: "4-pin GPIO, 4 software-configurable channels." },
      { ...port("DC In", "power", "input", "other"), notes: "External inline power supply with threaded chassis connector (wattage not published); same supply on X 400/800/1600." },
    ],
  },
  {
    id: "9c6f23e9-b012-4765-83cd-7b382ee44c8f",
    deviceType: "wired-mic",
    label: "Shure WL185 Cardioid Lavalier (TA4F)",
    shortName: "WL185",
    manufacturer: "Shure", modelNumber: "WL185",
    referenceUrl: "https://www.fullcompass.com/common/files/84599-WL185UserGuide.pdf",
    searchTerms: ["wl185", "shure lavalier", "lav mic", "wl18x", "dwav"],
    unitCost: 171.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Lavalier electret condenser, cardioid, 1.2 m (4 ft) cable ending in a miniature 4-pin TA4F connector for Shure bodypacks; interchangeable cartridge; 360-deg (WL183) / 115-deg (WL184) pickup.
    ports: [
      { ...port("Mic Out (TA4F)", "analog-audio", "output", "other"), notes: "1.2 m captive cable to miniature 4-pin TA4F (TQG) connector for Shure bodypack. Bias about +5 V DC from the transmitter." },
    ],
  },
  {
    id: "44e77ac8-c575-4bb5-ba94-21480fd06a35",
    deviceType: "wired-mic",
    label: "Shure MXA920 Square Ceiling Array",
    shortName: "MXA920-S",
    manufacturer: "Shure", modelNumber: "MXA920W-S",
    referenceUrl: "https://goknight.com/content/documentation/MXA920_Spec_Sheet_EN%20(1).pdf",
    searchTerms: ["mxa920", "shure ceiling array", "ceiling mic", "dante mic", "mxa920w-s", "dwav"],
    widthMm: 603.8, heightMm: 54.7, depthMm: 603.8, weightKg: 5.352,
    powerDrawW: 10.1,
    voltage: "PoE Class 0, 10.1 W max",
    unitCost: 5000,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Ceiling array mic, 24 in square (603.8 mm, 54.7 mm high)
    // Shure MXA920 spec sheet v0.1 (2022-D) hosted by a distributor; user guide v1.3 (2024-H).
    ports: [
      { ...port("Network (PoE)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 10.1, linkSpeed: "1G", notes: "Single RJ45; Dante/AES67 audio, Shure control and PoE (Class 0, 10.1 W max). Cat5e or better, shielded recommended. Speed LED: on = 1 Gbps." },
    ],
  },
  {
    id: "72e379fe-2f2b-4fcc-bfad-dfb5a04fe1c7",
    deviceType: "wired-mic",
    label: "Shure MXA910 Ceiling Array",
    shortName: "MXA910",
    manufacturer: "Shure", modelNumber: "MXA910W",
    referenceUrl: "https://resources.creationnetworks.net/hubfs/data%20sheets/MXA910-specsheet_en-US.pdf",
    searchTerms: ["mxa910", "shure ceiling array", "ceiling mic", "dante mic", "mxa910w", "dwav"],
    widthMm: 603.8, heightMm: 54.7, depthMm: 603.8, weightKg: 5.352,
    powerDrawW: 9,
    voltage: "PoE Class 0, 9 W max",
    unitCost: 4500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 24 in square ceiling array, UL2043 plenum rated, Dante/AES67. Maker lists 5.3 kg (11.75 lb). Shure lists it as replaced by the MXA920.
    ports: [
      { ...port("Network (PoE)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 9, linkSpeed: "1G", notes: "Single RJ45 carries Dante/AES67 audio, Shure control and PoE (Class 0, 9 W max; Class 3 sources also work). Cat5e or better. Speed LED on = 1 Gbps." },
    ],
  },
  {
    id: "fad9f45b-3bf5-48cb-bcf8-3169c8c2ff50",
    deviceType: "touch-screen",
    label: "Q-SYS TSC-70-G3",
    shortName: "TSC-70-G3",
    manufacturer: "QSC", modelNumber: "TSC-70-G3",
    referenceUrl: "https://qsc.com/resource-files/productresources/dn/touchscreen_controller_peripherals/q_dn_qsys_tsc-g3_specs.pdf",
    searchTerms: ["tsc-70-g3", "q-sys touchscreen", "7 inch touch screen", "qsc tsc", "dwav"],
    widthMm: 185, heightMm: 115, depthMm: 39.1, weightKg: 0.544,
    voltage: "PoE 802.3af Class 3",
    unitCost: 2100,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 7 in PCAP 1280x800 touch controller, in-wall (dual-gang) or table-top. Panel 185 x 115 x 39.1 mm (7.28 x 4.53 x 1.54 in), 564 g (19.9 oz). 26 BTU typical.
    ports: [
      { ...port("LAN (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "1x RJ45, 1 Gbps; PoE Class 3 (802.3af), only supply." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.1 Type-C, for future use." },
    ],
  },
  {
    id: "c57e4518-e7f6-41c8-bfab-37acffd846f4",
    deviceType: "speaker",
    label: "Biamp Desono DP6 Pendant (Black)",
    shortName: "DP6-B",
    manufacturer: "Biamp", modelNumber: "DP6-B",
    referenceUrl: "https://downloads.biamp.com/assets/docs/default-source/data-sheets/biamp_data_sheet_desono_dp6.pdf",
    searchTerms: ["dp6-b", "desono dp6", "biamp pendant", "6.5 pendant speaker", "70v pendant", "dwav"],
    widthMm: 285, heightMm: 374.2, depthMm: 285, weightKg: 5.352,
    voltage: "Passive, 70V/100V/8 ohm",
    unitCost: 526,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Two-way 6.5 in high-output coaxial pendant: 285 mm face dia, 374.2 mm enclosure height, 5.4 kg. 100 W continuous / 250 W program at 8 ohm, 94 dB 1W/1m, 114 dB continuous / 120 dB peak. Front-face selector: 8 ohm or 70V/100V. Two PHK-15 hang kits included.
    ports: [
      { ...port("Speaker Input", "speaker-level", "input", "phoenix"), notes: "2-position Euroblock. Front-face selector: low impedance 8 ohm or 70V taps 60/30/15/7.5 W, 100V taps 60/30/15 W." },
      { ...port("Speaker Loop-Through", "speaker-level", "passthrough", "phoenix"), notes: "Second 2-position Euroblock (data sheet: 'two 2-position Euroblock connectors'); use as parallel/loop-through." },
    ],
  },
  {
    id: "a843db22-1e3e-4609-a05c-08dadf0d3f6a",
    deviceType: "wired-mic",
    label: "Biamp Parlé TCM-X Beamtracking Ceiling Mic (Black)",
    shortName: "TCM-X",
    manufacturer: "Biamp", modelNumber: "TCM-X",
    referenceUrl: "https://de.proav.com/img/products/biamp_data_sheet_parle_jul22.pdf",
    searchTerms: ["tcm-x", "parle", "beamtracking", "biamp ceiling mic", "avb mic", "dwav"],
    widthMm: 150, heightMm: 17, depthMm: 150, weightKg: 0.318,
    powerDrawW: 15.4,
    voltage: "PoE 802.3at Class 3, 15.4 W",
    unitCost: 2565,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Mic head: 150 mm dia x 17 mm high (excl. ceiling mount), 340 g, UL 2043 plenum. Comes with a network box 172 W x 30 H x 132 D mm, 625 g (1.4 lb); switch to box max 100 m, box to mic cable 2 m (6.6 ft), box to TCM-XEX max 10 m.
    ports: [
      { ...port("Network (Box, PoE)", "avb", "bidirectional", "rj45"), addressable: true, poeDrawW: 15.4, notes: "RJ-45 on the network box to the AVB/TSN switch (max 100 m). PoE Class 3, 15.4 W. Box: 172 x 30 x 132 mm, 0.63 kg; plenum-box option 12x12." },
      { ...port("Mic Head Link", "custom", "bidirectional", "rj45"), notes: "Network box to ceiling mic head, 2 m (6.6 ft) captive cable; proprietary, not a network port." },
      { ...port("Expansion Out (TCM-XEX)", "custom", "output", "rj45"), notes: "Box RJ-45 to one TCM-XEX, up to 10 m (33 ft); powers it. Proprietary, not a network port." },
    ],
  },
  {
    id: "adbeecac-4798-4616-92a1-db8ec6150e0e",
    deviceType: "wired-mic",
    label: "Shure MXA925 Square Ceiling Array",
    shortName: "MXA925-S",
    manufacturer: "Shure", modelNumber: "MXA925W-S",
    referenceUrl: "https://www.fullcompass.com/common/files/94871-MXA925_SpecSheet.pdf",
    searchTerms: ["mxa925", "shure ceiling array", "ai ceiling mic", "dante mic", "mxa925w-s", "dwav"],
    widthMm: 603.8, heightMm: 54.7, depthMm: 603.8, weightKg: 5.352,
    powerDrawW: 12.5,
    voltage: "PoE Class 0, 12.5 W max",
    unitCost: 5000,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Dual RJ45 ceiling array, 24 in square (603.8 mm). UL2043 plenum rated.
    ports: [
      { ...port("Network 1 (Primary, PoE)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 12.5, notes: "Primary port: Shure control and Dante audio; only port that carries PoE (Class 0, 12.5 W max)." },
      { ...port("Network 2 (Secondary)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Secondary port: Shure control by default (bimodal), or switched. No PoE." },
    ],
  },
  {
    id: "50d42f14-7320-4427-a9d7-96ca52473503",
    deviceType: "wired-mic",
    label: "Audio-Technica AT831cH Lavalier",
    shortName: "AT831cH",
    manufacturer: "Audio-Technica", modelNumber: "AT831cH",
    referenceUrl: "https://docs.audio-technica.com/us/p52750_at831r_spec.pdf",
    searchTerms: ["at831ch", "at831", "lavalier", "audio-technica lav", "cardioid lav", "dwav"],
    widthMm: 10.2, heightMm: 10.2, depthMm: 25,
    unitCost: 149,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Cardioid condenser lavalier, 25.0 mm long x 10.2 mm dia, 2.8 g (0.1 oz). 1.4 m (55 in) captive cable ending in a screw-down 4-pin connector for A-T cH-style bodypack transmitters; no power module required (powered by the transmitter).
    ports: [
      { ...port("Mic Out (4-pin cH)", "analog-audio", "output", "other"), notes: "1.4 m (55 in) captive cable, screw-down 4-pin connector for A-T cH-style bodypacks." },
    ],
  },
  {
    id: "d3fb025b-f0be-4e9c-869b-f980c1bceddb",
    deviceType: "speaker",
    label: "Biamp Desono P6-SM Pendant (Black)",
    shortName: "P6-SM Black",
    manufacturer: "Biamp", modelNumber: "P6-SM",
    referenceUrl: "https://goknight.com/content/documentation/biamp_data_sheet_desono_p6-sm_sep23_2263.pdf",
    searchTerms: ["p6-sm", "desono p6-sm", "biamp pendant", "6.5 pendant speaker", "70v pendant", "dwav"],
    widthMm: 292, heightMm: 139, depthMm: 292, weightKg: 4.99,
    voltage: "Passive, 70V/100V/6 ohm",
    unitCost: 400,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Two-way 6.5 in coaxial pendant, IP54, 75 Hz-18.5 kHz, 90 deg conical. 60 W at 6 ohm (240 W peak), 87 dB 1W/1m. Max SPL 105 continuous / 111 peak. 139 mm high x 292 mm dia, 5 kg (11 lb) each; 4.3 m pre-terminated Magic Cable. Record is priced individually but sold in pairs. Maker needs an 80 Hz 12 dB/oct high-pass.
    ports: [
      { ...port("Speaker Input", "speaker-level", "input", "other"), notes: "4.3 m (14 ft) pre-terminated Magic Cable (2 conductors, 18 AWG) inside the pendant; tap switch under dust cap selects 70V/100V taps or 6 ohm bypass." },
    ],
  },
  {
    id: "aae5b0c1-bdbf-4bdd-9d48-9b3488bf8792",
    deviceType: "power-distribution",
    label: "Middle Atlantic PD-915R Rackmount Power Strip, 9 Outlet 15 A",
    shortName: "PD-915R",
    manufacturer: "Middle Atlantic", modelNumber: "PD-915R",
    referenceUrl: "https://www.markertek.com/Attachments/Specifications/MIDDLEATLANTIC/PD-915R-Specifications.pdf",
    searchTerms: ["pd-915r", "pd915r", "rackmount power", "power strip", "surge", "9 outlet", "dwav"],
    widthMm: 482.6, heightMm: 44, depthMm: 222, weightKg: 3.856,
    voltage: "120 VAC 60 Hz, 15 A",
    unitCost: 186,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 19 in rackmount power strip, 1 RU: 8 rear NEMA 5-15R + 1 front NEMA 5-15R, 15 A breaker, 9 ft 14/3 cord with NEMA 5-15P, basic surge/EMI filter. 19.00 W [483] x 1.75 H [44] x 8.75 D [222] in. Max derated load 12 A (1440 W at 120 V).
    // Data from Middle Atlantic sheet 96-939 rev 5g (shared with the PD-815R/PD-920R family); PD-915R row: 1 front outlet, 8 rear, black powder coat.
    ports: [
      { ...port("AC Input (NEMA 5-15P cord)", "power", "input", "edison"), notes: "Fixed 9 ft 14/3 cord, NEMA 5-15P, 120 VAC 60 Hz, 15 A breaker." },
      { ...port("Front AC Outlet", "power", "output", "edison"), notes: "NEMA 5-15R, front panel." },
      { ...port("Rear AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 4", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 5", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 6", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 7", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
      { ...port("Rear AC Outlet 8", "power", "output", "edison"), notes: "NEMA 5-15R, rear panel." },
    ],
  },
  {
    id: "655bd948-399d-413c-b7cf-9450f3759256",
    deviceType: "ups",
    label: "Middle Atlantic UPS-S500R Rackmount UPS, 500 VA",
    shortName: "UPS-S500R",
    manufacturer: "Middle Atlantic", modelNumber: "UPS-S500R",
    referenceUrl: "https://www.markertek.com/Attachments/Specifications/MIDDLEATLANTIC/UPS-S500R-Specifications.pdf",
    searchTerms: ["ups-s500r", "ups", "rackmount ups", "500va", "select series ups", "dwav"],
    widthMm: 482.6, heightMm: 44, depthMm: 230, weightKg: 8.165,
    voltage: "120 VAC 60 Hz, 500VA/300W",
    unitCost: 1030,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 1 RU Select Series UPS, 500 VA / 300 W, simulated sine wave, 8 ms transfer, USB, expansion slot for UPS-IPCARD. 6x NEMA 5-15R (3 critical + 3 non-critical load-shed), 10 ft cord NEMA 5-15P.
    // 19.00 W [483] x 1.73 H [44] x 17.2 D [437] in. 18 lb (8.2 kg). Runtime 12 min half load, 3 min full load.
    ports: [
      { ...port("AC Input (NEMA 5-15P cord)", "power", "input", "edison"), notes: "10 ft cord, NEMA 5-15P, 90-140 VAC, 15 A breaker." },
      { ...port("Critical Load Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R, priority/critical bank." },
      { ...port("Critical Load Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R, priority/critical bank." },
      { ...port("Critical Load Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R, priority/critical bank." },
      { ...port("Non-Critical Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R, load-shed bank." },
      { ...port("Non-Critical Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R, load-shed bank." },
      { ...port("Non-Critical Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R, load-shed bank." },
      { ...port("USB (monitoring)", "usb", "output"), notes: "Built-in USB interface for Power Manager software. Connector type not stated on the sheet." },
      { ...port("IP Card Expansion Slot", "ethernet", "bidirectional"), notes: "Expansion port for the optional UPS-IPCARD (adds network control). No network port on the base unit." },
    ],
  },
  {
    id: "746d0327-828c-4f8d-a349-b4cba0d9dcd9",
    deviceType: "power-distribution",
    label: "Middle Atlantic RLNK-P920R Premium+ PDU with RackLink, 9 Outlet 20 A",
    shortName: "RLNK-P920R",
    manufacturer: "Middle Atlantic", modelNumber: "RLNK-P920R",
    referenceUrl: "https://cdn.shopify.com/s/files/1/0290/4132/8221/files/middle-atlantic-premium-plus.pdf",
    searchTerms: ["rlnk-p920r", "racklink", "premium+", "pdu", "ip power", "9 outlet", "dwav"],
    widthMm: 482.6, heightMm: 44.4, depthMm: 250, weightKg: 5.625,
    voltage: "120 VAC, 20 A (16 A cont)",
    unitCost: 1340.64,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 1 RU IP-controlled PDU: 9 outlets (8 individually controllable), 20 A breaker, IEC C20 inlet with 9 ft cord, two-stage MOV surge, OLED display, RackLink, 2x USB-A, USB-B console, sensor and expansion ports.
    // 19.00 W [483] x 1.74 H [44] x 9.83 D [250] in, 12.4 lb. Continuous load 16 A (1920 W at 120 V).
    ports: [
      { ...port("AC Input (IEC C20)", "power", "input", "iec-c20"), notes: "9 ft cord with IEC C20 inlet lock clip, 80-140 VAC, 20 A." },
      { ...port("AC Outlet 1", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 2", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 3", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 4", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 5", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 6", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 7", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 8", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("AC Outlet 9", "power", "output"), notes: "Receptacle type not stated in the data sheet text. 8 of the 9 outlets are individually controllable (RackLink)." },
      { ...port("Ethernet (RackLink)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1000 port for RackLink web UI, SNMP v3, REST API. No PoE." },
      { ...port("Second Ethernet", "ethernet", "bidirectional", "rj45"), linkSpeed: "100M", notes: "Second RJ45 labelled ETH 10/100 on the drawing; function not described in the sheet text." },
      { ...port("USB-A 1", "usb", "output", "usb-a"), notes: "One of 2 USB-A ports." },
      { ...port("USB-A 2", "usb", "output", "usb-a"), notes: "One of 2 USB-A ports." },
      { ...port("USB-B Console", "usb", "input", "usb-b"), notes: "Console port." },
      { ...port("Sensor Port", "sensor", "input"), notes: "Up to 32 external sensors." },
      { ...port("Expansion Port", "serial", "bidirectional"), notes: "Expansion port per drawing." },
    ],
  },
  {
    id: "f0805034-1410-4914-9594-cfe0ff031c44",
    deviceType: "power-distribution",
    label: "Middle Atlantic RLNK-920R Select RackLink PDU, 9 Outlet 20 A",
    shortName: "RLNK-920R",
    manufacturer: "Middle Atlantic", modelNumber: "RLNK-920R",
    referenceUrl: "https://res.cloudinary.com/avd/image/upload/v133703316/Resources/Middle%20Atlantic/Power/Specifications/96_01237_RLSelect_RM.pdf",
    searchTerms: ["rlnk-920r", "racklink", "select series pdu", "ip power control", "9 outlet", "dwav"],
    widthMm: 482.6, heightMm: 44.5, depthMm: 245.6, weightKg: 4.99,
    voltage: "120 VAC, 20 A (16 A cont)",
    unitCost: 599.2,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Select Series 1 RU RackLink PDU: 9 outlets (8 controlled), 20 A max / 16 A rated, MOV surge, sequencing, 9 ft IEC 20 A cord, 1.75 H x 9.67 D in. Rackmount form factor.
    // The sheet gives width only as '__ in (refer to drawing)'; 19 in used for the rackmount chassis.
    ports: [
      { ...port("AC Input (IEC 20 A)", "power", "input"), notes: "9 ft IEC (20 A) cord, nominal 120 VAC, 80-140 VAC. Inlet connector style not named in the text." },
      { ...port("AC Outlet 1", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 2", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 3", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 4", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 5", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 6", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 7", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 8", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("AC Outlet 9", "power", "output"), notes: "Receptacle type not stated in sheet text. 8 of the 9 outlets are individually controllable." },
      { ...port("Ethernet (RackLink)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "TCP/IP control, HTTPS web server; link speed not stated in the sheet text." },
    ],
  },
  {
    id: "e2553204-a134-4f50-9feb-119c34f69ad8",
    deviceType: "wall-plate",
    label: "Vanco 120931X Single HDMI Pigtail Decor Wall Plate",
    shortName: "120931X",
    manufacturer: "Vanco", modelNumber: "120931X",
    referenceUrl: "https://www.vanco1.com/product/single-hdmi-pigtail-decor-wall-plate/",
    searchTerms: ["120931x", "120931", "vanco", "hdmi wall plate", "hdmi pigtail", "dwav"],
    unitCost: 25.99,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Single-gang decor wall plate: HDMI female jack in front, 4.75 in HDMI pigtail behind; 1080p. The X suffix is bulk packaging per the Vanco catalog; the sheet is for part 120931.
    ports: [
      { ...port("HDMI Front Jack", "hdmi", "input", "hdmi"), gender: "female", notes: "Gold-plated 19-pin HDMI female on the plate face, 1080p." },
      { ...port("HDMI Pigtail", "hdmi", "output", "hdmi"), gender: "male", notes: "4.75 in free-cable pigtail behind the plate, to the source or display." },
    ],
  },
  {
    id: "9281c2b9-f596-4ae3-ab42-ceb6c61d7ef0",
    deviceType: "monitor",
    label: "Datavideo TLM-434H",
    shortName: "TLM-434H",
    manufacturer: "Datavideo", modelNumber: "TLM-434H",
    referenceUrl: "https://datavideo.com/us/file/download?id=364",
    searchTerms: ["tlm-434h", "datavideo", "quad monitor", "4.3 inch rack monitor", "sdi monitor", "dwav"],
    widthMm: 482.2, heightMm: 88, depthMm: 74, weightKg: 1.678,
    powerDrawW: 23,
    voltage: "DC 12 V 2 A (adapter incl.)",
    unitCost: 2500,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Four 4.3 in 480x272 TFT panels, 2U 19 in rack unit, 23 W (12 V 2 A). Source: Datavideo manual E7, read 2026-12-15.
    ports: [
      { ...port("SDI In 1", "sdi", "input", "bnc"), notes: "Panel 1: SD/HD-SDI input." },
      { ...port("SDI Loop 1", "sdi", "passthrough", "bnc"), notes: "Panel 1: bypass / loop-through of the SDI input." },
      { ...port("SDI In 2", "sdi", "input", "bnc"), notes: "Panel 2: SD/HD-SDI input." },
      { ...port("SDI Loop 2", "sdi", "passthrough", "bnc"), notes: "Panel 2: bypass / loop-through of the SDI input." },
      { ...port("SDI In 3", "sdi", "input", "bnc"), notes: "Panel 3: SD/HD-SDI input." },
      { ...port("SDI Loop 3", "sdi", "passthrough", "bnc"), notes: "Panel 3: bypass / loop-through of the SDI input." },
      { ...port("SDI In 4", "sdi", "input", "bnc"), notes: "Panel 4: SD/HD-SDI input." },
      { ...port("SDI Loop 4", "sdi", "passthrough", "bnc"), notes: "Panel 4: bypass / loop-through of the SDI input." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "Panel 1: HDMI input (HDMI 1.1 per manual)." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "Panel 2: HDMI input (HDMI 1.1 per manual)." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "Panel 3: HDMI input (HDMI 1.1 per manual)." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "Panel 4: HDMI input (HDMI 1.1 per manual)." },
      { ...port("Tally In", "tally", "input", "db15"), notes: "15-pin D-Sub female tally input, red on-air and yellow standby for panels A-D." },
      { ...port("Headphone Out", "analog-audio", "output", "trs-eighth"), notes: "Front 3.5 mm stereo jack; embedded HDMI/SDI audio." },
      { ...port("DC In", "power", "input", "barrel"), notes: "12 V DC 2 A external adapter supplied, screw-lock plug." },
    ],
  },
  {
    id: "c6394dea-a1d0-488d-bcf8-a0d5092da42b",
    deviceType: "monitor",
    label: "Datavideo TLM-170P",
    shortName: "TLM-170P",
    manufacturer: "Datavideo", modelNumber: "TLM-170P",
    referenceUrl: "https://datavideo.com/us/file/download?id=604",
    searchTerms: ["tlm-170p", "datavideo", "17 inch 3g-sdi monitor", "sdi monitor", "dwav"],
    widthMm: 407.5, heightMm: 309, depthMm: 40.7, weightKg: 5.987,
    powerDrawW: 30,
    voltage: "DC 12 V (AC adapter incl.)",
    unitCost: 1999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 17.3 in 1920x1080 desktop monitor, 12 V DC 30 W, 6 kg. Rack ears are the TLM-170PR variant. Source: Datavideo manual E8, read 2026-12-15.
    ports: [
      { ...port("SDI In", "sdi", "input", "bnc"), notes: "3G/HD/SD-SDI input (SMPTE 425M-A) with embedded audio." },
      { ...port("SDI Loop Out", "sdi", "passthrough", "bnc"), notes: "HD/SD-SDI loop-through / bypass output." },
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDMI 1.3 input with embedded audio." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDMI 1.3 input with embedded audio." },
      { ...port("Component Y", "component-video", "input", "bnc"), notes: "Component Y (YPbPr) BNC input." },
      { ...port("Component Pb", "component-video", "input", "bnc"), notes: "Component Pb BNC input." },
      { ...port("Component Pr", "component-video", "input", "bnc"), notes: "Component Pr BNC input." },
      { ...port("Composite In 1 (CV1)", "composite", "input", "bnc"), notes: "Composite BNC input." },
      { ...port("Composite In 2 (CV2)", "composite", "input", "bnc"), notes: "Composite BNC input with loop-through." },
      { ...port("Composite Loop Out (CV2)", "composite", "passthrough", "bnc"), notes: "CV2 loop-through output." },
      { ...port("Audio In (RCA)", "analog-audio", "input", "rca"), notes: "Mono RCA input for the analogue video inputs." },
      { ...port("Headphone Out", "analog-audio", "output", "trs-eighth"), notes: "Front 3.5 mm stereo headphone jack; internal speaker mutes when used." },
      { ...port("Speaker Out", "speaker-level", "output", "terminal-block"), notes: "External speaker terminals (L-, L+, R-, R+), max 5 Vp-p (2 W)." },
      { ...port("Tally In", "tally", "input", "trs-eighth"), notes: "3.5 mm jack tally input (RMC-140, TB-5, TB-10, ITC-100SL / ITC-200B/E)." },
      { ...port("LAN", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ-45 for web-browser remote setup; crossover cable for direct PC link." },
      { ...port("USB Maintenance", "usb", "input", "usb-a"), notes: "USB 2.0 for firmware update only." },
      { ...port("DC In", "power", "input", "barrel"), notes: "2.1 mm screw-lock DC jack, 12 V 30 W feed." },
    ],
  },
  {
    id: "e0b5e7c6-b76f-4e42-b46a-cb91d61efc78",
    deviceType: "dmx-node",
    label: "LumenRadio CRMX Luna",
    shortName: "Luna",
    manufacturer: "LumenRadio", modelNumber: "Luna",
    referenceUrl: "https://lumenradio.com/products/luna/",
    searchTerms: ["luna", "crmx luna", "lumenradio", "wireless dmx", "single universe transceiver", "dwav"],
    voltage: "AC 100-240 V; DC 10-18 V",
    unitCost: 754.6,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    ports: [
      { ...port("DMX", "dmx", "bidirectional", "xlr-5"), notes: "5-pin XLR female; DMX in when used as transmitter, DMX out when used as receiver." },
      { ...port("Antenna", "rf", "bidirectional", "reverse-tnc"), notes: "RP-TNC antenna connector, 2402-2480 MHz." },
      { ...port("AC Power", "power", "input", "powercon-true1"), notes: "powerCON TRUE1, 100-240 VAC 50/60 Hz, 1 A max." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "2.5 mm / 5.5 mm barrel, 10-18 VDC, 200 mA max (manual)." },
    ],
  },
  {
    id: "c68e14a5-7ad2-4483-8ea0-18e558b2d05c",
    deviceType: "dmx-node",
    label: "LumenRadio Galileo RX",
    shortName: "Galileo RX",
    manufacturer: "LumenRadio", modelNumber: "Galileo RX (800-2311)",
    referenceUrl: "https://lumenradio.com/products/galileo-rx/",
    searchTerms: ["galileo rx", "lumenradio", "wireless dmx receiver", "din rail dmx receiver", "800-2311", "dwav"],
    widthMm: 36.5, heightMm: 93, depthMm: 58.7, weightKg: 0.085,
    powerDrawW: 2.5,
    voltage: "12-24 VDC / 24 VAC",
    unitCost: 779.08,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    ports: [
      { ...port("DMX Out", "dmx", "output"), notes: "DMX512-A / RDM output; connector not stated in the maker documents read (TX unit uses a 3-pin pluggable connector)." },
      { ...port("Antenna", "rf", "bidirectional"), notes: "Wireless CRMX / W-DMX antenna; connector type not stated." },
    ],
  },
  {
    id: "0016e4d5-41c2-4ad8-b5ee-86e37b485cf2",
    deviceType: "charging-station",
    label: "IPORT CONNECT PRO BaseStation (Black)",
    shortName: "CONNECT PRO BaseStation",
    manufacturer: "IPORT", modelNumber: "72352",
    referenceUrl: "https://iport.io/products/72352",
    searchTerms: ["iport connect pro basestation", "72352", "iport-cp-base-bl", "ipad table stand", "ipad charging base", "dwav"],
    widthMm: 88, heightMm: 149.3, depthMm: 178, weightKg: 2.177,
    voltage: "9-24 V DC, 1.67 A",
    unitCost: 285,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Weighted desk base that holds an IPORT CONNECT PRO case magnetically at 45 degrees and charges the iPad wirelessly; lockable. Power in by DC barrel (2.1 x 5.5 mm), 9-24 VDC, output 5.3 VDC/3 A or 9 VDC/3 A to the case.
    ports: [
      { ...port("DC Power In", "power", "input", "barrel"), notes: "2.1 mm x 5.5 mm DC barrel, 9-24 VDC 1.67 A input; box supply per maker manual 25 V 1.5 A." },
      { ...port("Station Interface (case)", "power", "output"), notes: "Magnetic PRO Station interface to the CONNECT PRO case: 5.3 VDC/3 A or 9 VDC/3 A." },
    ],
  },
  {
    id: "9fb16fcc-b112-4508-9413-3604a82a6593",
    deviceType: "charging-station",
    label: "IPORT CONNECT PRO Case for iPad Air 10.9 / iPad Pro 11 (Black)",
    shortName: "CONNECT PRO Case 11",
    manufacturer: "IPORT", modelNumber: "72324",
    referenceUrl: "https://iport.io/products/72324",
    searchTerms: ["iport connect pro case", "72324", "iport-cp-ipad11-bl", "ipad air 10.9 case", "ipad pro 11 case", "dwav"],
    widthMm: 188.7, heightMm: 263.7, depthMm: 18.8, weightKg: 0.363,
    voltage: "5.3 V/3 A or 9 V/3 A dock",
    unitCost: 250,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // CONNECT PRO iPad case: holds, charges and locks the iPad; snaps magnetically onto BaseStation, WallStation, VESA Station or PayStation; dock connector pads carry charge and data; USB-C to the iPad; drop tested to 2 m.
    ports: [
      { ...port("Dock Connector (Molex)", "power", "input"), notes: "Dock connector pads/Molex input from the station; 5.3 VDC/3 A or 9 VDC/3 A." },
      { ...port("USB-C (to iPad)", "usb", "output", "usb-c"), notes: "USB-C plug into the iPad; charge and data." },
    ],
  },
  {
    id: "9b34b8bd-35b5-4e01-9a82-7936c20a7221",
    deviceType: "adapter",
    label: "IPORT CONNECT PoE+ Network Adapter",
    shortName: "CONNECT PoE+ Adapter",
    manufacturer: "IPORT", modelNumber: "72101",
    referenceUrl: "https://iport.io/products/72101",
    searchTerms: ["iport connect poe+ network adapter", "72101", "iport-cp-poe-net", "ipad poe adapter", "dwav"],
    widthMm: 51.6, heightMm: 51.4, depthMm: 33.5, weightKg: 0.045,
    powerDrawW: 30,
    voltage: "PoE+ 802.3at, 48-56 V DC",
    unitCost: 165,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Small adapter that upgrades CONNECT PRO stations to hard-wired data and PoE+ power over one Cat 5 cable. Fits US/EU/UK 1-gang wall boxes.
    ports: [
      { ...port("Ethernet (PoE+)", "ethernet", "input", "rj45"), addressable: true, poeDrawW: 30, linkSpeed: "100M", notes: "RJ45, 10/100 Mbps, PoE+ 802.3at 48-56 V; switch must provide 30 W." },
      { ...port("Station Connector (Molex)", "power", "output"), notes: "Molex female to the CONNECT PRO station: 5.3 VDC 3 A / 9 VDC 3 A; max 15 W charge to iPad; carries network data." },
    ],
  },
  {
    id: "bf1b879d-fcf5-4b3d-933a-a8121a23cad6",
    deviceType: "dmx-node",
    label: "ENTTEC DIN Ethergate Mk2",
    shortName: "DIN Ethergate Mk2",
    manufacturer: "ENTTEC", modelNumber: "71031",
    referenceUrl: "https://www.enttec.com/sku/71031",
    searchTerms: ["71031", "din ethergate mk2", "enttec", "artnet dmx node", "sacn dmx gateway", "dwav"],
    widthMm: 72.3, heightMm: 34, depthMm: 100.5, weightKg: 0.091,
    powerDrawW: 7,
    voltage: "PoE af or 12-24 V DC, 7 W",
    unitCost: 266.56,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 4-module DIN-rail / surface mount two-port bidirectional eDMX to DMX512-A/RDM gateway; Art-Net, sACN, ESP, KiNet; IP20; 10/100 Mbps.
    ports: [
      { ...port("LAN 1 (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 7, linkSpeed: "100M", notes: "RJ45 10/100 Mbps; accepts IEEE 802.3af PoE." },
      { ...port("LAN 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "RJ45 10/100 Mbps; daisy-chain port." },
      { ...port("DMX 1", "dmx", "bidirectional", "phoenix"), notes: "Bi-directional DMX512-A / RDM, 4-pin Phoenix." },
      { ...port("DMX 2", "dmx", "bidirectional", "phoenix"), notes: "Bi-directional DMX512-A / RDM, 4-pin Phoenix." },
      { ...port("DC Power In", "power", "input", "phoenix"), notes: "2-pin Phoenix, 12-24 V DC (alternative to PoE)." },
    ],
  },
  {
    id: "afd2db08-43c6-4df8-8ccb-0040ea2ec22d",
    deviceType: "router",
    label: "Blackmagic Videohub 20x20 12G",
    shortName: "Videohub 20x20 12G",
    manufacturer: "Blackmagic Design", modelNumber: "VHUBSMAS12G2020",
    referenceUrl: "https://www.blackmagicdesign.com/products/blackmagicvideohub/techspecs",
    searchTerms: ["videohub", "20x20", "12g-sdi router", "vhubsmas12g2020", "sdi router", "dwav"],
    powerDrawW: 27.5,
    voltage: "AC 100-240 V 50/60 Hz",
    unitCost: 2635,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 20 x 20 12G-SDI router, 1 RU, 27.5 W max. Source: Blackmagic tech specs page, read 2026-12-15.
    ports: [
      { ...port("SDI In 1", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 2", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 3", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 4", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 5", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 6", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 7", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 8", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 9", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 10", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 11", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 12", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 13", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 14", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 15", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 16", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 17", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 18", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 19", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI In 20", "sdi", "input", "bnc"), notes: "12G-SDI input (auto-detects 270M to 12G), no re-sync." },
      { ...port("SDI Out 1", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 2", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 3", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 4", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 5", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 6", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 7", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 8", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 9", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 10", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 11", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 12", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 13", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 14", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 15", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 16", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 17", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 18", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 19", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("SDI Out 20", "sdi", "output", "bnc"), notes: "12G-SDI output, reclocked." },
      { ...port("Reference In", "genlock", "input", "bnc"), notes: "Tri-Sync or black burst reference input." },
      { ...port("Reference Out", "genlock", "output", "bnc"), notes: "Terminating loop-through reference output." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1000BASE-T. Router control via Videohub Ethernet protocol." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "Computer interface for setup and updates." },
      { ...port("AC Power", "power", "input", "iec"), notes: "Internal 100-240 V AC 50/60 Hz supply, IEC cable required." },
    ],
  },
  {
    id: "bf6a1759-6752-43cd-b430-199b5e8c0e58",
    deviceType: "switcher",
    label: "Blackmagic ATEM Television Studio 4K8 2TB",
    shortName: "ATEM TV Studio 4K8 2TB",
    manufacturer: "Blackmagic Design", modelNumber: "SWATEMTVSTC/K4K8/2",
    referenceUrl: "https://www.blackmagicdesign.com/products/atemtelevisionstudio/techspecs/W-APN-23",
    searchTerms: ["atem television studio 4k8", "4k8 2tb", "swatemtvstc", "atem", "live production switcher", "dwav"],
    powerDrawW: 120,
    voltage: "AC 100-240 V 50/60 Hz, 12 V DC",
    unitCost: 7695,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // ATEM Television Studio 4K8 2TB, 8 x 12G-SDI in, 10 aux out, integrated panel, 120 W. Source: Blackmagic tech specs, read 2026-12-15. Retailer sizes (585 x 375 x ~162-177 mm, 6.76 kg) are NOT used: not from the maker.
    ports: [
      { ...port("SDI In 1", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 2", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 3", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 4", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 5", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 6", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 7", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI In 8", "sdi", "input", "bnc"), notes: "12G-SDI input with re-sync and format conversion; 4 ch embedded audio." },
      { ...port("SDI Program Out", "sdi", "output", "bnc"), notes: "Program 12G-SDI output." },
      { ...port("SDI Aux Out 1", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 2", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 3", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 4", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 5", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 6", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 7", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 8", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 9", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Aux Out 10", "sdi", "output", "bnc"), notes: "12G-SDI aux output." },
      { ...port("SDI Multiview Out", "sdi", "output", "bnc"), notes: "12G-SDI multiview output (total 12 SDI outputs per maker: program, 10 aux, multiview)." },
      { ...port("HDMI Multiview Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0 multiview output." },
      { ...port("Mic In 1", "analog-audio", "input", "xlr-3"), notes: "Balanced analog XLR input." },
      { ...port("Mic In 2", "analog-audio", "input", "xlr-3"), notes: "Balanced analog XLR input." },
      { ...port("RCA In L", "analog-audio", "input", "rca"), notes: "RCA analog input (2 x RCA stereo pair)." },
      { ...port("RCA In R", "analog-audio", "input", "rca"), notes: "RCA analog input (2 x RCA stereo pair)." },
      { ...port("MADI In", "madi", "input", "bnc"), channelCount: 32, notes: "32 channel MADI on BNC." },
      { ...port("Audio Out 1", "analog-audio", "output", "trs-quarter"), notes: "1/4 inch jack analog output." },
      { ...port("Audio Out 2", "analog-audio", "output", "trs-quarter"), notes: "1/4 inch jack analog output." },
      { ...port("Audio Out 3", "analog-audio", "output", "trs-quarter"), notes: "1/4 inch jack analog output." },
      { ...port("Audio Out 4", "analog-audio", "output", "trs-quarter"), notes: "1/4 inch jack analog output." },
      { ...port("MADI Out", "madi", "output", "bnc"), channelCount: 64, notes: "64 channel MADI, up to 50 active." },
      { ...port("Talkback (XLR 5-pin)", "analog-audio", "bidirectional", "xlr-5"), notes: "5-pin XLR talkback input and output." },
      { ...port("Timecode In", "timecode", "input", "bnc") },
      { ...port("Timecode Out", "timecode", "output", "bnc") },
      { ...port("Reference In", "genlock", "input", "bnc"), notes: "Tri-Sync or black burst." },
      { ...port("Reference Out", "genlock", "output", "bnc"), notes: "Tri-Sync or black burst." },
      { ...port("Remote (RS-422)", "rs422", "bidirectional", "rj12"), notes: "RJ12 remote, supports RS-422 (camera head / deck control)." },
      { ...port("Talkback (RJ45)", "analog-audio", "bidirectional", "rj45"), notes: "RJ45 for 3rd party talkback systems. Not an Ethernet port." },
      { ...port("Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "10G", notes: "Port of built-in 4-port switch. 10/100/1000/10G BASE-T. Control panel, tally interface, remote cameras, streaming." },
      { ...port("Ethernet 2", "ethernet", "bidirectional", "rj45"), linkSpeed: "10G", notes: "4 x RJ45 switch, 10/100/1000/10G BASE-T." },
      { ...port("Ethernet 3", "ethernet", "bidirectional", "rj45"), linkSpeed: "10G", notes: "4 x RJ45 switch, 10/100/1000/10G BASE-T." },
      { ...port("Ethernet 4", "ethernet", "bidirectional", "rj45"), linkSpeed: "10G", notes: "4 x RJ45 switch, 10/100/1000/10G BASE-T." },
      { ...port("USB-C 1", "usb", "bidirectional", "usb-c"), notes: "USB 3.0: external drive recording, webcam out, software control." },
      { ...port("USB-C 2", "usb", "bidirectional", "usb-c"), notes: "USB 3.0: external drive recording, webcam out, software control." },
      { ...port("AC Power", "power", "input", "iec"), notes: "Internal 100-240 V AC 50/60 Hz, IEC C14." },
      { ...port("DC Power In", "power", "input", "xlr-4"), notes: "4-pin XLR 12 V DC input for external supply or battery." },
    ],
  },
  {
    id: "be46268e-c66d-4f42-ab10-fa3490248116",
    deviceType: "recorder",
    label: "Blackmagic HyperDeck Studio 4K Pro",
    shortName: "HyperDeck Studio 4K Pro",
    manufacturer: "Blackmagic Design", modelNumber: "HYPERDSTPR4K",
    referenceUrl: "https://www.blackmagicdesign.com/products/hyperdeckstudio/techspecs",
    searchTerms: ["hyperdeck studio 4k pro", "hyperdstpr4k", "hyperdeck", "sdi recorder", "12g recorder", "dwav"],
    widthMm: 482.6, heightMm: 44.2, depthMm: 236.2, weightKg: 2.54,
    powerDrawW: 100,
    voltage: "AC 100-240 V 50/60 Hz, 12 V DC",
    unitCost: 1799,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // HyperDeck Studio 4K Pro: 12G-SDI, 10G Ethernet, 2 SSD + 2 SD slots, 1 RU, 100 W max. Source: Blackmagic tech specs page, read 2026-12-15.
    ports: [
      { ...port("SDI In", "sdi", "input", "bnc"), notes: "12G-SDI input, up to 2160p60; 16 ch embedded audio." },
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 2.0 input; 8 ch embedded audio." },
      { ...port("SDI Out 1", "sdi", "output", "bnc"), notes: "12G-SDI output; fill/key capable." },
      { ...port("SDI Out 2 (Loop)", "sdi", "output", "bnc"), notes: "Second 12G-SDI output (loop 12G-SDI per maker)." },
      { ...port("SDI Monitor Out", "sdi", "output", "bnc"), notes: "SDI monitoring output with on-screen display; 3D LUT can be applied." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0 output; 8 ch embedded audio." },
      { ...port("Headphone Out", "analog-audio", "output", "trs-quarter"), notes: "6.35 mm headphone jack." },
      { ...port("Timecode In", "timecode", "input", "xlr-3"), notes: "XLR timecode input." },
      { ...port("Timecode Out", "timecode", "output", "xlr-3"), notes: "XLR timecode output." },
      { ...port("Reference In", "genlock", "input", "bnc"), notes: "Tri-Sync or black burst." },
      { ...port("Reference Out", "genlock", "output", "bnc"), notes: "Tri-Sync or black burst loop." },
      { ...port("RS-422 In", "rs422", "input", "db9"), notes: "RS-422 deck control in, DE-9 (Blackmagic manual)." },
      { ...port("RS-422 Out", "rs422", "output", "db9"), notes: "RS-422 deck control out, DE-9 (Blackmagic manual)." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "10G", notes: "10 Gb/s Ethernet. HyperDeck Ethernet Protocol, FTP." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB-C 3.1 Gen 2 (10 Gb/s): external drive recording, webcam out, setup." },
      { ...port("AC Power 1", "power", "input", "iec"), notes: "Internal 100-240 V AC 50/60 Hz supply (redundant pair)." },
      { ...port("AC Power 2", "power", "input", "iec"), notes: "Second redundant internal 100-240 V AC supply." },
      { ...port("DC Power In", "power", "input", "xlr-4"), notes: "4-pin XLR 12 V DC input for external supply or battery." },
    ],
  },
  {
    id: "648f1c22-da7a-4085-8a75-0fa73985448a",
    deviceType: "cable-accessory",
    label: "Extron USBC ProMax/15 Active USB-C Cable, 15 ft",
    shortName: "USBC ProMax/15",
    manufacturer: "Extron", modelNumber: "26-759-15",
    referenceUrl: "https://media.extron.com/public/download/files/brochure/2025_npb_usd_first_edition.pdf",
    searchTerms: ["usbc promax", "26-759-15", "extron usb-c cable", "8k usb-c active cable", "dwav"],
    unitCost: 305,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Active USB-C 10 Gbps cable, 15 ft (4.5 m): DisplayPort Alt Mode up to 8K (USB 2 data) or 4K with USB 10 Gbps, bidirectional USB data and power, USB Power Delivery up to 100 W; host end marked with a blue ring. Two USB-C ends.
    ports: [
      { ...port("USB-C Host End", "usb", "bidirectional", "usb-c"), notes: "Host-side end (blue ring). DisplayPort Alt Mode video out of the source; USB 10 Gbps; PD up to 100 W." },
      { ...port("USB-C Device End", "usb", "bidirectional", "usb-c"), notes: "Display/device-side end. USB data and power bidirectional." },
    ],
  },
  {
    id: "594a8759-1e48-4e8b-90b1-a5cb6cb3e74e",
    deviceType: "dmx-node",
    label: "ENTTEC ODE Mk3",
    shortName: "ODE Mk3",
    manufacturer: "ENTTEC", modelNumber: "70407",
    referenceUrl: "https://www.enttec.com/sku/70407",
    searchTerms: ["70407", "ode mk3", "enttec", "artnet dmx node", "2 universe ethernet dmx", "dwav"],
    widthMm: 129, heightMm: 40, depthMm: 58, weightKg: 0.091,
    powerDrawW: 7,
    voltage: "PoE af or 12-24 V DC, 7 W",
    unitCost: 336,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Two-universe bi-directional eDMX to DMX/RDM node with two female XLR5 ports, EtherCon RJ45 with PoE, Art-Net, Art-RDM, sACN, ESP; IP20; 10/100 Mbps.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "ethercon"), addressable: true, poeDrawW: 7, linkSpeed: "100M", notes: "EtherCon RJ45 10/100 Mbps; IEEE 802.3af PoE." },
      { ...port("DMX 1", "dmx", "bidirectional", "xlr-5"), notes: "Bi-directional DMX / RDM, female XLR5." },
      { ...port("DMX 2", "dmx", "bidirectional", "xlr-5"), notes: "Bi-directional DMX / RDM, female XLR5." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "DC jack, 12-24 V DC (optional; PoE alternative), max 580 mA." },
    ],
  },
  {
    id: "77e6462f-3aaf-41e0-a83d-4053d3c17b84",
    deviceType: "touch-controller",
    label: "Extron TLP Pro 725M 7\" Wall Mount TouchLink Pro Touchpanel (White)",
    shortName: "TLP Pro 725M",
    manufacturer: "Extron", modelNumber: "TLP Pro 725M",
    referenceUrl: "https://euro-trend.pl/wp-content/uploads/tlp_pro_725m_bro_revA.pdf",
    searchTerms: ["tlp pro 725m", "60-1563-03", "touchlink pro", "extron touchpanel", "7 inch touchpanel", "dwav"],
    widthMm: 183.9, heightMm: 128.2, depthMm: 30.4, weightKg: 0.499,
    voltage: "PoE 802.3af class 3",
    unitCost: 2670,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 7 in 1024x600 capacitive touchpanel, 10/100/1000 Ethernet with PoE 802.3af class 3, USB 2.0 device port, USB aux power out 5 V 275 mA, mono internal speaker. Mounts on wall, furniture or rack with optional kits (RM 5 rack kit, SMK 2, RWM 2). Part 60-1563-03 is the white version. Source: Extron TLP Pro 725M brochure.
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "1G", notes: "10/100/1000Base-T; PoE 802.3af class 3 is the power input." },
      { ...port("USB", "usb", "bidirectional"), notes: "1 high-speed USB 2.0 device port; also 5 VDC 275 mA auxiliary power output (brochure). Connector type not stated." },
    ],
  },
  {
    id: "eb0ed4d8-0055-4f84-bbe3-8ff2586875a6",
    deviceType: "lighting-processor",
    label: "CHAUVET Professional EPIX Drive 2000 IP",
    shortName: "EPIX Drive 2000 IP",
    manufacturer: "Chauvet Professional", modelNumber: "EPIXDRIVE2000IP",
    referenceUrl: "https://chauvetprofessional.com/wp-content/uploads/pdf/en/EPIXDRIVE2000IP.pdf",
    searchTerms: ["epix drive 2000 ip", "epixdrive2000ip", "chauvet pixel driver", "artnet kling-net sacn driver", "dwav"],
    widthMm: 268, heightMm: 84, depthMm: 263, weightKg: 5.443,
    powerDrawW: 560,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 1860,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // IP65 outdoor processor and 48 VDC power supply for 2000 LEDs of the EPIX IP and Tour system; Art-Net, Kling-Net, sACN; 20 universes (10 per output); 2 x 4-pin XLR outputs; OLED touchscreen and web server; -20 to 45 C.
    ports: [
      { ...port("Data (Etherkon)", "ethernet", "bidirectional", "other"), addressable: true, notes: "Seetronic Etherkon IP65 data connector (Art-Net / Kling-Net / sACN); count and speed not stated." },
      { ...port("Output A", "custom", "output", "xlr-4"), notes: "4-pin XLR device output, 48 VDC power plus data to EPIX fixtures; up to 10 Strip IP, 18 Strip Tour or 6 Bar Tour inline." },
      { ...port("Output B", "custom", "output", "xlr-4"), notes: "4-pin XLR device output, 48 VDC power plus data to EPIX fixtures; up to 10 Strip IP, 18 Strip Tour or 6 Bar Tour inline." },
      { ...port("Power In", "power", "input", "other"), notes: "Seetronic Powerkon IP65, 100-240 VAC 50/60 Hz auto-ranging; 5 ft cord with Edison plug included." },
      { ...port("Power Out (Link)", "power", "output", "other"), notes: "Seetronic Powerkon IP65 link output; links 3 units @ 120 V, 5 @ 208/230 V." },
    ],
  },
  {
    id: "8107c76d-fc67-4d8b-9a73-782bd9eee0f3",
    deviceType: "lighting-console",
    label: "Chroma-Q Vista MV Control Surface (no channels)",
    shortName: "Vista MV",
    manufacturer: "Chroma-Q", modelNumber: "Vista MV Control Surface No Channels",
    referenceUrl: "https://www.fullcompass.com/common/files/37746-ChromaQVistaQuickStartGuide.pdf",
    searchTerms: ["vista mv", "chroma-q vista mv", "vista control surface", "lighting console", "dwav"],
    widthMm: 200, heightMm: 65, depthMm: 280, weightKg: 1.996,
    powerDrawW: 2.5,
    voltage: "USB 5 V DC, 2.5 W max",
    unitCost: 1298.47,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Compact USB-powered control surface for Vista 3 software: 5 playback faders, 15 assignable buttons, grand master, 4 function keys, 2 physical DMX outputs (5-pin XLR); channels come from a separate Vista USB dongle. IP20, 0-40 C. Includes USB 2.0 A to B cable.
    ports: [
      { ...port("USB (Type B)", "usb", "input", "usb-b"), notes: "USB 2.0 Type B to the host PC or Mac running Vista 3; also powers the surface (5 V DC, 2.5 W max). A-to-B cable included." },
      { ...port("DMX Out 1", "dmx", "output", "xlr-5"), notes: "Neutrik 5-pin female XLR DMX512 output; needs a channel dongle for output." },
      { ...port("DMX Out 2", "dmx", "output", "xlr-5"), notes: "Neutrik 5-pin female XLR DMX512 output; needs a channel dongle for output." },
    ],
  },
  {
    id: "f5dadcb3-ba35-4d0b-9b4c-c545a397969f",
    deviceType: "ptz-camera",
    label: "BirdDog X1 PTZ Camera (Black)",
    shortName: "X1",
    manufacturer: "BirdDog", modelNumber: "BDX1B",
    referenceUrl: "https://birddog.tv/x1-techspecs/",
    searchTerms: ["birddog x1", "x1 ptz", "ndi hx3 camera", "bdx1b", "20x ptz camera", "dwav"],
    widthMm: 171.6, heightMm: 192.6, depthMm: 171.6, weightKg: 1.361,
    powerDrawW: 13,
    voltage: "DC 12 V 2 A or PoE af, 13 W",
    unitCost: 999,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // BirdDog X1: 1080p60 PTZ camera, Sony 1/2.8 in CMOS, 20x optical zoom (f=5.5-110 mm, F1.6-3.5), NDI HX2/HX3, SRT, RTSP, RTMP, HDMI and USB-C UVC out, Wi-Fi 5, halo tally, 255 presets, VISCA / VISCA-IP, Q-SYS / Crestron / Companion control.
    ports: [
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI video output, up to 1080p60." },
      { ...port("USB-C (UVC)", "usb", "output", "usb-c"), notes: "USB-C UVC 1.1 video output, independent of HDMI." },
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 13, linkSpeed: "100M", notes: "RJ45 10/100 adaptive; NDI HX2/HX3, SRT, RTSP, RTMP, VISCA-IP, BirdUI; IEEE 802.3af PoE." },
      { ...port("RS-232 In", "serial", "input"), notes: "RS-232 control input (VISCA 38400/9600/4800/2400 baud); connector type not stated." },
      { ...port("RS-232 Out", "serial", "output"), notes: "RS-232 output for daisy-chained VISCA; connector type not stated." },
      { ...port("RS-485", "rs485", "bidirectional"), notes: "RS-485 control; connector type not stated." },
      { ...port("Wi-Fi Antenna", "rf", "bidirectional", "wireless"), notes: "IEEE 802.11ac (Wi-Fi 5) with included 2 dBi antenna." },
      { ...port("DC Power In", "power", "input"), notes: "DC 12 V, 2.0 A max; connector not stated." },
    ],
  },
  {
    id: "4310d7c5-d855-4ace-aea1-e53a182f093f",
    deviceType: "led-fixture",
    label: "CHAUVET Professional Ovation E-260WW (White housing, no lens tube)",
    shortName: "Ovation E-260WW White",
    manufacturer: "Chauvet Professional", modelNumber: "OVATIONE260WWWHT",
    referenceUrl: "https://chauvetprofessional.com/wp-content/uploads/pdf/en/OVATIONE260-2.pdf",
    searchTerms: ["ovation e-260ww", "ovatione260wwwht", "chauvet ellipsoidal", "led ers", "warm white ellipsoidal", "dwav"],
    widthMm: 495, heightMm: 285, depthMm: 487, weightKg: 6.985,
    powerDrawW: 232,
    voltage: "AC 100-240 V, 50/60 Hz",
    unitCost: 1349.95,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 230 W warm-white (3149 K, CRI 96) LED ellipsoidal (ERS) light engine, no lens tube; DMX/RDM, 1/2/3/6 channels; IP20; power linking 6 units at 120 V; accepts 19, 26, 36, 50 degree lens tubes.
    ports: [
      { ...port("DMX 3-pin", "dmx", "bidirectional", "xlr-3"), notes: "3-pin XLR DMX/RDM connector; in/out arrangement not stated by the maker." },
      { ...port("DMX 5-pin", "dmx", "bidirectional", "xlr-5"), notes: "5-pin XLR DMX/RDM connector; in/out arrangement not stated by the maker." },
      { ...port("Power In", "power", "input", "powercon"), notes: "100-240 VAC 50/60 Hz auto-ranging; CRM says powerCON cord, current sheet says Seetronic Powerkon IP65 (older units shipped powerCON)." },
      { ...port("Power Out (Link)", "power", "output", "powercon"), notes: "Linking output; 6 units @ 120 V, 10 @ 208 V, 12 @ 230 V." },
    ],
  },
  {
    id: "10994cad-80f8-4f2b-bd61-9f29db347338",
    deviceType: "subwoofer",
    label: "TruAudio B23 5.1 in-wall home theater system with CSUB-12",
    shortName: "B23-5.1-CSUB",
    manufacturer: "TruAudio", modelNumber: "B23-5.1-CSUB",
    referenceUrl: "https://www.gowifi.co.nz/specs/OnesheetCSUBc.pdf",
    searchTerms: ["b23-5.1-csub", "csub-12", "b23-265lcr", "b23-265sur", "truaudio 5.1", "dwav"],
    widthMm: 385, heightMm: 380, depthMm: 402,
    dwavVerified: true,
    // B23-265LCR: in-wall 2-way, dual 6.5 in carbon fibre woofers, dual 1 in titanium tweeters, 220 W, 4 ohm, 45 Hz-20 kHz, 90 dB; finish 25.25 H x 13.44 W x 4.19 D in (642 x 342 x 106 mm), cutout 24.25 H x 12.44 W in (616 x 316 mm). B23-265SUR: dipole/bipole surround, 220 W, 4 ohm, 91 dB, same finish size and cutout (642 x 342 x 106 mm, 616 x 316 mm). Weights and subwoofer mains draw are not published in the maker sheets.
    ports: [
      { ...port("Line In L (RCA)", "analog-audio", "input", "rca"), notes: "RCA left line-level input, 200 mV for full 350 W output." },
      { ...port("Line In R (RCA)", "analog-audio", "input", "rca"), notes: "RCA right line-level input." },
      { ...port("LFE In", "analog-audio", "input", "rca"), notes: "LFE input, 28-200 Hz range per family; bypasses the crossover on the sub." },
      { ...port("High Level In", "speaker-level", "input", "binding-post"), notes: "Speaker-level input; connector type not stated on the sheet." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "Mains power for the internal 350 W amplifier; supply voltage not published on the one-sheet." },
    ],
  },
  {
    id: "2af72860-6d79-41c1-9f3d-b64d1ed31c5d",
    deviceType: "hdbaset-extender",
    label: "Atlona AT-UHD-EX-70-2PS TX/RX Kit",
    shortName: "UHD-EX-70-2PS",
    manufacturer: "Atlona", modelNumber: "AT-UHD-EX-70-2PS",
    referenceUrl: "https://tools.clevertouch.com/UploadedSpecSheets/AT-UHD-EX-70-2PS-Spec.pdf",
    searchTerms: ["at-uhd-ex-70-2ps", "atlona hdbaset", "uhd ex 70", "hdbaset extender kit", "dwav"],
    widthMm: 109, heightMm: 25, depthMm: 76, weightKg: 0.454,
    powerDrawW: 1.6,
    voltage: "5 V DC 1.2 A (per unit)",
    dwavVerified: true,
    // Kit of two boxes, no single main unit: AT-UHD-EX-70-2PS-TX (HDMI in, HDBaseT out) and -RX (HDBaseT in, HDMI out), each with its own 5 V DC 1.2 A supply (AC 100-240 V in). Size is one box (both identical): 109 W x 25 H x 76 D mm, 129 mm wide / 27 mm high with mounting ears. Weight is the sum of published unit weights: TX 0.22 kg (0.49 lb) + RX 0.24 kg (0.53 lb) = 1.0 lb; shipping 0.8 kg (1.76 lb). Power 1.55 W consumption (idle 0.58 W) as published for the kit. Quarter-rack width; no rack-shelf kit published. 4K60 4:2:0 / 4K30 4:4:4 HDMI over one CAT cable: 70 m at 1080p, 40 m at 4K on CAT6a/7. No PoE, no control extension (no RS-232/IR/LAN). Spec sheet is dated 2014; maker lists the kit as discontinued (earlier pass).
    ports: [
      { ...port("TX HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI input, HDCP 2.2; up to 4K/UHD30 4:4:4 or 4K60 4:2:0." },
      { ...port("TX HDBaseT Out", "hdbaset", "output", "rj45"), notes: "HDBaseT to RX over CAT5e/6/6a/7; 40 m at 4K, 70 m at 1080p (CAT6a/7). Not Ethernet, no PoE." },
      { ...port("TX DC 5V In", "power", "input", "barrel"), notes: "5 V DC 1.2 A from supplied AC adapter." },
      { ...port("TX Firmware USB", "usb", "bidirectional", "usb-mini"), notes: "Front-panel mini-USB for firmware updates." },
      { ...port("RX HDBaseT In", "hdbaset", "input", "rj45"), notes: "HDBaseT from TX. Not Ethernet, no PoE." },
      { ...port("RX HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI output to display, HDCP 2.2, EDID communication." },
      { ...port("RX DC 5V In", "power", "input", "barrel"), notes: "5 V DC 1.2 A from supplied AC adapter." },
      { ...port("RX Firmware USB", "usb", "bidirectional", "usb-mini"), notes: "Front-panel mini-USB for firmware updates." },
    ],
  },
  {
    id: "f9e042d2-7932-4d3a-991d-21b5c2376f03",
    deviceType: "camera",
    label: "Cisco Quad Camera",
    shortName: "Quad Camera",
    manufacturer: "Cisco", modelNumber: "CS-QUADCAM2=",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/spark-room-kit-series/room-kit-eq-ds.html",
    searchTerms: ["quad camera", "cs-quadcam2", "quadcam2", "room kit eq", "cisco quad camera", "dwav"],
    widthMm: 950, heightMm: 120, depthMm: 103, weightKg: 4.808,
    voltage: "12 V DC (PSU-12VDC-70W-GR)",
    dwavVerified: true,
    ports: [
      { ...port("HDMI Out (video)", "hdmi", "output", "hdmi"), notes: "Video over HDMI to the codec (single 1080p up to 60 fps output)." },
      { ...port("Ethernet (camera control)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Camera control Ethernet (LAN) to the codec." },
      { ...port("Subwoofer Out", "analog-audio", "output", "rca"), notes: "1 RCA output for subwoofer." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "12 V DC from PSU-12VDC-70W-GR (100-240 V AC, 50/60 Hz) supplied in the box." },
    ],
  },
  {
    id: "1a13a05f-381e-4c42-8805-eca2404f3899",
    deviceType: "touch-controller",
    label: "Cisco Room Navigator (Table)",
    shortName: "Room Navigator",
    manufacturer: "Cisco", modelNumber: "CS-T10-TS-L-K9=",
    referenceUrl: "https://www.cisco.com/c/en/us/products/collateral/collaboration-endpoints/webex-room-series/datasheet-c78-744227.html",
    searchTerms: ["room navigator", "cs-t10-ts", "ttc5-15", "webex room navigator", "cisco navigator", "dwav"],
    widthMm: 242, heightMm: 71, depthMm: 163, weightKg: 0.635,
    voltage: "PoE 802.3af Class 0",
    dwavVerified: true,
    ports: [
      { ...port("Ethernet (PoE)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 15.4, linkSpeed: "100M", notes: "RJ45 100 Mbps for LAN or direct pairing; PoE 802.3af Class 0 (15.4 W class limit used; no wattage published)." },
      { ...port("Micro-USB (service)", "usb", "bidirectional", "usb-micro"), notes: "Service port." },
    ],
  },
  {
    id: "0eb5eb8c-6447-44b7-8d0d-7b7518d099fd",
    deviceType: "video-bar",
    label: "Jabra PanaCast 50 Room System (Teams Rooms)",
    shortName: "PanaCast 50 Room System",
    manufacturer: "Jabra", modelNumber: "PanaCast 50 Room System MTR",
    referenceUrl: "https://www.jabra.com/_/media/Jabra_VXi_Product-Documentation/Jabra-PanaCast-50-Room-System/Tech-specs/RevG/EN-Jabra-PanaCast-50-Room-System-Tech-Spec-180825-Web.pdf",
    searchTerms: ["panacast 50", "panacast 50 room system", "jabra mtr", "thinksmart core", "8601", "dwav"],
    widthMm: 650, heightMm: 80, depthMm: 125, weightKg: 2.223,
    dwavVerified: true,
    // OFE kit (customer-owned gear), taken as the PanaCast 50 Room System for Microsoft Teams Rooms, the current kit (Jabra part families 8601-xxx by region). Main unit taken as the Jabra PanaCast 50 video bar (camera/audio bar, the largest body); the kit's compute is the Lenovo ThinkSmart Core.
    // Kit: Jabra PanaCast 50 (black; power supply, wall mount, 2 m USB-C to USB-A USB 3.0 cable, privacy cover) + Lenovo ThinkSmart Core (226 x 37.5 x 200 mm, 1120 g; 1x HDMI in, 2x HDMI out, RJ45, 2x USB-A 3.2 Gen 2, 1x USB-A 3.2 Gen 1, USB-C 3.2 Gen 2, USB-C 3.2 Gen 1; standard Think power adapter) + Lenovo ThinkSmart Controller (10.1 in touch, 265.5 x 168.1 x 13 mm, 753.8 g; 1x USB-C 2.0, 3.5 mm headset) + power adapter, mounting bracket, 10 m USB-C cable. Whole kit weighs 21.8-22.1 lb (regional plug); package 165 x 698 x 550 mm.
    // PanaCast 50 bar: 650 W x 80 H x 125 D mm, 2200 g (4.9 lb), three cameras 180 deg H x 54 deg V, panoramic 4K 3840x1080p30, up to 6x lossless digital zoom, 8 mics, 4 speakers (2x 2 in woofer, 2x 3/4 in tweeter), Aux-Out, BLE, Wi-Fi 802.11ac. Power rating of the PanaCast 50 supply is not published (the 12 V 5 A rating Jabra prints is for the different PanaCast 50 VBS).
    ports: [
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB-C to the ThinkSmart Core/PC; supplied 2 m USB-C to USB-A cable is USB 3.0." },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "USB-A interface listed on the tech sheet (USB 2.0 / 3.0 supported)." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 for connection to supported management systems; no PoE mentioned." },
      { ...port("Aux Out", "analog-audio", "output", "trs-eighth"), notes: "Aux-Out listed on the tech sheet; connector type not stated (3.5 mm assumed)." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "External power supply (PanaCast 50 power supply 14202-20); rating not published." },
    ],
  },
  {
    id: "d2b2c7ec-55a1-4018-af4a-0d3175997b12",
    deviceType: "hdmi-extender",
    label: "Sound Control RC8-CQC-K RemoteCam8 Cisco Quad Camera Kit",
    shortName: "RC8-CQC-K",
    manufacturer: "Sound Control Technologies", modelNumber: "RC8-CQC-K",
    referenceUrl: "https://www.soundcontrol.net/documentation/DataSheets/SCT_Data_Sheet_RemoteCam8.pdf",
    searchTerms: ["dwav"],
    widthMm: 229, heightMm: 34, depthMm: 135, weightKg: 1.315,
    voltage: "48 VDC 2.5 A (WPS-48)",
    dwavVerified: true,
    // RETIRED SKU, replaced by RC8-CQC-PA-K. Same RemoteCam8 extension kit as RC8-CQC (RC8-CE camera end, RC8-HE head end, WPS-48 supply, cables); the -K suffix is believed to be the project pack that adds rack shelf/mount, but no maker document found itemizes the -K contents. RC-RKM rack shelf is 2RU, 12 in deep per the sheet.
    ports: [
      { ...port("CE HDMI In 1", "hdmi", "input", "hdmi"), notes: "Camera End RC8-CE: independent HDMI input from the Quad Camera, up to 1080p60." },
      { ...port("CE HDMI In 2", "hdmi", "input", "hdmi"), notes: "Camera End RC8-CE: second independent HDMI input from the Quad Camera." },
      { ...port("CE Audio In/Out", "analog-audio", "bidirectional", "trs-eighth"), notes: "Camera End RC8-CE: 3.5 mm TRS jacks, stereo line level unbalanced (in and out)." },
      { ...port("CE Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Camera End RC8-CE: single 10/100 port for the camera." },
      { ...port("CE SCTLink", "ethernet", "bidirectional", "rj45"), notes: "Camera End: shielded CAT6 SCTLink to the head end, 10 m min to 100 m max; carries power, control, dual video, dual audio. Not standard Ethernet." },
      { ...port("CE Power Out", "power", "output", "multipin"), notes: "Camera End RC8-CE: 4-pin DIN power output to the camera (no camera PSU needed)." },
      { ...port("HE HDMI Out 1A", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: first set of independent 1x2 DA HDMI outputs." },
      { ...port("HE HDMI Out 1B", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: first set, second output." },
      { ...port("HE HDMI Out 2A", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: second set of 1x2 DA HDMI outputs." },
      { ...port("HE HDMI Out 2B", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: second set, second output." },
      { ...port("HE ARC Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "Head End RC8-HE: 3.5 mm TRS stereo line level unbalanced; ARC/analog selectable, sent to the Quad Camera speaker." },
      { ...port("HE Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Head End RC8-HE: two port 10/100 layer 2 switch for control expansion." },
      { ...port("HE Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Head End RC8-HE: second switch port." },
      { ...port("HE SCTLink", "ethernet", "bidirectional", "rj45"), notes: "Head End: shielded CAT6 SCTLink to the camera end. Not standard Ethernet." },
      { ...port("HE Power In", "power", "input", "multipin"), notes: "Head End RC8-HE: 3-pin DIN, 48 VDC from the included WPS-48 supply (100-240 VAC 1.8 A max in, 48 VDC 2.5 A out)." },
    ],
  },
  {
    id: "4e8a2f12-2f5d-4303-9ac4-869bfc7e23a4",
    deviceType: "hdmi-extender",
    label: "Sound Control RC8 Gen2 extension kit with RC-RKPA rack shelf and wall mount",
    shortName: "RC8-CQC-PA-K",
    manufacturer: "Sound Control Technologies", modelNumber: "RC8-CQC-PA-K",
    referenceUrl: "https://docs.soundcontrol.net/wp-content/uploads/dlm_uploads/2025/11/Power-SCT_Data_Sheet_RC8_Gen2.pdf",
    searchTerms: ["rc8-cqc-pa-k", "rc8-he", "rc8-ce", "rc-rkpa", "cisco quad camera extension", "remotecam8", "dwav"],
    widthMm: 256, heightMm: 34, depthMm: 110, weightKg: 1.225,
    powerDrawW: 14,
    voltage: "AC 100-240 V, 14 W + camera",
    dwavVerified: true,
    // No single main unit: the head end is the largest body, size is the RC8-HE (256 W x 34 H x 110 D mm; 468 g); the CE is 186 x 40 x 110 mm, 363 g; supply 75 x 25 x 151 mm, 380 g. Weight = published module and supply weights summed (468+363+380 g = 1.21 kg, 2.7 lb), shelf, cables and mount not included. A linked kit consumes 14 W plus the camera.
    // For Cisco Quad Camera with SX80, Codec EQ, Codec Plus, Codec Pro. Rack shelf is 1RU per the maker page; its own size and weight are not published (drawing 801-1333/802-1333 parts only).
    ports: [
      { ...port("HE HDMI Out 1", "hdmi", "output", "hdmi"), notes: "RC8-HE HDMI output 1 to codec (1x2 distribution amplifier, buffered, HDCP to 2.2, up to 4K30)." },
      { ...port("HE HDMI Out 2", "hdmi", "output", "hdmi"), notes: "RC8-HE HDMI output 2 (second codec, or a display)." },
      { ...port("HE ARC / Analog In", "analog-audio", "input", "trs-eighth"), notes: "3.5 mm TRS stereo line level, unbalanced; selectable ARC/analog, sends audio to the Quad Camera speaker via the HDMI channel." },
      { ...port("HE Audio In", "analog-audio", "input", "trs-eighth"), notes: "3.5 mm TRS stereo line level, unbalanced." },
      { ...port("HE Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm TRS stereo line level, unbalanced." },
      { ...port("HE Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 port of a two-port layer 2 switch (codec or control)." },
      { ...port("HE Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 port of a two-port layer 2 switch." },
      { ...port("HE RS-232", "serial", "bidirectional", "terminal-block"), notes: "3-pin terminal block RS-232 for codec integration; sends status/diagnostics to Cisco codecs automatically." },
      { ...port("HE SCTLink", "custom", "bidirectional", "rj45"), notes: "SCTLink RJ45 to the CE module: power, PTZ control, dual video and dual-channel audio over CAT6 or better shielded, 10-100 m. Not Ethernet." },
      { ...port("HE DC In", "power", "input", "other"), notes: "48 V DC from the WPS-48V2.5A supply (3-pin DIN output connector)." },
      { ...port("CE SCTLink", "custom", "bidirectional", "rj45"), notes: "SCTLink RJ45 from the HE module. Not Ethernet." },
      { ...port("CE HDMI (camera)", "hdmi", "bidirectional", "hdmi"), notes: "HDMI to the camera on the 0.3 m cable; carries camera video back to the HE and audio out to the camera speaker." },
      { ...port("CE Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Single 10/100 port to the camera for control." },
      { ...port("CE Camera Power Out", "power", "output", "other"), notes: "12 V DC out on a 4-pin DIN to the camera (no factory camera PSU needed)." },
    ],
  },
  {
    id: "d6fad848-b6fe-4689-be9f-8d9aa193ea4b",
    deviceType: "power-distribution",
    label: "Middle Atlantic PWR-9-RPM",
    shortName: "PWR-9-RPM",
    manufacturer: "Middle Atlantic", modelNumber: "PWR-9-RPM",
    referenceUrl: "https://www.legrandav.com/products/power/horizontal_rackmount_power/essex_rackmount_power_distribution_unit/pwr-9-rpm",
    searchTerms: ["pwr-9-rpm", "middle atlantic", "dwav"],
    widthMm: 482.6, heightMm: 44.2, depthMm: 110.2, weightKg: 2.404,
    voltage: "120 V AC, 15 A",
    dwavVerified: true,
    // Local meter on the front.
    ports: [
      { ...port("AC Input (NEMA 5-15P cord)", "power", "input", "edison") },
      { ...port("AC Outlet 1", "power", "output", "edison") },
      { ...port("AC Outlet 2", "power", "output", "edison") },
      { ...port("AC Outlet 3", "power", "output", "edison") },
      { ...port("AC Outlet 4", "power", "output", "edison") },
      { ...port("AC Outlet 5", "power", "output", "edison") },
      { ...port("AC Outlet 6", "power", "output", "edison") },
      { ...port("AC Outlet 7", "power", "output", "edison") },
      { ...port("AC Outlet 8", "power", "output", "edison") },
      { ...port("AC Outlet 9", "power", "output", "edison") },
    ],
  },
  {
    id: "8c2a6f5e-7b70-43ae-b98b-0dd56a755442",
    deviceType: "assistive-listening",
    label: "Listen LS-55-216 iDSP Prime Level III Stationary RF System (LT-800-216-01 transmitter)",
    shortName: "LS-55-216",
    manufacturer: "Listen Technologies", modelNumber: "LS-55-216",
    referenceUrl: "https://goknight.com/content/documentation/LT-800-216-01.pdf",
    searchTerms: ["ls-55-216", "lt-800-216-01", "lt-800", "lr-4200-216", "listen assistive listening", "216 mhz", "dwav"],
    widthMm: 215.9, heightMm: 44.5, depthMm: 231.9, weightKg: 1.179,
    powerDrawW: 15.6,
    voltage: "12 V DC 1.3 A (LA-207 PSU)",
    dwavVerified: true,
    // Kit LS-55-216 (maker sheet 91407): 1x LT-800-216-01 stationary RF transmitter, 1x LA-122 universal antenna kit, 1x LA-326 universal rack mounting kit, 4x LR-4200-216 iDSP RF receivers, 4x LA-401 ear speakers, 2x LA-430 earphone/neck-loop lanyards, 1x LPT-A107-B dual RCA cable (2 m), 1x LA-381-01 12-unit charging tray, 1x LA-304 signage kit.
    // Spec is the MAIN unit, the LT-800-216-01 transmitter: 8.50 W x 1.75 H x 9.13 D in, 2.6 lb (3.5 lb with power supply). One rack space high, half-rack wide; one or two transmitters per rack space with the LA-326 kit. 100 mW at 216 MHz, 57 channels, range to 3,000 ft. Power: LA-207 supply 100-240 V AC in, 12 V DC 1.3 A 15.6 W out (power_max_w is the supply rating; the transmitter draw is not published). Kit shipping weight is 24.0 lb (10.87 kg). Receiver, charging tray and antenna sizes were not researched.
    ports: [
      { ...port("Audio In 1 (XLR/TRS)", "analog-audio", "input", "combo-xlr-trs"), notes: "Balanced XLR/1/4 in combo, mic or line (0 / -55 dBu nominal), +12 V phantom power available, +21 dBu max line." },
      { ...port("Audio In 2 (RCA L)", "analog-audio", "input", "rca"), notes: "Phono, unbalanced, -10 / +10 dBu nominal, +30 dBu max, 100 k ohm; line or speaker level selectable." },
      { ...port("Audio In 2 (RCA R)", "analog-audio", "input", "rca"), notes: "Phono, unbalanced, second channel of input 2." },
      { ...port("Mix Audio Out (RCA L)", "analog-audio", "output", "rca"), notes: "Mixed output of inputs 1 and 2, unbalanced, -10 dBu nominal, +15 dBu max." },
      { ...port("Mix Audio Out (RCA R)", "analog-audio", "output", "rca"), notes: "Second phono of the mixed output." },
      { ...port("Headphone Out", "analog-audio", "output", "trs-eighth"), notes: "Front panel 3.5 mm stereo monitor output, +3 dBu max." },
      { ...port("Antenna", "rf", "output", "bnc"), notes: "BNC 50 ohm; 216 MHz, 100 mW; RG-58 under 50 ft, RG-8 over 50 ft." },
      { ...port("DC In", "power", "input", "barrel"), notes: "12 V DC 1.3 A from LA-207 supply, 5.0 mm OD / 2.5 mm ID barrel." },
    ],
  },
  {
    id: "5509b53c-7c6b-4cbd-bdf9-c6c986fea50e",
    deviceType: "hdmi-extender",
    label: "Sound Control RC5-CW4-KS Cisco PTZ 4K extension kit with rack shelf and wall mount",
    shortName: "RC5-CW4-KS",
    manufacturer: "Sound Control Technologies", modelNumber: "RC5-CW4-KS",
    referenceUrl: "https://www.soundcontrol.net/documentation/DataSheets/SCT_Data_Sheet_RemoteCam5.pdf",
    searchTerms: ["rc5-cw4-ks", "rc5-cw4", "rc5-he", "rc5-ce", "rc-rk2", "rcm-uni", "cisco ptz 4k extension", "dwav"],
    widthMm: 96, heightMm: 38, depthMm: 91, weightKg: 0.59,
    powerDrawW: 7.5,
    voltage: "AC 100-240 V, 7.5 W + camera",
    dwavVerified: true,
    // Kit RC5-CW4-KS = RC5-CW4 base kit (RC5-CE camera module + RC5-HE head end + WPS-12 30 V DC 2 A supply + cables RCC-C011-0.3M, RCC-C037-0.3M, PPC-025-0.3M, RCC-M013-1.0M, RCC-H001-1.0M, RCC-H016-1.0M) + RCM-UNI universal camera wall mount + RC-RK2 1RU 9 in rack shelf. For the Cisco Webex PTZ 4K camera.
    // No single main unit. Size = largest body, per the RemoteCam5 sheet: RC5-HE 96 W x 38 H x 91 D mm, 226 g (corrected 2026-12-28: 118 mm was the WPS-12 supply, 30 x 47 x 118 mm, 236 g). RC5-CE 63 x 23 x 95 mm, 136 g. Weight = sum of module and supply weights (226+136+236 g = 0.60 kg, 1.3 lb); shelf, mount and cables not included. A linked kit consumes 7.5 W plus the camera.
    // RC-RK2 shelf per maker drawing: 19.0 in wide, 1.72 in (1RU) high, 9 in deep (maker page); weight not published. RCM-UNI size/weight not published. SCTLink distance 10-100 m (CAT5e/6).
    ports: [
      { ...port("HE HDMI Out", "hdmi", "output", "hdmi"), notes: "RC5-HE HDMI output to the codec; HDCP to 2.2, up to 4K30." },
      { ...port("HE Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 port of a two-port layer 2 switch; codec, second camera or touch panel." },
      { ...port("HE Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 port of the two-port switch." },
      { ...port("HE RS-232", "serial", "bidirectional", "other"), notes: "Cisco status RS-232 via the USB-A to RS-232 cable (RCC-M013); DIP switch 1 enables Cisco communication. Connector type not stated." },
      { ...port("HE SCTLink", "custom", "bidirectional", "rj45"), notes: "SCTLink RJ45 to the CE: power, control and video over CAT5e/CAT6, 10-100 m. Not Ethernet." },
      { ...port("HE DC In", "power", "input", "barrel"), notes: "30 V DC, 2 A max from WPS-12 (5.5 x 2.5 mm barrel)." },
      { ...port("CE SCTLink", "custom", "bidirectional", "rj45"), notes: "SCTLink RJ45 from the HE module. Not Ethernet." },
      { ...port("CE HDMI (camera)", "hdmi", "input", "hdmi"), notes: "HDMI from the camera on the 270 degree 0.3 m cable." },
      { ...port("CE Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Single 10/100 port to the camera for control." },
      { ...port("CE Camera Power Out", "power", "output", "barrel"), notes: "12 V DC, 3.5 A max, 5.5 x 2.5 mm jack, to the camera." },
    ],
  },
  {
    id: "20385168-6f39-4a85-926f-8ff1dbebe850",
    deviceType: "occupancy-sensor",
    label: "Extron ECM S10 eBUS Partition Sensor Set",
    shortName: "ECM S10",
    manufacturer: "Extron", modelNumber: "ECM S10 (60-1705-03)",
    referenceUrl: "https://media.extron.com/public/download/files/userman/68-1449-56_B_ECM_S10_SUG.pdf",
    searchTerms: ["ecm s10", "60-1705-03", "extron partition sensor", "ebus partition sensor", "dwav"],
    widthMm: 89, heightMm: 134, depthMm: 63, weightKg: 0.181,
    powerDrawW: 1,
    voltage: "eBUS or 12 V DC, 1.0 W",
    dwavVerified: true,
    // Receiver is powered by eBUS (or a 12 V DC supply) and feeds the transmitter 14 V DC on a 2-pole screw connector; label PWR LOAD = 1.0 W. Up to eight sensors per IPCP over eBUS. Device type taken as occupancy-sensor (closest in the type list; it is an IR beam partition sensor).
    ports: [
      { ...port("RX eBUS", "ebus", "bidirectional", "terminal-block"), notes: "4-pole captive screw eBUS port (+V, +S, -S, G): powers the receiver and carries the open/closed signal to an IPCP; up to 8 sensors per IPCP." },
      { ...port("RX Digital Output", "contact-closure", "output", "terminal-block"), notes: "2-pole captive screw digital output for open/closed status to a Digital I/O port (Extron or third party)." },
      { ...port("RX Power Output to TX", "power", "output", "terminal-block"), notes: "2-pole captive screw, 14 V DC to the transmitter; user supplies the cable." },
      { ...port("TX Power Input", "power", "input", "terminal-block"), notes: "12 in (305 mm) pigtail with 2-pole captive screw connector, 14 V DC from the receiver. No eBUS port on the transmitter." },
    ],
  },
  {
    id: "e1cc9e5c-790c-4217-96e9-7fe3d5aa35db",
    deviceType: "display",
    label: "Sony BRAVIA FW-85BZ40L 85in Professional Display",
    shortName: "FW-85BZ40L",
    manufacturer: "Sony", modelNumber: "FW-85BZ40L",
    referenceUrl: "https://ik.imagekit.io/pimberly/65707b38e31f5a94719d7ba0/ee22fc66/67608a3c8bf0f408935f97c5/mmo_112406137_1687500854_9897_8626.pdf",
    searchTerms: ["fw-85bz40l", "fw85bz40l", "bz40l", "bravia 85 pro", "sony 85 professional display", "dwav"],
    widthMm: 1899, heightMm: 1089, depthMm: 71, weightKg: 44.497,
    powerDrawW: 373,
    dwavVerified: true,
    // 85 in 4K HDR professional BRAVIA, 650 nit, 24/7, Android TV, Wi-Fi integrated. 1899 x 1089 x 71 mm without stand (2036 x 1239 x 258 mm with the optional table-top stand), 44.5 kg / 98.1 lb. VESA 400 x 400 mm. Rated power 373 W, standby 0.5 W. Side-mounted connectors. Spec sheet is Sony's own FW-85BZ40L leaflet (Turkish locale copy hosted on a distributor CDN; pro.sony itself returns 403 to fetchers).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "HDCP 2.3, 4096x2160p60 / 3840x2160p60 supported. Side mounted." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi"), notes: "HDCP 2.3. Side mounted." },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi"), notes: "HDCP 2.3. Side mounted." },
      { ...port("HDMI In 4", "hdmi", "input", "hdmi"), notes: "HDCP 2.3. Side mounted." },
      { ...port("Composite Video In", "composite", "input", "trs-eighth"), notes: "1 composite input, side, mini jack." },
      { ...port("Analog Audio In", "analog-audio", "input"), notes: "1 analog audio input (side, analog conversion); connector not stated." },
      { ...port("Digital Audio Out", "spdif", "output"), notes: "1 digital audio output (side); connector type not stated." },
      { ...port("USB 1", "usb", "bidirectional"), notes: "2 USB ports, side; type not stated." },
      { ...port("USB 2", "usb", "bidirectional"), notes: "2 USB ports, side; type not stated." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "1 Ethernet input (side); IP control supported. Speed not stated." },
      { ...port("RS-232C", "serial", "bidirectional"), notes: "RS-232C control; connector not stated." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "Rated 373 W, 0.5 W standby." },
    ],
  },
  {
    id: "1085c634-3b8b-4f5f-90be-d6330e84b6ed",
    deviceType: "hdmi-extender",
    label: "Sound Control RC8-CQC RemoteCam8 Cisco Quad Camera Extension Kit",
    shortName: "RC8-CQC",
    manufacturer: "Sound Control Technologies", modelNumber: "RC8-CQC",
    referenceUrl: "https://www.soundcontrol.net/documentation/DataSheets/SCT_Data_Sheet_RemoteCam8.pdf",
    searchTerms: ["dwav"],
    widthMm: 229, heightMm: 34, depthMm: 135, weightKg: 1.315,
    voltage: "48 VDC 2.5 A (WPS-48)",
    dwavVerified: true,
    // End-of-life SKU replaced by RC8-CQC-PA. RemoteCam8 extension kit for the Cisco Quad Camera over one CAT6 STP run (10-100 m): RC8-CE camera end (186 x 40 x 110 mm, 0.9 lb), RC8-HE head end (229 x 34 x 135 mm, 1.2 lb), WPS-48 power supply (75 x 25 x 151 mm, 0.84 lb), hardware-specific cables, PowerSniffer tester. HDMI to 1080p60 with HDCP; supports Cisco SX80, Codec Plus, Codec Pro. 17 W plus camera. The sheet says an RC-RKM 2RU 12 in rack shelf comes with all RemoteCam8 kits; not applied as the kit's size.
    ports: [
      { ...port("CE HDMI In 1", "hdmi", "input", "hdmi"), notes: "Camera End RC8-CE: independent HDMI input from the Quad Camera, up to 1080p60." },
      { ...port("CE HDMI In 2", "hdmi", "input", "hdmi"), notes: "Camera End RC8-CE: second independent HDMI input from the Quad Camera." },
      { ...port("CE Audio In/Out", "analog-audio", "bidirectional", "trs-eighth"), notes: "Camera End RC8-CE: 3.5 mm TRS jacks, stereo line level unbalanced (in and out)." },
      { ...port("CE Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Camera End RC8-CE: single 10/100 port for the camera." },
      { ...port("CE SCTLink", "ethernet", "bidirectional", "rj45"), notes: "Camera End: shielded CAT6 SCTLink to the head end, 10 m min to 100 m max; carries power, control, dual video, dual audio. Not standard Ethernet." },
      { ...port("CE Power Out", "power", "output", "multipin"), notes: "Camera End RC8-CE: 4-pin DIN power output to the camera (no camera PSU needed)." },
      { ...port("HE HDMI Out 1A", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: first set of independent 1x2 DA HDMI outputs." },
      { ...port("HE HDMI Out 1B", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: first set, second output." },
      { ...port("HE HDMI Out 2A", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: second set of 1x2 DA HDMI outputs." },
      { ...port("HE HDMI Out 2B", "hdmi", "output", "hdmi"), notes: "Head End RC8-HE: second set, second output." },
      { ...port("HE ARC Analog Audio In", "analog-audio", "input", "trs-eighth"), notes: "Head End RC8-HE: 3.5 mm TRS stereo line level unbalanced; ARC/analog selectable, sent to the Quad Camera speaker." },
      { ...port("HE Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Head End RC8-HE: two port 10/100 layer 2 switch for control expansion." },
      { ...port("HE Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Head End RC8-HE: second switch port." },
      { ...port("HE SCTLink", "ethernet", "bidirectional", "rj45"), notes: "Head End: shielded CAT6 SCTLink to the camera end. Not standard Ethernet." },
      { ...port("HE Power In", "power", "input", "multipin"), notes: "Head End RC8-HE: 3-pin DIN, 48 VDC from the included WPS-48 supply (100-240 VAC 1.8 A max in, 48 VDC 2.5 A out)." },
    ],
  },
  {
    id: "70b82396-5922-486a-ad46-6b7947074618",
    deviceType: "power-distribution",
    label: "Middle Atlantic PDX-915R",
    shortName: "PDX-915R",
    manufacturer: "Middle Atlantic", modelNumber: "PDX-915R",
    referenceUrl: "https://www.legrandav.com/products/power/horizontal_rackmount_power/nexsys_rackmount_power_multi-stage_surge_protection/pdx-915r",
    searchTerms: ["pdx-915r", "middle atlantic", "dwav"],
    widthMm: 482.6, heightMm: 43.9, depthMm: 222.3, weightKg: 4.853,
    powerDrawW: 1440,
    voltage: "120 V AC, 15 A (12 A load)",
    dwavVerified: true,
    // Size from drawing 120-00042: 19.0 x 1.73 x 8.75 in.
    ports: [
      { ...port("AC Input (IEC C14)", "power", "input", "iec") },
      { ...port("Front AC Outlet", "power", "output", "edison") },
      { ...port("Rear AC Outlet 1", "power", "output", "edison") },
      { ...port("Rear AC Outlet 2", "power", "output", "edison") },
      { ...port("Rear AC Outlet 3", "power", "output", "edison") },
      { ...port("Rear AC Outlet 4", "power", "output", "edison") },
      { ...port("Rear AC Outlet 5", "power", "output", "edison") },
      { ...port("Rear AC Outlet 6", "power", "output", "edison") },
      { ...port("Rear AC Outlet 7", "power", "output", "edison") },
      { ...port("Rear AC Outlet 8", "power", "output", "edison") },
      { ...port("Remote Contact Input", "contact-closure", "input", "phoenix") },
      { ...port("Surge / Power Status Output", "contact-closure", "output", "phoenix") },
    ],
  },
  {
    id: "e28bb6ed-2b2b-4ef7-9737-b3619776af4b",
    deviceType: "ptz-camera",
    label: "BirdDog XL Ultra (white) 3-camera + KBD kit",
    shortName: "BDXLUCOMBO-W",
    manufacturer: "BirdDog", modelNumber: "BDXLUW",
    referenceUrl: "https://birddog.tv/xl-techspecs/",
    searchTerms: ["bdxlucombo-w", "bdxluw", "birddog xl ultra", "bdkbd", "xl ultra white", "dwav"],
    widthMm: 218.6, heightMm: 291.6, depthMm: 263.3, weightKg: 3.992,
    powerDrawW: 60,
    voltage: "DC 12 V 5 A or PoE++",
    dwavVerified: true,
    // Kit BDXLUCOMBO-W = 3 x BDXLUW (BirdDog XL Ultra PTZ camera, white) + 1 x BDKBD (BirdDog KBD PTZ keyboard controller). Spec is the main unit, ONE XL Ultra camera (qty 3 in the kit); weight is one camera, about 4 kg.
    // XL Ultra: dual camera, 4/3 in 5K sensor 20x optical (9.8-186 mm, f2.8-4.5, 71-4 deg H, 40-2 deg V, 79-4.5 deg diag) plus fixed 85 deg H panoramic 4K camera. Pan +/-170, tilt -30 to +90 (asymmetric; 90 entered as the upper limit). 256 presets. 218.6 W x 291.6 H x 263.3 D mm. Power input DC 12 V 5 A or PoE++, <60 W max. Operating 0-40 C.
    // BDKBD (separate keyboard, not counted in the numbers above): 377 W x 177 D x 118 H mm incl. joystick (14.84 x 6.96 x 4.64 in); weight not published on the spec page; PoE 802.3af or 12 V DC, 5 W or less; RJ45 Ethernet (PoE), RS-232 DB9, RS-422/485 2-pin Phoenix-type, USB (updates only), 12 V DC; 5 in 1280x720 screen; NDI, VISCA, ONVIF; up to 255 cameras.
    ports: [
      { ...port("12G-SDI Out", "sdi", "output", "bnc"), notes: "12G-SDI, up to 2160p60; carries the selected camera (main or wide)." },
      { ...port("3G-SDI Out 1", "sdi", "output", "bnc"), notes: "3G-SDI, listed as 3G-SDI x2 video outputs." },
      { ...port("3G-SDI Out 2", "sdi", "output", "bnc"), notes: "3G-SDI, second output." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI 2.0, up to 2160p60." },
      { ...port("USB-C UVC", "usb", "bidirectional", "usb-c"), notes: "USB-C UVC video/audio, also a control interface." },
      { ...port("XLR Audio In 1", "analog-audio", "input", "xlr-3"), notes: "Balanced XLR; mic, line or 48 V phantom selectable." },
      { ...port("XLR Audio In 2", "analog-audio", "input", "xlr-3"), notes: "Balanced XLR; mic, line or 48 V phantom selectable." },
      { ...port("Ethernet (PoE++)", "ethernet", "bidirectional", "rj45"), addressable: true, poeDrawW: 60, linkSpeed: "1G", notes: "1GbE adaptive RJ45; PoE++ (802.3bt) powers the camera. NDI HB/HX3/HX2, SRT, RTSP, RTMP, VISCA-IP." },
      { ...port("SFP+ Cage", "ethernet", "bidirectional", "sfp"), addressable: true, notes: "SFP+ cage for Ethernet (specs list it also as a video output on the main specs page)." },
      { ...port("RS-232 In", "serial", "input", "rj45"), notes: "RS-232 VISCA input (RJ45 wiring per user guide), daisy-chainable." },
      { ...port("RS-232 Out", "serial", "output", "rj45"), notes: "RS-232 output for daisy chain." },
      { ...port("RS-422", "rs422", "bidirectional", "rj45"), notes: "RS-422 VISCA / Pelco." },
      { ...port("Genlock", "genlock", "input", "bnc"), notes: "Genlock supported." },
      { ...port("Timecode", "timecode", "input", "bnc"), notes: "Timecode supported." },
      { ...port("DC 12 V In", "power", "input", "barrel"), notes: "12 V DC 5 A supplied adapter (user guide: 1 x DC 12V power supply)." },
    ],
  },
  {
    id: "0d79f3a0-a99b-47c4-baa1-be5ad21effc4",
    deviceType: "computer",
    label: "Apple iPhone 12 Pro Max",
    shortName: "iPhone 12 Pro Max",
    manufacturer: "Apple", modelNumber: "A2342",
    referenceUrl: "https://support.apple.com/en-us/111874",
    searchTerms: ["iphone 12 pro max", "mgcf3ll/a", "a2342", "dwav"],
    widthMm: 78.1, heightMm: 160.8, depthMm: 7.4, weightKg: 0.227,
    voltage: "Li-ion, Lightning, MagSafe",
    dwavVerified: true,
    // iPhone 12 Pro Max 128GB Graphite, SIM free: 78.1 x 160.8 x 7.4 mm, 228 g (8.03 oz = 0.5 lb). Lightning connector, nano-SIM + eSIM, MagSafe charging to 15 W, Qi to 7.5 W, wired fast charge with 20 W or higher adapter (USB-C to Lightning cable in box, no adapter). Apple lists models A2341 and A2342; MGCF3LL/A is the US model (A2342 US per Apple model naming is not stated on the page, so model_number is a best match to be checked).
    ports: [
      { ...port("Lightning", "usb", "bidirectional", "multipin"), notes: "Lightning connector: charging and data; USB-C to Lightning cable in the box." },
      { ...port("MagSafe / Qi wireless charging", "power", "input", "wireless"), notes: "MagSafe up to 15 W, Qi up to 7.5 W (wireless chargers sold separately)." },
    ],
  },
  {
    id: "ea13b166-f1a6-49eb-b262-8095cc51d162",
    deviceType: "display",
    label: "Samsung BE75HX-H 75in Business TV",
    shortName: "BE75HX-H",
    manufacturer: "Samsung", modelNumber: "BE75HX-H",
    referenceUrl: "https://images.samsung.com/is/content/samsung/assets/de/business/displays/pdf/Datenblatt_Smart_Signage_LH75BEHHLGUXEN.pdf",
    searchTerms: ["be75hx", "be75hx-h", "lh75behhlgfxgo", "lh75behhlgkxxu", "behx", "samsung business tv 75", "dwav"],
    widthMm: 1668.1, heightMm: 957.8, depthMm: 77, weightKg: 21.591,
    dwavVerified: true,
    // BE75HX-H (BEHX-H series) 75 in 4K UHD edge-LED Business TV, 300 nit, 16/7, Tizen. Figures are from Samsung's German datasheet for the regional code LH75BEHHLGUXEN (same model name BE75HX-H); the US code LH75BEHHLGFXGO has no reachable sheet, so confirm against the US spec before use. Without stand 1668.1 x 957.8 x 77.0 mm (with stand 1668.1 x 1007.9 x 280.0 mm), 21.6 kg without stand (22.0 kg with). VESA 400 x 300, M8 depth 10-12 mm. 129 W typical, <0.5 W standby. Ports as printed: 3x HDMI, 1x USB-A, Ethernet RJ-45 (also external control), Wi-Fi 5, Bluetooth 5.3; the sheet also shows 2 coax tuner inputs (DVB, regional, not entered).
    ports: [
      { ...port("HDMI In 1", "hdmi", "input", "hdmi"), notes: "3x HDMI inputs on the sheet; version/ARC not stated." },
      { ...port("HDMI In 2", "hdmi", "input", "hdmi") },
      { ...port("HDMI In 3", "hdmi", "input", "hdmi") },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "1x USB-A." },
      { ...port("Ethernet (LAN / control)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ-45 Ethernet; also listed as the external control interface." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "Mains; voltage not on the sheet." },
    ],
  },
  {
    id: "548094ce-1cc5-4171-a49b-3951b9707ad3",
    deviceType: "hdmi-extender",
    label: "Sound Control RC8 Gen2 extension kit with RC-RKPA rack shelf",
    shortName: "RC8-CQC-PA",
    manufacturer: "Sound Control Technologies", modelNumber: "RC8-CQC-PA",
    referenceUrl: "https://docs.soundcontrol.net/wp-content/uploads/dlm_uploads/2025/11/Power-SCT_Data_Sheet_RC8_Gen2.pdf",
    searchTerms: ["rc8-cqc-pa", "rc8-he", "rc8-ce", "rc-rkpa", "cisco quad camera extension", "remotecam8", "dwav"],
    widthMm: 256, heightMm: 34, depthMm: 110, weightKg: 1.225,
    powerDrawW: 14,
    voltage: "AC 100-240 V, 14 W + camera",
    dwavVerified: true,
    // Kit RC8-CQC-PA: RC8-CE Gen2 camera end + RC8-HE Gen2 head end + WPS-48V2.5A supply (100-240 V AC in, 48 V DC 2.5 A out) + cable set (0.3 m HDMI and UTP camera cables, 0.4 m DC camera cable, 1.0 m HDMI, UTP and USB-A to RS-232 head-end cables) + two RC8-CE brackets + RC-RKPA 1RU rack shelf (L-bracket and power supply cradle).
    // No single main unit: the head end is the largest body, size is the RC8-HE (256 W x 34 H x 110 D mm; 468 g); the CE is 186 x 40 x 110 mm, 363 g; supply 75 x 25 x 151 mm, 380 g. Weight = published module and supply weights summed (468+363+380 g = 1.21 kg, 2.7 lb), shelf, cables and mount not included. A linked kit consumes 14 W plus the camera.
    // For Cisco Quad Camera with SX80, Codec EQ, Codec Plus, Codec Pro. Rack shelf is 1RU per the maker page; its own size and weight are not published (drawing 801-1333/802-1333 parts only).
    ports: [
      { ...port("HE HDMI Out 1", "hdmi", "output", "hdmi"), notes: "RC8-HE HDMI output 1 to codec (1x2 distribution amplifier, buffered, HDCP to 2.2, up to 4K30)." },
      { ...port("HE HDMI Out 2", "hdmi", "output", "hdmi"), notes: "RC8-HE HDMI output 2 (second codec, or a display)." },
      { ...port("HE ARC / Analog In", "analog-audio", "input", "trs-eighth"), notes: "3.5 mm TRS stereo line level, unbalanced; selectable ARC/analog, sends audio to the Quad Camera speaker via the HDMI channel." },
      { ...port("HE Audio In", "analog-audio", "input", "trs-eighth"), notes: "3.5 mm TRS stereo line level, unbalanced." },
      { ...port("HE Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm TRS stereo line level, unbalanced." },
      { ...port("HE Ethernet 1", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 port of a two-port layer 2 switch (codec or control)." },
      { ...port("HE Ethernet 2", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "10/100 port of a two-port layer 2 switch." },
      { ...port("HE RS-232", "serial", "bidirectional", "terminal-block"), notes: "3-pin terminal block RS-232 for codec integration; sends status/diagnostics to Cisco codecs automatically." },
      { ...port("HE SCTLink", "custom", "bidirectional", "rj45"), notes: "SCTLink RJ45 to the CE module: power, PTZ control, dual video and dual-channel audio over CAT6 or better shielded, 10-100 m. Not Ethernet." },
      { ...port("HE DC In", "power", "input", "other"), notes: "48 V DC from the WPS-48V2.5A supply (3-pin DIN output connector)." },
      { ...port("CE SCTLink", "custom", "bidirectional", "rj45"), notes: "SCTLink RJ45 from the HE module. Not Ethernet." },
      { ...port("CE HDMI (camera)", "hdmi", "bidirectional", "hdmi"), notes: "HDMI to the camera on the 0.3 m cable; carries camera video back to the HE and audio out to the camera speaker." },
      { ...port("CE Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "100M", notes: "Single 10/100 port to the camera for control." },
      { ...port("CE Camera Power Out", "power", "output", "other"), notes: "12 V DC out on a 4-pin DIN to the camera (no factory camera PSU needed)." },
    ],
  },
  {
    id: "053bfecb-4921-443f-a525-97d3a81ca10e",
    deviceType: "video-bar",
    label: "Logitech Rally Bar Mini + Tap IP kit",
    shortName: "Rally Bar Mini kit",
    manufacturer: "Logitech", modelNumber: "991-000385",
    referenceUrl: "https://hub.sync.logitech.com/rallybarmini/post/specifications---rally-bar-mini-K3ptSACa3kgpz8h",
    searchTerms: ["rally bar mini", "960-001336", "logitech video bar", "991-000385", "dwav"],
    widthMm: 719, heightMm: 91.4, depthMm: 101, weightKg: 4.037,
    voltage: "19 V DC, 4.74 A (PSU)",
    unitCost: 4349,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Kit 991-000385: Rally Bar Mini graphite (960-001336) + Logitech Tap IP touch controller (952-000085), appliance mode (no compute). Size, weight, power and ports below are the MAIN unit (Rally Bar Mini); the Tap IP is a separate PoE (802.3af Class 3, 13 W) device: 246.2 x 56.1 x 171.3 mm, 2.2 lb, one RJ45 10/100, 100x100 VESA.
    // Rally Bar Mini all-in-one video bar, 719 W x 91.4 H x 101 D mm, 4.03 kg (8.88 lb). 4x HD digital zoom, pan +/-25, tilt +/-15, 6 MEMS mics 7 m (23 ft), 99 dB SPL at 8 W. Power given only as heat output (57/64 BTU/hr); PSU 19 V 4.74 A.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 1.4; passthrough 1080p60, no 4K." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI 1.4, up to 1080p60 to a display." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI 1.4, up to 1080p60 to a second display." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-A 3", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.0 Type-C." },
      { ...port("Mic Pod Input", "analog-audio", "input", "multipin"), notes: "Proprietary input for Rally Mic Pods, Pod Hub or extension cable." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1000 RJ45. PoE not listed by Logitech." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC, 4.74 A external supply, 100-240 V AC." },
    ],
  },
  {
    id: "a8da6651-59ee-4e7f-98bb-98b8b7967710",
    deviceType: "video-bar",
    label: "Logitech Rally Bar Huddle + Tap IP kit",
    shortName: "Rally Bar Huddle kit",
    manufacturer: "Logitech", modelNumber: "991-000478",
    referenceUrl: "https://hub.sync.logitech.com/rallybarhuddle/post/rally-bar-huddle-technical-specifications-tswoyEOkgn1Aja7",
    searchTerms: ["rally bar huddle", "991-000478", "logitech video bar", "tap ip", "dwav"],
    widthMm: 549.6, heightMm: 78.9, depthMm: 76, weightKg: 1.814,
    voltage: "19 V DC, 2.1 A (PSU)",
    unitCost: 3149,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Huddle: 549.6 W x 78.9 H x 76 D mm, 1.8 kg (63.5 oz = 4.0 lb). Digital pan +/-48, tilt +/-32 at 4x. 6 MEMS mics to 7 m. Speaker 55 mm, 8 W, 4 ohm. PSU 114 x 47 x 32.3 mm.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 1.4 input; passthrough 1080p60, no 4K." },
      { ...port("HDMI Out", "hdmi", "output", "hdmi"), notes: "One display at 1080p; a second display needs a USB-to-display adapter." },
      { ...port("USB-A", "usb", "bidirectional", "usb-a"), notes: "USB 3.1 Type-A." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.1 Type-C; USB-A to USB-C 3.0 cable included." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1G RJ45. PoE not mentioned by Logitech." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC, 2.1 A external supply, 100-240 V AC; 1.5 m DC cable." },
    ],
  },
  {
    id: "781a1a72-c640-439b-a93e-9cc7eab84a0f",
    deviceType: "video-bar",
    label: "Logitech Rally Bar + Tap IP kit",
    shortName: "Rally Bar kit",
    manufacturer: "Logitech", modelNumber: "991-000419",
    referenceUrl: "https://hub.sync.logitech.com/Rally-Bar/post/rally-bar---specifications-y6v2UoNh2YbpNKh",
    searchTerms: ["rally bar", "960-001308", "logitech video bar", "991-000419", "dwav"],
    widthMm: 911.4, heightMm: 164, depthMm: 130.6, weightKg: 7.076,
    voltage: "19 V DC, 4.74 A (PSU)",
    unitCost: 5199,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Kit 991-000419: Rally Bar graphite (960-001308) + Logitech Tap IP touch controller (952-000085), appliance mode (no compute). Size, weight, power and ports below are the MAIN unit (Rally Bar); the Tap IP is a separate PoE (802.3af Class 3, 13 W) device: 246.2 x 56.1 x 171.3 mm, 2.2 lb, one RJ45 10/100, 100x100 VESA.
    // Rally Bar all-in-one video bar. Width printed as 2.99 ft (911.4 mm) on the spec page; height 164 mm includes the table stand (6.46 in), depth 5.14 in. 15.6 lb. 15x HD zoom (5x optical, 3x digital), pan +/-25, tilt +/-15, 6-beam MEMS mic array 7 m (23 ft), speaker 99 dB SPL at 8 W. Power consumption given only as heat output (57 BTU/hr idle, 64 BTU/hr meeting).
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 1.4; passthrough 1080p60, no 4K." },
      { ...port("HDMI Out 1", "hdmi", "output", "hdmi"), notes: "HDMI 1.4, up to 1080p60 to a display." },
      { ...port("HDMI Out 2", "hdmi", "output", "hdmi"), notes: "HDMI 1.4, up to 1080p60 to a second display." },
      { ...port("USB-A 1", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-A 2", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-A 3", "usb", "bidirectional", "usb-a"), notes: "USB 2.0 Type-A." },
      { ...port("USB-C", "usb", "bidirectional", "usb-c"), notes: "USB 3.0 Type-C." },
      { ...port("Mic Pod Input", "analog-audio", "input", "multipin"), notes: "Proprietary input for Rally Mic Pods, Pod Hub or extension cable." },
      { ...port("Ethernet", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1000 RJ45. PoE not listed by Logitech." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "19 V DC, 4.74 A external supply, 100-240 V AC." },
    ],
  },
  {
    id: "22adc198-0a74-486d-b8e6-b08a22c205ab",
    deviceType: "display",
    label: "MAXHUB XBoard V7 V755T (Teams Rooms)",
    shortName: "XBoard V7 V755T",
    manufacturer: "MAXHUB", modelNumber: "V755T",
    referenceUrl: "https://sgp-cstore-pub.maxhub.com/maxhub_global_public/upload/msd0kvia/MAXHUB_XBoard_V7%20MTR_V755T_Datasheet_V2.0%20TCP33T.pdf",
    searchTerms: ["v755t", "xboard v7", "maxhub 75", "maxhub teams rooms", "v7555t", "dwav"],
    widthMm: 1709.4, heightMm: 1040.3, depthMm: 90, weightKg: 47.99,
    powerDrawW: 390,
    voltage: "AC 100-240 V, 50/60 Hz",
    dwavVerified: true,
    // MAXHUB XBoard V7 series V755T, 75 in 4K touch display for Microsoft Teams Rooms with slot-in PC module (Core i5-1240P, Windows 11 IoT), triple camera (1 wide 50 MP DFOV 99 / HFOV 86 deg, 2 tele 50 MP combined HFOV 63 deg, 5x hybrid zoom), 16-mic array (best 8 m, max 15 m), speakers 2x10 W + 20 W (2.1). 1709.4 x 1040.3 x 90 mm (117 mm with wall mount), net 48 kg, VESA 800x400 with M8x25 mm. Sheet model field reads V7555T on page 2 and V755T on page 3 (typo). Includes wall mount kit, wireless module AP, HDMI cable 3 m, 2 passive styluses.
    ports: [
      { ...port("HDMI In 1 (display)", "hdmi", "input", "hdmi"), notes: "HDMI 2.0 external source; disabled by default, enable in MAXHUB Align app." },
      { ...port("HDMI In 2 (display)", "hdmi", "input", "hdmi"), notes: "HDMI 2.0 external source; disabled by default." },
      { ...port("USB-A 2.0 (display)", "usb", "bidirectional", "usb-a"), notes: "For wireless dongle WT13M/WT13S, keyboard, mouse." },
      { ...port("USB-B Touch", "usb", "bidirectional", "usb-b"), notes: "USB-B 2.0 to a personal laptop for XBoard camera, microphone and touch back; disabled by default." },
      { ...port("Audio In", "analog-audio", "input", "trs-eighth"), notes: "External audio source into the XBoard speakers (connector type not stated; 3.5 mm assumed from the Audio Out row)." },
      { ...port("Audio Out", "analog-audio", "output", "trs-eighth"), notes: "3.5 mm mini-jack to an external speaker system." },
      { ...port("RS-232", "serial", "bidirectional", "db9"), notes: "9-pin RS-232." },
      { ...port("Mic In (RJ45)", "analog-audio", "input", "rj45"), notes: "For up to 3 UC BM45 expansion speakerphones; not a network port." },
      { ...port("USB-A 3.0 #1 (PC module)", "usb", "bidirectional", "usb-a") },
      { ...port("USB-A 3.0 #2 (PC module)", "usb", "bidirectional", "usb-a") },
      { ...port("USB-A 3.0 #3 (PC module)", "usb", "bidirectional", "usb-a") },
      { ...port("HDMI In (PC module)", "hdmi", "input", "hdmi"), notes: "HDMI 2.0 for content share in Teams Rooms mode, up to 4K on the local room display." },
      { ...port("HDMI Out 1 (PC module)", "hdmi", "output", "hdmi"), notes: "No function currently; hardware reserved." },
      { ...port("HDMI Out 2 (PC module)", "hdmi", "output", "hdmi"), notes: "No function currently; hardware reserved." },
      { ...port("Ethernet (PC module)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "RJ45 Ethernet; speed not stated." },
      { ...port("Touch Console (RJ45)", "ethernet", "bidirectional", "rj45"), notes: "RJ45 for the optional TCP33T touch console." },
      { ...port("AC Power In", "power", "input", "iec"), notes: "100-240 V AC, 50/60 Hz; power cord included." },
    ],
  },
  {
    id: "fa4550ed-a756-4244-8c59-c23559dd0046",
    deviceType: "hdbaset-extender",
    label: "Aurora DXE-CAT-S1-4K HDBaseT TX/RX Kit",
    shortName: "DXE-CAT-S1-4K",
    manufacturer: "Aurora Multimedia", modelNumber: "DXE-CAT-S1-4K",
    referenceUrl: "https://screenmoove.com/cdn/shop/files/DXE-CAT-4K_Spec_Sheet.pdf",
    searchTerms: ["dxe-cat-s1-4k", "dxe-cat-tx1-4k", "dxe-cat-rx1-4k", "aurora hdbaset", "digital xtreme", "dwav"],
    widthMm: 77, heightMm: 27.9, depthMm: 120, weightKg: 0.771,
    powerDrawW: 12,
    voltage: "24 V DC 0.65 A (one PSU)",
    dwavVerified: true,
    // Kit DXE-CAT-S1-4K = DXE-CAT-TX1-4K + DXE-CAT-RX1-4K + PS0080-1 (24 V DC 15 W wall supply; only one needed, on either end, the other end is powered over the HDBaseT link) + DXE-CAT-E1 mount ears + manual. Two identical-size boxes, no main unit. Size is ONE box: 120 L x 77 W x 27.94 H mm (sheet gives L x W x H; depth taken as the 120 mm length). Weight = sum of the published unit weights, 395 g (14 oz) each = 0.79 kg (1.7 lb). Power: 5 W max TX + 7 W max RX = 12 W. Wall or rack mount (rack option DXE-CAT-RK3, 3RU, 16 units; 3U/shelf, not a rack-ear device by itself). 230 ft, 4K UHD 30 Hz 36-bit. All connectors on one side. S1 has no LAN ports; HDBaseT carries power only (powering either end powers both).
    // Sheet 221201 is shared by the DXE-CAT-4K family; the S1 column is the one used.
    ports: [
      { ...port("TX HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI Type A, up to 4K UHD 30 Hz 4:4:4, 36-bit colour." },
      { ...port("TX HDBaseT Out", "hdbaset", "output", "rj45"), notes: "HDBaseT RJ45 to RX, up to 230 ft. Also carries RS-232/IR bi-directionally and power to the RX." },
      { ...port("TX RS-232", "serial", "bidirectional", "trs-eighth"), notes: "3.5 mm TRS RS-232, up to 115 kbps, bi-directional over HDBaseT." },
      { ...port("TX IR", "ir", "bidirectional", "trs-eighth"), notes: "3.5 mm TRS, auto-sensing emitter or receiver; 30-60 kHz." },
      { ...port("TX DC Power In", "power", "input", "barrel"), notes: "24 V DC 0.65 A, 1.35 mm ID / 3.5 mm OD. One PSU on either end powers both." },
      { ...port("RX HDBaseT In", "hdbaset", "input", "rj45"), notes: "HDBaseT RJ45 from TX. Carries RS-232/IR and power." },
      { ...port("RX HDMI Out", "hdmi", "output", "hdmi"), notes: "HDMI Type A to display, up to 4K UHD 30 Hz." },
      { ...port("RX RS-232", "serial", "bidirectional", "trs-eighth"), notes: "3.5 mm TRS RS-232, up to 115 kbps." },
      { ...port("RX IR", "ir", "bidirectional", "trs-eighth"), notes: "3.5 mm TRS, auto-sensing emitter or receiver; 30-60 kHz." },
      { ...port("RX DC Power In", "power", "input", "barrel"), notes: "24 V DC 0.65 A, 1.35 mm ID / 3.5 mm OD; use instead of the TX supply." },
    ],
  },
  {
    id: "52d79b61-b5ab-4b91-8c79-c96c4d8bae19",
    deviceType: "hdbaset-extender",
    label: "Extron DTP3 T 212 D (White)",
    shortName: "DTP3 T 212 D",
    manufacturer: "Extron", modelNumber: "60-1714-53",
    referenceUrl: "https://media.extron.com/public/download/files/specs/DTP3_T_212_D_6650-D9.pdf",
    searchTerms: ["dtp3 t 212 d", "60-1714-53", "60-1714-52", "extron dtp3 transmitter", "usb-c hdmi decorator transmitter", "dwav"],
    widthMm: 89, heightMm: 68, depthMm: 51, weightKg: 0.272,
    powerDrawW: 7.2,
    voltage: "12 VDC 1.5 A ext. supply",
    dwavVerified: true,
    // DTP3 T 212 D, white decorator-style wallplate transmitter (60-1714-52 is black), two inputs (USB-C DP Alt Mode, HDMI) plus 3.5 mm analog audio, DTP3/HDBaseT over one shielded CAT 6A up to 330 ft (100 m), 4K/60 4:4:4, HDCP 2.3. Device body 89 W x 68 H x 51 D mm (height 104 mm with mounting tabs); faceplate 66 x 33 x 6 mm; mounts in a two-gang decorator opening. 0.55 lb (0.25 kg). External supply 100-240 VAC in, 12 VDC 1.5 A 18 W out, included; or remote powered by a DTP3 receiver (18 W remote power budget). Power: device 6.4 W, device plus supply 7.2 W.
    ports: [
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "HDMI 2.0b, up to 4K/60 4:4:4, HDCP 2.3; embedded digital audio." },
      { ...port("USB-C In (DP Alt Mode)", "usb", "input", "usb-c"), notes: "USB-C video, DisplayPort Alt Mode 2 or 4 lanes, up to 4K/60 4:4:4; embedded digital audio." },
      { ...port("Audio In (analog)", "analog-audio", "input", "trs-eighth"), notes: "3.5 mm stereo, unbalanced, -10 dBV nominal; can be embedded onto the DTP3 signal." },
      { ...port("DTP3 Out", "hdbaset", "output", "rj45"), notes: "DTP3 or HDBaseT (configurable) to receiver, shielded CAT 6A up to 330 ft; carries video, audio, control and remote power (18 W budget)." },
      { ...port("RS-232 Control", "serial", "bidirectional", "phoenix"), notes: "1 RS-232 (+/-5 V), 3.5 mm 3-pole captive screw connector, transmitter control." },
      { ...port("RS-232 Pass-through", "serial", "bidirectional", "phoenix"), notes: "1 RS-232, 3.5 mm 3-pole captive screw, pass-through to remote endpoint over the DTP3 link." },
      { ...port("USB Control", "usb", "bidirectional", "usb-c"), notes: "Front panel USB-C, USB 2.0 low speed, configuration and SIS control." },
      { ...port("DC Power In", "power", "input", "barrel"), notes: "12 VDC 1.5 A (18 W) external supply, 100-240 VAC input; or remote power from a DTP3 receiver." },
    ],
  },
  {
    id: "e031ddb3-97d9-4134-8782-65805237a556",
    deviceType: "audio-dsp",
    label: "Q-SYS Server Core X50r",
    shortName: "Server Core X50r",
    manufacturer: "QSC", modelNumber: "Server Core X50r",
    referenceUrl: "https://www.qsys.com/resource-files/productresources/dn/dsp_cores/server_core_x50r/core_x50r-specsheet.pdf",
    searchTerms: ["server core x50r", "core x50r", "q-sys server core", "q-sys processor", "dsp", "qsc", "redundant", "dwav"],
    widthMm: 482, heightMm: 86.8, depthMm: 815, weightKg: 18.144,
    voltage: "AC 100-240 V, 2x 1100 W PSU",
    unitCost: 44550,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Q-SYS network-only server processor on a Dell PowerEdge R570, 2U: up to 4096x4096 network audio at 10 Gb (512x512 at 1 Gb), software Dante 8x8 (512x512 licensed),
    // 256x256 WAN/media, 96 VoIP, 256 AEC, 960 GB media drive. Four 10 Gb SFP+ cages (2x 10 Gb fiber LAN A/B and 2x 1 Gb copper RJ45 AUX A/B modules fitted), iDRAC v10,
    // dual redundant hot-swap 1100 W PSUs, ~12 A at 100-120 VAC. 482 W x 86.8 H x 815 D mm (32.09 in deep) including rack ears and handles, 40.0 lb. Needs a deep server rack.
    // Verified 2026-12-28 against the Server Core X50r spec sheet and quick start guide TD-001733-01.
    ports: [
      { ...port("LAN A", "ethernet", "bidirectional", "sfp"), addressable: true, linkSpeed: "10G", notes: "SFP+ cage 1 of 4, 10 Gb fiber (multimode) module fitted. Q-SYS LAN A. Field-replaceable module." },
      { ...port("LAN B", "ethernet", "bidirectional", "sfp"), addressable: true, linkSpeed: "10G", notes: "SFP+ cage 2 of 4, 10 Gb fiber (multimode) module fitted. Q-SYS LAN B." },
      { ...port("AUX A", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "SFP+ cage 3 of 4 with a 1 Gb copper RJ45 module fitted. Q-SYS AUX A. The cage itself is 10 Gb capable." },
      { ...port("AUX B", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "SFP+ cage 4 of 4 with a 1 Gb copper RJ45 module fitted. Q-SYS AUX B. The cage itself is 10 Gb capable." },
      { ...port("iDRAC", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Dedicated iDRAC v10 out-of-band management Ethernet (rear). Default IP 192.168.0.120. Link speed not published." },
      { ...port("iDRAC Direct", "usb", "bidirectional", "usb-c"), notes: "Front panel USB-C port for iDRAC Direct." },
      { ...port("AC Mains 1", "power", "input", "other"), notes: "PSU 1 of 2, 1100 W universal hot-swap module, 100-240 VAC 50/60 Hz, ~12 A at 100-120 V. Inlet type not stated; two cords included." },
      { ...port("AC Mains 2", "power", "input", "other"), notes: "PSU 2 of 2 (redundant), 1100 W universal hot-swap module." },
    ],
  },
  {
    id: "5d54d987-c532-4b91-8260-ed2916c8bdf2",
    deviceType: "wired-mic",
    label: "Sennheiser TeamConnect Ceiling Medium, 2 ft Ceiling Tile (TCCM CT-W 2FT)",
    shortName: "TCC M 2FT",
    manufacturer: "Sennheiser", modelNumber: "TCCM CT-W 2FT",
    referenceUrl: "https://assets.sennheiser.com/download/assets/TeamConnect_Ceiling_Medium_Specification_v.1.5_EN.pdf/89588fc2e7d811f0bfb2beb43c66122a",
    searchTerms: ["teamconnect ceiling medium", "tcc m", "tccm ct-w 2ft", "700518", "ceiling mic", "beamforming", "sennheiser", "dante", "dwav"],
    widthMm: 606.5, heightMm: 45.8, depthMm: 606.5, weightKg: 4.581,
    powerDrawW: 8,
    voltage: "PoE 802.3af Class 3, ~8 W",
    unitCost: 2815.09,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // TeamConnect Ceiling Medium beamforming ceiling microphone (15 capsules) with the white 2 ft US ceiling-tile plate, art. no. 700518. Coverage up to 50 m2 (538 sq ft).
    // Tile 606.5 x 606.5 x 45.8 mm (23.88 in square), 66.8 mm overall with the hanging hardware behind it; the microphone alone is 407 mm dia. 4.6 kg (10.1 lb) with the US plate.
    // PoE IN/CTRL carries power, control and Dante I; PoE OUT daisy-chains up to three microphones or carries Dante II in split mode; analog out on a 3-pin terminal. UL 2043.
    // Verified 2026-12-28 against product specification v1.5 (EN) and the quick guide of 11/2025.
    ports: [
      { ...port("PoE IN / CTRL (Dante I)", "dante", "bidirectional", "rj45"), addressable: true, poeDrawW: 8, notes: "PoE in (802.3af Class 3, approx. 8 W; 802.3at Class 4 when it feeds a second mic), control by Sennheiser Control Cockpit, and Dante I." },
      { ...port("PoE OUT (Dante II)", "dante", "bidirectional", "rj45"), addressable: true, notes: "Daisy-chain to the next TCC M (up to three in a chain) or Dante II in split mode." },
      { ...port("Analog Out", "analog-audio", "output", "phoenix"), notes: "3-pin terminal, fits Phoenix Contact MCVW 1.5-3-ST-3.81." },
    ],
  },
  {
    id: "47505f86-5dcd-42a1-bb8c-7becd31bccc2",
    deviceType: "power-distribution",
    label: "Chief PAC525FBP2 In-Wall Box with 2 Filtered Outlets (black; PAC525FWP2 white)",
    shortName: "PAC525FBP2",
    manufacturer: "Chief", modelNumber: "PAC525FBP2",
    referenceUrl: "https://www.legrandav.com/products/accessories/display-tv-accessories/proximity-in-wall-storage-box/pac525fbp2",
    searchTerms: ["pac525fbp2", "pac525fwp2", "in-wall box", "pac box", "surgex", "surge", "chief", "wall box power", "dwav"],
    widthMm: 362, heightMm: 228.6, depthMm: 98.4, weightKg: 4.99,
    powerDrawW: 0.5,
    voltage: "125 VAC 60 Hz, 15 A",
    unitCost: 411.65,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Chief Proximity small in-wall storage box; the box body is 362 W x 228.6 H x 98.4 D mm, black flange 391.1 x 260.6 mm. 10 lb inside.
    // Factory power kit: 1 duplex NEMA 5-15R isolated-ground receptacle(s), SurgeX surge / EMI filter, 15 A 1875 W out, uses less than 0.5 W itself. Power_Max_W is that own use, not the load.
    ports: [
      { ...port("AC In (hard-wired)", "power", "input", "other"), notes: "Four 14 AWG stranded leads, 1 ft: line, neutral, box ground, isolated ground. 125 VAC 60 Hz, 15 A branch circuit. Wired by the electrician." },
      { ...port("AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered. 15 A / 1875 W total for the box." },
      { ...port("AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
    ],
  },
  {
    id: "c0deed9f-7898-4f31-8228-0c932549b0bb",
    deviceType: "power-distribution",
    label: "Chief PAC526FBP2 In-Wall Box with 2 Filtered Outlets (black; PAC526FWP2 white)",
    shortName: "PAC526FBP2",
    manufacturer: "Chief", modelNumber: "PAC526FBP2",
    referenceUrl: "https://www.legrandav.com/products/accessories/display-tv-accessories/proximity-large-in-wall-storage-box/pac526fbp2",
    searchTerms: ["pac526fbp2", "pac526fwp2", "in-wall box", "pac box", "surgex", "surge", "chief", "wall box power", "dwav"],
    widthMm: 362, heightMm: 362, depthMm: 98.4, weightKg: 5.897,
    powerDrawW: 0.5,
    voltage: "125 VAC 60 Hz, 15 A",
    unitCost: 468.32,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Chief Proximity large in-wall storage box; the box body is 362 W x 362 H x 98.4 D mm, black flange 391.1 x 394 mm. 10 lb inside.
    // Factory power kit: 1 duplex NEMA 5-15R isolated-ground receptacle(s), SurgeX surge / EMI filter, 15 A 1875 W out, uses less than 0.5 W itself. Power_Max_W is that own use, not the load.
    ports: [
      { ...port("AC In (hard-wired)", "power", "input", "other"), notes: "Four 14 AWG stranded leads, 1 ft: line, neutral, box ground, isolated ground. 125 VAC 60 Hz, 15 A branch circuit. Wired by the electrician." },
      { ...port("AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered. 15 A / 1875 W total for the box." },
      { ...port("AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
    ],
  },
  {
    id: "691459c1-8dbd-48f6-a31b-68457079c07c",
    deviceType: "power-distribution",
    label: "Chief PAC526FBP4 In-Wall Box with 4 Filtered Outlets (black; PAC526FWP4 white)",
    shortName: "PAC526FBP4",
    manufacturer: "Chief", modelNumber: "PAC526FBP4",
    referenceUrl: "https://www.legrandav.com/products/accessories/display-tv-accessories/proximity-large-in-wall-storage-box/pac526fbp4",
    searchTerms: ["pac526fbp4", "pac526fwp4", "in-wall box", "pac box", "surgex", "surge", "chief", "wall box power", "dwav"],
    widthMm: 362, heightMm: 362, depthMm: 98.4, weightKg: 6.895,
    powerDrawW: 0.5,
    voltage: "125 VAC 60 Hz, 15 A",
    unitCost: 744.98,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Chief Proximity large in-wall storage box; the box body is 362 W x 362 H x 98.4 D mm, black flange 391.1 x 394 mm. 10 lb inside.
    // Factory power kit: 2 duplex NEMA 5-15R isolated-ground receptacle(s), SurgeX surge / EMI filter, 15 A 1875 W out, uses less than 0.5 W itself. Power_Max_W is that own use, not the load.
    ports: [
      { ...port("AC In (hard-wired)", "power", "input", "other"), notes: "Four 14 AWG stranded leads, 1 ft: line, neutral, box ground, isolated ground. 125 VAC 60 Hz, 15 A branch circuit. Wired by the electrician." },
      { ...port("AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered. 15 A / 1875 W total for the box." },
      { ...port("AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 4", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
    ],
  },
  {
    id: "15ee90c0-3f4b-4fcc-a460-d3a793afea33",
    deviceType: "power-distribution",
    label: "Chief PAC526FBP6 In-Wall Box with 6 Filtered Outlets (black; PAC526FWP6 white)",
    shortName: "PAC526FBP6",
    manufacturer: "Chief", modelNumber: "PAC526FBP6",
    referenceUrl: "https://www.legrandav.com/products/accessories/display-tv-accessories/proximity-large-in-wall-storage-box/pac526fbp6",
    searchTerms: ["pac526fbp6", "pac526fwp6", "in-wall box", "pac box", "surgex", "surge", "chief", "wall box power", "dwav"],
    widthMm: 362, heightMm: 362, depthMm: 98.4, weightKg: 7.257,
    powerDrawW: 0.5,
    voltage: "125 VAC 60 Hz, 15 A",
    unitCost: 1023.32,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Chief Proximity large in-wall storage box; the box body is 362 W x 362 H x 98.4 D mm, black flange 391.1 x 394 mm. 10 lb inside.
    // Factory power kit: 3 duplex NEMA 5-15R isolated-ground receptacle(s), SurgeX surge / EMI filter, 15 A 1875 W out, uses less than 0.5 W itself. Power_Max_W is that own use, not the load.
    ports: [
      { ...port("AC In (hard-wired)", "power", "input", "other"), notes: "Four 14 AWG stranded leads, 1 ft: line, neutral, box ground, isolated ground. 125 VAC 60 Hz, 15 A branch circuit. Wired by the electrician." },
      { ...port("AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered. 15 A / 1875 W total for the box." },
      { ...port("AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 4", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 5", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 6", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
    ],
  },
  {
    id: "8223c4a7-8888-436f-b47a-4db953737066",
    deviceType: "power-distribution",
    label: "Chief PAC527LFBP4 In-Wall Box with 4 Filtered Outlets (black; PAC527LFWP4 white)",
    shortName: "PAC527LFBP4",
    manufacturer: "Chief", modelNumber: "PAC527LFBP4",
    referenceUrl: "https://www.legrandav.com/products/accessories/display-tv-accessories/proximity-pac527l-in-wall-storage-box/pac527lfbp4",
    searchTerms: ["pac527lfbp4", "pac527lfwp4", "in-wall box", "pac box", "surgex", "surge", "chief", "wall box power", "dwav"],
    widthMm: 362, heightMm: 558.8, depthMm: 98.4, weightKg: 10.478,
    powerDrawW: 0.5,
    voltage: "125 VAC 60 Hz, 15 A",
    unitCost: 1270,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Chief Proximity extra-large in-wall storage box; the box body is 362 W x 558.8 H x 98.4 D mm, black flange 391.1 x 590.9 mm. 40 lb inside.
    // Factory power kit: 2 duplex NEMA 5-15R isolated-ground receptacle(s), SurgeX surge / EMI filter, 15 A 1875 W out, uses less than 0.5 W itself. Power_Max_W is that own use, not the load.
    ports: [
      { ...port("AC In (hard-wired)", "power", "input", "other"), notes: "Four 14 AWG stranded leads, 1 ft: line, neutral, box ground, isolated ground. 125 VAC 60 Hz, 15 A branch circuit. Wired by the electrician." },
      { ...port("AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered. 15 A / 1875 W total for the box." },
      { ...port("AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 4", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
    ],
  },
  {
    id: "20a2fa08-dcbf-4d6c-9cf8-1d602c70e5d6",
    deviceType: "power-distribution",
    label: "Chief PAC527LFBP6 In-Wall Box with 6 Filtered Outlets (black; PAC527LFWP6 white)",
    shortName: "PAC527LFBP6",
    manufacturer: "Chief", modelNumber: "PAC527LFBP6",
    referenceUrl: "https://www.legrandav.com/products/accessories/display-tv-accessories/proximity-pac527l-in-wall-storage-box/pac527lfbp6",
    searchTerms: ["pac527lfbp6", "pac527lfwp6", "in-wall box", "pac box", "surgex", "surge", "chief", "wall box power", "dwav"],
    widthMm: 362, heightMm: 558.8, depthMm: 98.4, weightKg: 11.385,
    powerDrawW: 0.5,
    voltage: "125 VAC 60 Hz, 15 A",
    unitCost: 1370,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Chief Proximity extra-large in-wall storage box; the box body is 362 W x 558.8 H x 98.4 D mm, black flange 391.1 x 590.9 mm. 40 lb inside.
    // Factory power kit: 3 duplex NEMA 5-15R isolated-ground receptacle(s), SurgeX surge / EMI filter, 15 A 1875 W out, uses less than 0.5 W itself. Power_Max_W is that own use, not the load.
    ports: [
      { ...port("AC In (hard-wired)", "power", "input", "other"), notes: "Four 14 AWG stranded leads, 1 ft: line, neutral, box ground, isolated ground. 125 VAC 60 Hz, 15 A branch circuit. Wired by the electrician." },
      { ...port("AC Outlet 1", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered. 15 A / 1875 W total for the box." },
      { ...port("AC Outlet 2", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 3", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 4", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 5", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
      { ...port("AC Outlet 6", "power", "output", "edison"), notes: "NEMA 5-15R isolated-ground receptacle, surge protected and EMI/RFI filtered." },
    ],
  },
  {
    id: "df3a1944-e68c-40df-af6b-111ba51353fa",
    deviceType: "switcher",
    label: "Blackmagic Design ATEM 2 M/E Production Studio 4K",
    shortName: "ATEM 2 M/E PS4K",
    manufacturer: "Blackmagic Design", modelNumber: "SWATEMPSW2ME4K",
    referenceUrl: "https://bpm-media.imgbolt.de/media/pdf/e9/fd/b1/EN_BMD_ATEM_2_ME_Production_Studio_4K_Datasheet.pdf",
    searchTerms: ["swatempsw2me4k", "atem 2 m/e", "atem production studio 4k", "production switcher", "blackmagic switcher", "dwav"],
    widthMm: 482.6, heightMm: 89.9, depthMm: 235, weightKg: 4.082,
    powerDrawW: 150,
    voltage: "2x AC 100-240 V",
    unitCost: 5995,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 2 M/E production switcher, 20 inputs, 2 RU. 19 x 3.54 x 9.25 in, 9.0 lb, 150 W, two built-in AC supplies. Tally needs the separate Blackmagic GPI and Tally Interface over Ethernet.
    // Discontinued model. Read 2026-12-28 from Blackmagic's own Technical Specifications sheet (dated 2016), dealer-hosted; size and weight are on its page 4 drawing.
    ports: [
      { ...port("SDI In 1", "sdi", "input", "bnc"), notes: "SD / HD / 6G Ultra HD, 10-bit, 2-ch embedded audio; the switcher has 20 inputs in total, so the HDMI input shares one of them" },
      { ...port("SDI In 2", "sdi", "input", "bnc") },
      { ...port("SDI In 3", "sdi", "input", "bnc") },
      { ...port("SDI In 4", "sdi", "input", "bnc") },
      { ...port("SDI In 5", "sdi", "input", "bnc") },
      { ...port("SDI In 6", "sdi", "input", "bnc") },
      { ...port("SDI In 7", "sdi", "input", "bnc") },
      { ...port("SDI In 8", "sdi", "input", "bnc") },
      { ...port("SDI In 9", "sdi", "input", "bnc") },
      { ...port("SDI In 10", "sdi", "input", "bnc") },
      { ...port("SDI In 11", "sdi", "input", "bnc") },
      { ...port("SDI In 12", "sdi", "input", "bnc") },
      { ...port("SDI In 13", "sdi", "input", "bnc") },
      { ...port("SDI In 14", "sdi", "input", "bnc") },
      { ...port("SDI In 15", "sdi", "input", "bnc") },
      { ...port("SDI In 16", "sdi", "input", "bnc") },
      { ...port("SDI In 17", "sdi", "input", "bnc") },
      { ...port("SDI In 18", "sdi", "input", "bnc") },
      { ...port("SDI In 19", "sdi", "input", "bnc") },
      { ...port("SDI In 20", "sdi", "input", "bnc") },
      { ...port("HDMI In", "hdmi", "input", "hdmi"), notes: "Type A, up to Ultra HD. Total video inputs are 20 including this one, so it is an alternate to an SDI input" },
      { ...port("SDI Program Out 1", "sdi", "output", "bnc"), notes: "SD / HD / Ultra HD switchable" },
      { ...port("SDI Program Out 2", "sdi", "output", "bnc") },
      { ...port("SDI Program Out 3", "sdi", "output", "bnc") },
      { ...port("SDI Program Out (HD down-converted)", "sdi", "output", "bnc"), notes: "Ultra HD to HD down-converted program" },
      { ...port("SDI Preview Out", "sdi", "output", "bnc") },
      { ...port("SDI Aux Out 1", "sdi", "output", "bnc") },
      { ...port("SDI Aux Out 2", "sdi", "output", "bnc") },
      { ...port("SDI Aux Out 3", "sdi", "output", "bnc") },
      { ...port("SDI Aux Out 4", "sdi", "output", "bnc") },
      { ...port("SDI Aux Out 5", "sdi", "output", "bnc") },
      { ...port("SDI Aux Out 6", "sdi", "output", "bnc") },
      { ...port("SDI Multi View Out 1", "sdi", "output", "bnc") },
      { ...port("SDI Multi View Out 2", "sdi", "output", "bnc") },
      { ...port("HDMI Program Out", "hdmi", "output", "hdmi"), notes: "Type A" },
      { ...port("HDMI Multi View Out 1", "hdmi", "output", "hdmi"), notes: "Runs at the same time as the SDI multi view" },
      { ...port("HDMI Multi View Out 2", "hdmi", "output", "hdmi"), notes: "Runs at the same time as the SDI multi view" },
      { ...port("Reference In", "genlock", "input", "bnc"), notes: "Tri-sync or black burst" },
      { ...port("Analog Audio In L (XLR)", "analog-audio", "input", "xlr-3") },
      { ...port("Analog Audio In R (XLR)", "analog-audio", "input", "xlr-3") },
      { ...port("Analog Audio In L (RCA)", "analog-audio", "input", "rca") },
      { ...port("Analog Audio In R (RCA)", "analog-audio", "input", "rca") },
      { ...port("Talkback In", "analog-audio", "input", "xlr-3") },
      { ...port("Program Audio Out L", "analog-audio", "output", "xlr-3") },
      { ...port("Program Audio Out R", "analog-audio", "output", "xlr-3") },
      { ...port("Monitor Audio Out L", "analog-audio", "output", "xlr-3") },
      { ...port("Monitor Audio Out R", "analog-audio", "output", "xlr-3") },
      { ...port("Talkback Out", "analog-audio", "output", "xlr-3") },
      { ...port("Timecode In", "timecode", "input", "xlr-3") },
      { ...port("Timecode Out", "timecode", "output", "xlr-3") },
      { ...port("USB 2.0", "usb", "bidirectional", "other"), notes: "Setup, firmware and IP address (ATEM Switcher Utility). Connector shape not stated on the sheet" },
      { ...port("Ethernet (switcher control)", "ethernet", "bidirectional", "rj45"), addressable: true, linkSpeed: "1G", notes: "10/100/1000BASE-T, direct to a control panel or over the network" },
      { ...port("AC In 1", "power", "input", "iec"), notes: "Built-in 100-240 V AC supply, one of two" },
      { ...port("AC In 2", "power", "input", "iec"), notes: "Built-in 100-240 V AC supply, one of two" },
    ],
  },
  {
    id: "94b19705-72c2-46c3-ba60-a39e32f9f86b",
    deviceType: "router",
    label: "Blackmagic Design Smart Videohub 40x40 (6G-SDI)",
    shortName: "Smart Videohub 40x40",
    manufacturer: "Blackmagic Design", modelNumber: "VHUBSMART6G4040",
    referenceUrl: "https://shop.ccisolutions.com/StoreFront/jsp/pdf/sppd-BMD-VHUBSM6G40-videohub.pdf",
    searchTerms: ["vhubsmart6g4040", "smart videohub", "videohub 40x40", "sdi router", "6g-sdi router", "dwav"],
    widthMm: 481.8, heightMm: 87.9, depthMm: 159.8, weightKg: 4.491,
    powerDrawW: 58,
    voltage: "2x AC, 58 W",
    unitCost: 2995,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 40 x 40 6G-SDI router, 2 RU, built-in LCD, 40 buttons and spin knob. 18.97 x 3.46 x 6.29 in, 9.92 lb, 58 W, two internal AC supplies.
    // Read 2026-12-28 from two copies of Blackmagic's Technical Specifications (CCI Solutions and Syntex); both carry the same dimensioned drawing.
    ports: [
      { ...port("SDI In 1", "sdi", "input", "bnc"), notes: "SD / HD / 3G / 6G-SDI, DVB-ASI, auto detect" },
      { ...port("SDI In 2", "sdi", "input", "bnc") },
      { ...port("SDI In 3", "sdi", "input", "bnc") },
      { ...port("SDI In 4", "sdi", "input", "bnc") },
      { ...port("SDI In 5", "sdi", "input", "bnc") },
      { ...port("SDI In 6", "sdi", "input", "bnc") },
      { ...port("SDI In 7", "sdi", "input", "bnc") },
      { ...port("SDI In 8", "sdi", "input", "bnc") },
      { ...port("SDI In 9", "sdi", "input", "bnc") },
      { ...port("SDI In 10", "sdi", "input", "bnc") },
      { ...port("SDI In 11", "sdi", "input", "bnc") },
      { ...port("SDI In 12", "sdi", "input", "bnc") },
      { ...port("SDI In 13", "sdi", "input", "bnc") },
      { ...port("SDI In 14", "sdi", "input", "bnc") },
      { ...port("SDI In 15", "sdi", "input", "bnc") },
      { ...port("SDI In 16", "sdi", "input", "bnc") },
      { ...port("SDI In 17", "sdi", "input", "bnc") },
      { ...port("SDI In 18", "sdi", "input", "bnc") },
      { ...port("SDI In 19", "sdi", "input", "bnc") },
      { ...port("SDI In 20", "sdi", "input", "bnc") },
      { ...port("SDI In 21", "sdi", "input", "bnc") },
      { ...port("SDI In 22", "sdi", "input", "bnc") },
      { ...port("SDI In 23", "sdi", "input", "bnc") },
      { ...port("SDI In 24", "sdi", "input", "bnc") },
      { ...port("SDI In 25", "sdi", "input", "bnc") },
      { ...port("SDI In 26", "sdi", "input", "bnc") },
      { ...port("SDI In 27", "sdi", "input", "bnc") },
      { ...port("SDI In 28", "sdi", "input", "bnc") },
      { ...port("SDI In 29", "sdi", "input", "bnc") },
      { ...port("SDI In 30", "sdi", "input", "bnc") },
      { ...port("SDI In 31", "sdi", "input", "bnc") },
      { ...port("SDI In 32", "sdi", "input", "bnc") },
      { ...port("SDI In 33", "sdi", "input", "bnc") },
      { ...port("SDI In 34", "sdi", "input", "bnc") },
      { ...port("SDI In 35", "sdi", "input", "bnc") },
      { ...port("SDI In 36", "sdi", "input", "bnc") },
      { ...port("SDI In 37", "sdi", "input", "bnc") },
      { ...port("SDI In 38", "sdi", "input", "bnc") },
      { ...port("SDI In 39", "sdi", "input", "bnc") },
      { ...port("SDI In 40", "sdi", "input", "bnc") },
      { ...port("SDI Out 1", "sdi", "output", "bnc"), notes: "Reclocked SD / HD / 3G / 6G-SDI" },
      { ...port("SDI Out 2", "sdi", "output", "bnc") },
      { ...port("SDI Out 3", "sdi", "output", "bnc") },
      { ...port("SDI Out 4", "sdi", "output", "bnc") },
      { ...port("SDI Out 5", "sdi", "output", "bnc") },
      { ...port("SDI Out 6", "sdi", "output", "bnc") },
      { ...port("SDI Out 7", "sdi", "output", "bnc") },
      { ...port("SDI Out 8", "sdi", "output", "bnc") },
      { ...port("SDI Out 9", "sdi", "output", "bnc") },
      { ...port("SDI Out 10", "sdi", "output", "bnc") },
      { ...port("SDI Out 11", "sdi", "output", "bnc") },
      { ...port("SDI Out 12", "sdi", "output", "bnc") },
      { ...port("SDI Out 13", "sdi", "output", "bnc") },
      { ...port("SDI Out 14", "sdi", "output", "bnc") },
      { ...port("SDI Out 15", "sdi", "output", "bnc") },
      { ...port("SDI Out 16", "sdi", "output", "bnc") },
      { ...port("SDI Out 17", "sdi", "output", "bnc") },
      { ...port("SDI Out 18", "sdi", "output", "bnc") },
      { ...port("SDI Out 19", "sdi", "output", "bnc") },
      { ...port("SDI Out 20", "sdi", "output", "bnc") },
      { ...port("SDI Out 21", "sdi", "output", "bnc") },
      { ...port("SDI Out 22", "sdi", "output", "bnc") },
      { ...port("SDI Out 23", "sdi", "output", "bnc") },
      { ...port("SDI Out 24", "sdi", "output", "bnc") },
      { ...port("SDI Out 25", "sdi", "output", "bnc") },
      { ...port("SDI Out 26", "sdi", "output", "bnc") },
      { ...port("SDI Out 27", "sdi", "output", "bnc") },
      { ...port("SDI Out 28", "sdi", "output", "bnc") },
      { ...port("SDI Out 29", "sdi", "output", "bnc") },
      { ...port("SDI Out 30", "sdi", "output", "bnc") },
      { ...port("SDI Out 31", "sdi", "output", "bnc") },
      { ...port("SDI Out 32", "sdi", "output", "bnc") },
      { ...port("SDI Out 33", "sdi", "output", "bnc") },
      { ...port("SDI Out 34", "sdi", "output", "bnc") },
      { ...port("SDI Out 35", "sdi", "output", "bnc") },
      { ...port("SDI Out 36", "sdi", "output", "bnc") },
      { ...port("SDI Out 37", "sdi", "output", "bnc") },
      { ...port("SDI Out 38", "sdi", "output", "bnc") },
      { ...port("SDI Out 39", "sdi", "output", "bnc") },
      { ...port("SDI Out 40", "sdi", "output", "bnc") },
      { ...port("Reference In", "genlock", "input", "bnc"), notes: "Tri-sync or black burst" },
      { ...port("Reference Loop Out", "genlock", "output", "bnc"), notes: "Terminating loop of the reference input" },
      { ...port("RS-422 Router Control", "serial", "input", "db9"), notes: "RS-422, one input for controlling crosspoint switching" },
      { ...port("USB", "usb", "bidirectional", "other"), notes: "Firmware updates and IP address only. Connector shape not stated on the sheet" },
      { ...port("Ethernet (router control)", "ethernet", "bidirectional", "rj45"), addressable: true, notes: "Speed not stated on the sheet" },
      { ...port("AC In 1", "power", "input", "iec"), notes: "Internal supply, one of two" },
      { ...port("AC In 2", "power", "input", "iec"), notes: "Internal supply, one of two" },
    ],
  },
  {
    id: "ef43c68f-8827-457e-a201-f23be9f51e49",
    deviceType: "control-expansion",
    label: "Global Cache FLC-RS Flex Link Relay & Sensor Cable",
    shortName: "FLC-RS",
    manufacturer: "Global Cache", modelNumber: "FLC-RS",
    referenceUrl: "https://www.globalcache.com/files/releases/flex/qs_flc-rs.pdf",
    searchTerms: ["flc-rs", "global cache", "itach flex", "flex link", "relay sensor cable", "dwav"],
    unitCost: 79.95,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // Relay and sensor module on a cable for the iTach Flex: 4 relay outputs (24 V, 500 mA max each) and 4 sensor inputs. The small enclosure can go on a DIN rail. No size or weight is published.
    // Read 2026-12-28 from Global Cache's quick start (2024) and Tech Guide 041015-02.
    ports: [
      { ...port("Relay 1", "contact-closure", "output", "terminal-block"), notes: "2 terminals, 24 V / 500 mA max; NO or NC, can be grouped as SPDT / DPDT by jumpers" },
      { ...port("Relay 2", "contact-closure", "output", "terminal-block"), notes: "2 terminals, 24 V / 500 mA max; NO or NC, can be grouped as SPDT / DPDT by jumpers" },
      { ...port("Relay 3", "contact-closure", "output", "terminal-block"), notes: "2 terminals, 24 V / 500 mA max; NO or NC, can be grouped as SPDT / DPDT by jumpers" },
      { ...port("Relay 4", "contact-closure", "output", "terminal-block"), notes: "2 terminals, 24 V / 500 mA max; NO or NC, can be grouped as SPDT / DPDT by jumpers" },
      { ...port("Sensor 1", "contact-closure", "input", "terminal-block"), notes: "2 terminals; jumper selects contact closure or voltage sense (3-24 V RMS, AC or DC)" },
      { ...port("Sensor 2", "contact-closure", "input", "terminal-block"), notes: "2 terminals; jumper selects contact closure or voltage sense (3-24 V RMS, AC or DC)" },
      { ...port("Sensor 3", "contact-closure", "input", "terminal-block"), notes: "2 terminals; jumper selects contact closure or voltage sense (3-24 V RMS, AC or DC)" },
      { ...port("Sensor 4", "contact-closure", "input", "terminal-block"), notes: "2 terminals; jumper selects contact closure or voltage sense (3-24 V RMS, AC or DC)" },
      { ...port("Flex Link (to iTach Flex)", "serial", "bidirectional", "other"), notes: "Captive cable plug to the Flex unit's Flex Link port. Resellers call it a 3.5 mm 4-conductor plug" },
    ],
  },
  {
    id: "75f1f07a-352f-46b0-bb41-2b60e01b9f6a",
    deviceType: "power-distribution",
    label: "SSRC SL-30-6/15-PCG Connector Strip",
    shortName: "SL-30-6/15",
    manufacturer: "SSRC", modelNumber: "SL-30-6/15-PCG",
    referenceUrl: "https://www.ssrconline.com/",
    searchTerms: ["ssrc", "connector strip", "lightbar", "sl series", "raceway", "dwav"],
    widthMm: 9144, heightMm: 85.7, depthMm: 63.5,
    voltage: "6 x 20 A circuits",
    unitCost: 1994.95,   // sale price (CRM Unit_Price / MSRP) - never dealer cost in this public file
    dwavVerified: true,
    // 30 ft SL Series strip, 6 circuits, 15 outlets, decoded from SSRC's part format SL-length-circuits/outlets-type. Wireway section 2.5 x 3.375 in. Over 20 ft it ships as spliced sections. Brackets at 60 in on centres, U-bolts to 2 in OD pipe.
    // SOURCE NOTE: SSRC's site could not be re-read on 2026-12-28. The section size is SSRC's figure as this project recorded it from sl.pdf on 2026-10-05 and already used for SL-12-2/6-520D.
    ports: [
      { ...port("Circuit 1 Feed", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box at the feed end (#10 AWG max)" },
      { ...port("Circuit 2 Feed", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box at the feed end (#10 AWG max)" },
      { ...port("Circuit 3 Feed", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box at the feed end (#10 AWG max)" },
      { ...port("Circuit 4 Feed", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box at the feed end (#10 AWG max)" },
      { ...port("Circuit 5 Feed", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box at the feed end (#10 AWG max)" },
      { ...port("Circuit 6 Feed", "power", "input", "terminal-block"), notes: "One 20 A homerun to the terminal box at the feed end (#10 AWG max)" },
      { ...port("Outlet 1", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 2", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 3", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 4", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 5", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 6", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 7", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 8", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 9", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 10", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 11", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 12", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 13", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 14", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
      { ...port("Outlet 15", "power", "output", "other"), notes: "Outlet type 'PCG' is not on SSRC's order sheet; confirm the connector and which circuit feeds it with SSRC" },
    ],
  },
];
