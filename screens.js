// 기준선 화면·터치 영역 — figma-source.md SCR 표와 Figma reactions(읽기 2026-12-02) 그대로. 좌표는 Figma 프레임 px(폭 393).
const SCREENS = {
  "SCR-01": { node: "1:10", img: "screens/SCR-01.png", h: 855, spots: [{ id: "1:13", x: 289, y: 487, w: 75, h: 49, to: "SCR-02" }, { id: "1:15", x: 29, y: 605, w: 59, h: 59, to: "SCR-03" }] },
  "SCR-02": { node: "1:18", img: "screens/SCR-02.png", h: 852, spots: [{ id: "1:22", x: 289, y: 486, w: 75, h: 49, to: "SCR-01" }, { id: "1:20", x: 30, y: 604, w: 58, h: 58, to: "SCR-03" }] },
  "SCR-03": { node: "1:24", img: "screens/SCR-03.png", h: 855, spots: [{ id: "1:30", x: 0, y: 210, w: 393, h: 108, to: "SCR-08" }, { id: "1:27", x: 0, y: 318, w: 393, h: 111, to: "SCR-04" }] },
  "SCR-04": { node: "1:32", img: "screens/SCR-04.png", h: 852, spots: [{ id: "1:34", x: 26, y: 633, w: 342, h: 43, to: "SCR-05" }] },
  "SCR-05": { node: "1:36", img: "screens/SCR-05.png", h: 852, spots: [{ id: "1:38", x: 195, y: 167, w: 80, h: 46, to: "SCR-06" }] },
  "SCR-06": { node: "1:40", img: "screens/SCR-06.png", h: 852, spots: [{ id: "1:43", x: 254, y: 214, w: 133, h: 199, to: "SCR-07" }] },
  "SCR-07": { node: "1:47", img: "screens/SCR-07.png", h: 1332, spots: [{ id: "1:55", x: 9, y: 1239, w: 184, h: 51, to: "SCR-11" }] },
  "SCR-08": { node: "1:74", img: "screens/SCR-08.png", h: 852, spots: [{ id: "1:76", x: 26, y: 641, w: 341, h: 43, to: "SCR-09" }] },
  "SCR-09": { node: "1:78", img: "screens/SCR-09.png", h: 852, spots: [{ id: "1:80", x: 190, y: 168, w: 93, h: 44, to: "SCR-10" }, { id: "1:82", x: 0, y: 58, w: 55, h: 58, to: "SCR-03" }] },
  "SCR-10": { node: "1:84", img: "screens/SCR-10.png", h: 852, spots: [{ id: "1:89", x: 0, y: 57, w: 57, h: 67, to: "SCR-03" }] },
  "SCR-11": { node: "1:57", img: "screens/SCR-11.png", h: 852, spots: [] },
};
const CONFIG = {
  study_id: "STUDY-001", experiment_id: "BASELINE-001", variant_id: "BASELINE",
  prototype_version: "baseline-figma-lCnp97-2026-12-02",
  start: "SCR-01", success: "SCR-11", task_id: "TASK-001",
  // Apps Script 웹 앱 URL (ut-app/apps-script/README.md). 비어 있거나 전송 실패 시에만 파일 저장 화면을 보여 준다.
  collect_url: "https://script.google.com/macros/s/AKfycbyFSkx4m4Tmqjnrwl7RyoyEYVqd_75ibtDeTIUFxCfnC7tUG86XBdvD_e2XOEIjJ8_M/exec",
};
if (typeof module !== "undefined") module.exports = { SCREENS, CONFIG };
