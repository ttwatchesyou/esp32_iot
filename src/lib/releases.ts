export interface Release {
  version: string;
  date: string;
  title: string;
  changes: string[];
}

/** Keep this short and user-facing; newest release must be first. */
export const RELEASES: Release[] = [
  {
    version: "1.1.0",
    date: "14 ธ.ค. 2026",
    title: "IoT workflow, ความเร็ว และการแสดงผล",
    changes: [
      "เพิ่ม Timer, Counter, Automation, Schedule และกราฟประวัติบน Dashboard",
      "เพิ่ม Preset สำหรับอุปกรณ์ IoT ยอดนิยม",
      "เพิ่ม cache การสร้างโค้ด, loading state และ skeleton loading",
      "แก้การแสดงผลฟอร์ม GPIO และปุ่มบนหน้าจอแคบ",
    ],
  },
  {
    version: "1.0.0",
    date: "5 พ.ย. 2026",
    title: "เริ่มต้น ESP32 IoT Studio",
    changes: ["สร้างโค้ด ESP32, อัปโหลดผ่าน Web Serial และ Dashboard ผ่าน MQTT"],
  },
];

export const APP_VERSION = RELEASES[0].version;
