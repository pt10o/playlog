// BMS PUREI ROGU — TOP / 月一覧ページ用
// リンクの書き方は従来通り <li><a href="...">2026/12/22</a></li> のままでよい。
// 表示用の分解（月・日・曜日）と件数はここで自動生成する。
(function () {
  var WEEK = ["日", "月", "火", "水", "木", "金", "土"];

  // TOP: "2026/12" -> 大きい「12月」+ 小さい「2026/12」
  document.querySelectorAll(".grid.months a").forEach(function (a) {
    var m = a.textContent.trim().match(/^(\d{4})\/(\d{2})$/);
    if (!m) return;
    a.innerHTML =
      '<span class="num">' + Number(m[2]) + "月</span>" +
      '<span class="sub">' + m[1] + "/" + m[2] + "</span>";
  });

  // 月ページ: "2026/12/22" -> 大きい日 + 曜日 + 小さい日付
  var dayLinks = document.querySelectorAll(".grid.days a");
  dayLinks.forEach(function (a) {
    var m = a.textContent.trim().match(/^(\d{4})\/(\d{2})\/(\d{2})$/);
    if (!m) return;
    var date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var w = date.getDay();
    var cls = w === 0 ? "week sun" : w === 6 ? "week sat" : "week";
    a.innerHTML =
      '<span class="num">' + Number(m[3]) + "</span>" +
      '<span class="' + cls + '">' + WEEK[w] + "曜日</span>" +
      '<span class="sub">' + m[1] + "/" + m[2] + "/" + m[3] + "</span>";
  });

  var note = document.querySelector(".month-note");
  if (note && dayLinks.length) {
    note.textContent = dayLinks.length + "日分 の記録";
  }
})();
