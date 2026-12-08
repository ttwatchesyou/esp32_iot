import { newRow, type PinRow } from "@/components/PinForm";

export interface DevicePreset { id: string; name: string; note: string; rows: PinRow[]; }
const row = (gpio: number, name: string, type: PinRow["type"], unit = ""): PinRow => ({ ...newRow(), gpio, name, type, unit, pull: type === "sensor" ? "PULLDOWN" : "NONE" });

/** Pin templates for common modules. Multi-wire modules list every required signal. */
export const DEVICE_PRESETS: DevicePreset[] = [
  { id: "pir", name: "PIR (HC-SR501)", note: "OUT → GPIO 27", rows: [row(27, "ตรวจจับความเคลื่อนไหว", "sensor")] },
  { id: "ldr", name: "LDR / แสง", note: "AO → GPIO 34", rows: [row(34, "ความสว่าง", "analog", "lux")] },
  { id: "dht", name: "DHT11/DHT22", note: "DATA → GPIO 4 (ต้องใช้ DHT library)", rows: [row(4, "DHT data", "sensor")] },
  { id: "ultrasonic", name: "HC-SR04", note: "TRIG 5 · ECHO 18", rows: [row(5, "HC-SR04 TRIG", "switch"), row(18, "HC-SR04 ECHO", "sensor")] },
  { id: "servo", name: "Servo", note: "Signal → GPIO 26 (ต้องใช้ ESP32Servo)", rows: [row(26, "Servo", "motor", "°")] },
  { id: "rfid", name: "RC522 RFID", note: "SDA 21 · RST 22 · SPI 18/19/23", rows: [row(21, "RC522 SDA", "sensor"), row(22, "RC522 RST", "sensor"), row(18, "RC522 SCK", "sensor"), row(19, "RC522 MISO", "sensor"), row(23, "RC522 MOSI", "sensor")] },
  { id: "oled", name: "OLED I2C", note: "SDA 21 · SCL 22 (ต้องใช้ Adafruit SSD1306)", rows: [row(21, "OLED SDA", "sensor"), row(22, "OLED SCL", "sensor")] },
];
