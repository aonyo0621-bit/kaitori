"use strict";
// 見た目（着せ替え）を、画面を描く前に決める（index.html の <head> で CSS より先に読む。CSP でインラインの script は使えないので別ファイル）。
// 端末ごとの選択は localStorage の "skin"（JSON の文字列 "board" | "classic"。app.js の store と同じ形）。読めない・無い時は既定の「取引所」。
//   board   = 取引所（<html data-skin="board">。skin-board.css が効く。端末の明暗設定にかかわらず黒地）
//   classic = いつもの（data-skin を付けない＝ 2026-09-29 までの見た目そのまま）
// 数字の見やすさ（2026-11-29。skin.js の numInit が切り替える。この端末だけに保存・設定の控えには入れない）も、描く前に付ける（開いた直後に数字の大きさが跳ねない）:
//   "numSize" = "m"（標準。data-nz を付けない）| "l"（大きく。data-nz="l"）| "xl"（特大。data-nz="xl"）。読めない・無い時は標準
//   "numFont" = "new"（見やすい字体。data-nf を付けない）| "old"（前の字体。data-nf="old"）。読めない・無い時は見やすい字体
(function () {
  let v = null;
  try { v = JSON.parse(localStorage.getItem("skin")); } catch (e) { v = null; }
  if (v === "classic") document.documentElement.removeAttribute("data-skin");
  else document.documentElement.setAttribute("data-skin", "board");
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const nz = read("numSize"), nf = read("numFont");
  if (nz === "l" || nz === "xl") document.documentElement.setAttribute("data-nz", nz);
  else document.documentElement.removeAttribute("data-nz");
  if (nf === "old") document.documentElement.setAttribute("data-nf", "old");
  else document.documentElement.removeAttribute("data-nf");
})();
