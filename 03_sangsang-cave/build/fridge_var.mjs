// 12-22 ⑧ 냉장고 히든 입구 대안 — 안마다 파일 하나: fridge_mart.mjs(A) · fridge_silver.mjs(B). 이 파일은 묶기만 한다
import * as mart from './fridge_mart.mjs';import * as silver from './fridge_silver.mjs';
export const KINDS={mart,silver};
export const CLIPS={mart:mart.CLIP,silver:silver.CLIP};
export function buildFridge(kind){return KINDS[kind].build()}
