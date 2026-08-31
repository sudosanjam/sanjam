export const securityLabData = {
  status: "OPERATIONAL",
  softwareEnvironment: [
    "Kali Linux",
    "Parrot OS",
    "Windows",
    "Ubuntu",
    "Termux",
    "Docker",
    "Virtual Machines"
  ],
  hardware: [
    "ESP32",
    "ESP8266",
    "Arduino Pro Micro",
    "Raspberry Pi Pico"
  ],
  wireless: [
    "Wi-Fi",
    "BLE",
    "RF",
    "802.11"
  ],
  researchDomains: [
    "Network Security",
    "Wireless Security",
    "IoT Security",
    "Embedded Security",
    "USB / HID Security",
    "Security Automation",
    "OSINT",
    "Security Tooling"
  ],
  hardwareTree: [
    {
      device: "ESP32",
      badge: "Microcontroller / SoC",
      interfaces: [
        { name: "BLE", desc: "Bluetooth Low Energy advertisement sniffing & GATT auditing" },
        { name: "Wi-Fi", desc: "2.4 GHz 802.11 b/g/n beacon & frame analysis" },
        { name: "RF", desc: "Sub-GHz RF signal evaluation & spectrum monitoring" }
      ]
    },
    {
      device: "ESP8266",
      badge: "Wi-Fi SoC",
      interfaces: [
        { name: "Wi-Fi / 802.11", desc: "Management frame auditing & 802.11w PMF research" }
      ]
    },
    {
      device: "Arduino Pro Micro",
      badge: "ATmega32U4",
      interfaces: [
        { name: "USB HID", desc: "Human Interface Device protocol analysis & physical endpoint security" }
      ]
    },
    {
      device: "Raspberry Pi Pico",
      badge: "RP2040 ARM Cortex-M0+",
      interfaces: [
        { name: "USB HID", desc: "High-speed USB device stack behavior & endpoint trust evaluation" }
      ]
    }
  ]
};
