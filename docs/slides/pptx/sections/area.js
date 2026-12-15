"use strict";
/** 본문 영역 치수. 구간 파일이 함께 쓴다. */
const { M, px } = require("../lib");

module.exports = {
  T: M.bodyT, // 본문 영역 위 (부제가 있을 때)
  T0: px(152), // 부제 없이 본문을 올려 쓸 때
  B: M.bodyB, // 본문 영역 아래
  H: M.bodyH,
  G: 0.25, // 열 사이
};
