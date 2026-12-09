(function (global) {
  "use strict";

  var svgUid = 0;
  function nextId(prefix) {
    svgUid += 1;
    return prefix + "_" + svgUid;
  }

  /**
   * コーナーが少し交差してはみ出す二重菱形フレームのSVGを生成
   */
  function createDiamondFrameSVG(options) {
    var opts = options || {};
    var strokeWidth = opts.strokeWidth || 1.05;
    var outer = 92;
    var inner = 84;
    var ext = 5.5;

    function makeLines(r, opacity) {
      var cx = 100;
      var cy = 100;
      var top = [cx, cy - r];
      var right = [cx + r, cy];
      var bottom = [cx, cy + r];
      var left = [cx - r, cy];

      var segments = [
        [top, right],
        [right, bottom],
        [bottom, left],
        [left, top],
      ];

      return segments
        .map(function (seg) {
          var x1 = seg[0][0];
          var y1 = seg[0][1];
          var x2 = seg[1][0];
          var y2 = seg[1][1];
          var dx = x2 - x1;
          var dy = y2 - y1;
          var len = Math.hypot(dx, dy) || 1;
          var ux = (dx / len) * ext;
          var uy = (dy / len) * ext;
          return (
            '<line x1="' +
            (x1 - ux).toFixed(2) +
            '" y1="' +
            (y1 - uy).toFixed(2) +
            '" x2="' +
            (x2 + ux).toFixed(2) +
            '" y2="' +
            (y2 + uy).toFixed(2) +
            '" stroke="rgba(255,255,255,' +
            opacity +
            ')" stroke-width="' +
            strokeWidth +
            '" />'
          );
        })
        .join("");
    }

    return (
      '<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      makeLines(outer, 0.78) +
      makeLines(inner, 0.56) +
      "</svg>"
    );
  }

  /**
   * ヒーロー中央：花冷えの草冠になっている一輪の花・松葉・優美なループ線の精密SVG
   */
  function createHeroFlowerSVG() {
    // 画像1枚目の拡大図（左側の大きなループと交差、上下2本の針葉枝、右側の丸みのある花と花芯・右上の蕾付き払い）を精密にトレース
    return (
      '<svg viewBox="0 0 360 155" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '  <g stroke="#4a433c" stroke-linecap="round" stroke-linejoin="round">' +
      // 草冠の主ループ：花の付け根下から左へ走り、大きく弧を描いて右下へ抜ける
      '    <path class="draw-path" d="M 156 97 C 118 98, 72 98, 42 92 C 12 85, 6 58, 28 45 C 50 32, 92 50, 128 84" stroke-width="2.9" />' +
      // 花の付け根の萼（少し太めの節）と、その下を通って右上へ伸びる蕾付きの長い払い
      '    <path d="M 142 97 C 154 97, 166 95, 174 91 C 168 99, 156 101, 144 98 Z" fill="#4a433c" stroke-width="1.2" />' +
      '    <path class="draw-path" d="M 164 102 C 204 118, 266 116, 338 56" stroke-width="2.7" />' +
      // 右先端の小さな涙滴型の蕾
      '    <path d="M 335 58 C 340 50, 348 48, 349 52 C 350 56, 342 61, 335 58 Z" fill="#4a433c" stroke-width="1" />' +
      // 上向きの針葉の小枝（ループの内側から斜め右上へ）
      '    <path class="draw-path" d="M 65 95 C 78 78, 92 61, 108 42" stroke-width="2.4" />' +
      // 上枝の左側の針葉
      '    <path d="M 73 85 L 62 79 M 78 79 L 66 72 M 84 72 L 71 64 M 90 65 L 77 56 M 95 58 L 83 49 M 101 51 L 91 41 M 105 46 L 99 36" stroke-width="1.8" />' +
      // 上枝の右側の針葉
      '    <path d="M 76 82 L 88 79 M 82 75 L 95 72 M 87 68 L 101 66 M 93 61 L 106 60 M 98 54 L 111 53 M 103 48 L 114 47" stroke-width="1.8" />' +
      // 下向きの針葉の小枝（交差下へ少し短めに垂れる）
      '    <path class="draw-path" d="M 78 97 C 87 109, 94 120, 98 134" stroke-width="2.3" />' +
      '    <path d="M 81 102 L 71 108 M 85 108 L 74 115 M 89 115 L 78 122 M 93 122 L 83 129 M 96 128 L 89 135" stroke-width="1.7" />' +
      '    <path d="M 84 103 L 96 105 M 88 110 L 102 112 M 92 117 L 106 119 M 95 124 L 108 126" stroke-width="1.7" />' +
      // 花本体（中心: x=198, y=58）
      '    <g transform="translate(198, 58)">' +
      // 花全体のふっくらとした外郭（ベースにほのかな乳白透かし）
      '      <path class="draw-path" d="M -52 14 C -62 -10, -48 -34, -30 -34 C -24 -48, -4 -56, 16 -50 C 32 -46, 36 -32, 34 -24 C 50 -20, 60 -2, 54 18 C 48 38, 28 48, 8 44 C -4 52, -26 48, -36 34 C -46 30, -50 22, -52 14 Z" fill="rgba(255,253,248,0.48)" stroke-width="2.7" />' +
      // 上の花びら（内側の巻き込み＋右上の3本筋）
      '      <path d="M -30 -34 C -18 -26, -6 -28, 2 -36 C 12 -46, 28 -44, 34 -24" stroke-width="2.0" />' +
      '      <path d="M 21 -44 C 24 -34, 20 -24, 12 -18" stroke-width="1.35" />' +
      '      <path d="M 27 -41 C 29 -31, 25 -22, 18 -16" stroke-width="1.25" />' +
      // 左上のふっくらした花びら＋黒い影の三日月
      '      <path d="M -30 -34 C -40 -22, -40 -6, -34 6" stroke-width="1.8" />' +
      '      <path d="M -46 18 C -50 -2, -38 -20, -24 -22" stroke-width="1.5" />' +
      '      <path d="M -25 -21 C -21 -28, -14 -28, -12 -24 C -18 -19, -22 -12, -24 -4 C -28 -10, -28 -17, -25 -21 Z" fill="#4a433c" stroke-width="0.8" />' +
      '      <circle cx="-32" cy="-2" r="1.4" fill="#4a433c" />' +
      '      <circle cx="-35" cy="4" r="1.1" fill="#4a433c" />' +
      // 左下の花びら重なりと平行の筋（3本）
      '      <path d="M -34 6 C -26 20, -10 28, 6 24" stroke-width="1.7" />' +
      '      <path d="M -37 32 C -26 30, -16 32, -8 40" stroke-width="1.55" />' +
      '      <path d="M -38 2 C -36 16, -28 28, -16 34 M -43 5 C -41 19, -34 30, -22 36 M -47 10 C -46 21, -39 30, -30 34" stroke-width="1.2" />' +
      // 右の花びら（巻き込み・筋・長い雄しべの線）
      '      <path d="M 14 -24 C 30 -16, 40 2, 34 20 C 30 32, 18 40, 8 44" stroke-width="1.85" />' +
      '      <path d="M 18 -14 C 28 -10, 34 0, 31 12" stroke-width="1.25" />' +
      '      <path d="M 36 -18 C 46 -12, 48 6, 40 20" stroke-width="1.3" />' +
      '      <path d="M 12 6 C 24 8, 34 14, 41 22" stroke-width="1.35" />' +
      '      <circle cx="42" cy="23" r="1.7" fill="#4a433c" />' +
      '      <path d="M 16 14 C 24 18, 31 25, 34 33" stroke-width="1.2" />' +
      '      <path d="M 8 24 C 18 26, 26 32, 29 38" stroke-width="1.2" />' +
      // 下の花びらの内側縁
      '      <path d="M -8 40 C 4 32, 18 32, 26 38" stroke-width="1.65" />' +
      // 中心のしべ（放射状に並ぶ涙滴型の粒と小点）
      '      <g fill="#4a433c" stroke="none">' +
      '        <ellipse cx="-2" cy="-14" rx="2.3" ry="4.4" transform="rotate(-12 -2 -14)" />' +
      '        <ellipse cx="8" cy="-12" rx="2.2" ry="4.2" transform="rotate(24 8 -12)" />' +
      '        <ellipse cx="14" cy="-3" rx="2.3" ry="4.0" transform="rotate(70 14 -3)" />' +
      '        <ellipse cx="12" cy="7" rx="2.3" ry="4.1" transform="rotate(118 12 7)" />' +
      '        <ellipse cx="3" cy="13" rx="2.3" ry="4.2" transform="rotate(168 3 13)" />' +
      '        <ellipse cx="-7" cy="12" rx="2.2" ry="4.0" transform="rotate(212 -7 12)" />' +
      '        <ellipse cx="-14" cy="4" rx="2.2" ry="4.2" transform="rotate(256 -14 4)" />' +
      '        <ellipse cx="-12" cy="-6" rx="2.3" ry="4.1" transform="rotate(306 -12 -6)" />' +
      '        <circle cx="-1" cy="-1" r="1.4" />' +
      '        <circle cx="5" cy="2" r="1.2" />' +
      '        <circle cx="-5" cy="4" r="1.2" />' +
      '        <circle cx="2" cy="-6" r="1.1" />' +
      '      </g>' +
      // 中心から上に伸びる繊細なしべ線
      '      <path d="M -6 -10 C -8 -16, -8 -21, -5 -24 M 2 -11 C 3 -18, 5 -22, 8 -24 M 8 -6 C 12 -10, 16 -12, 19 -11" stroke-width="1.2" />' +
      '      <circle cx="-5" cy="-25" r="1.3" fill="#4a433c" />' +
      '      <circle cx="8" cy="-25" r="1.3" fill="#4a433c" />' +
      '      <circle cx="20" cy="-11" r="1.3" fill="#4a433c" />' +
      "    </g>" +
      "  </g>" +
      "</svg>"
    );
  }

  /**
   * 手紙カード上の小さな紋章
   */
  function createLetterCrestSVG() {
    return (
      '<svg viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '  <path d="M 10 32 C 35 44, 52 16, 60 28 C 68 40, 88 18, 110 30" stroke="#5b5248" stroke-width="1.3" stroke-linecap="round" />' +
      '  <circle cx="60" cy="24" r="9" stroke="#5b5248" stroke-width="1.3" fill="rgba(255,255,255,0.45)" />' +
      '  <circle cx="60" cy="24" r="4.5" stroke="#5b5248" stroke-width="1.1" />' +
      '  <circle cx="60" cy="24" r="1.4" fill="#5b5248" />' +
      "</svg>"
    );
  }

  /**
   * MONDAY: ユーカリの枝と淡いグレー＆プリズム虹色の光彩葉（精密版）
   */
  function createMondaySVG() {
    var gPrismA = nextId("monPrismA");
    var gPrismB = nextId("monPrismB");
    var gPrismGlow = nextId("monGlow");
    var gLeafSoft = nextId("monSoft");

    // 有機的なユーカリの葉（少し波打つくびれのある丸葉）
    function eucLeaf(cx, cy, sx, sy, rot, fill, stroke, strokeOpacity) {
      return (
        '<g transform="translate(' +
        cx +
        "," +
        cy +
        ") rotate(" +
        rot +
        ") scale(" +
        sx +
        "," +
        sy +
        ')">' +
        '<path d="M 0 16 C -11 15, -16 5, -14 -4 C -12 -12, -5 -17, 0 -16 C 6 -17, 13 -12, 14 -3 C 16 6, 10 15, 0 16 Z" fill="' +
        fill +
        '" stroke="' +
        stroke +
        '" stroke-opacity="' +
        strokeOpacity +
        '" stroke-width="0.95" />' +
        '<path d="M 0 14 C 0.5 5, 0 -4, 0 -12" stroke="' +
        stroke +
        '" stroke-opacity="' +
        (strokeOpacity * 0.45).toFixed(2) +
        '" stroke-width="0.65" />' +
        "</g>"
      );
    }

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      "  <defs>" +
      '    <linearGradient id="' +
      gPrismA +
      '" x1="15%" y1="0%" x2="85%" y2="100%">' +
      '      <stop offset="0%" stop-color="#f8e9b8" stop-opacity="0.95" />' +
      '      <stop offset="45%" stop-color="#f7d6dc" stop-opacity="0.9" />' +
      '      <stop offset="100%" stop-color="#fff9eb" stop-opacity="0.94" />' +
      "    </linearGradient>" +
      '    <linearGradient id="' +
      gPrismB +
      '" x1="0%" y1="100%" x2="100%" y2="0%">' +
      '      <stop offset="0%" stop-color="#e3ead5" stop-opacity="0.88" />' +
      '      <stop offset="50%" stop-color="#fae2ca" stop-opacity="0.92" />' +
      '      <stop offset="100%" stop-color="#f6eef8" stop-opacity="0.95" />' +
      "    </linearGradient>" +
      '    <radialGradient id="' +
      gPrismGlow +
      '" cx="50%" cy="50%" r="50%">' +
      '      <stop offset="0%" stop-color="#fff8dc" stop-opacity="0.55" />' +
      '      <stop offset="65%" stop-color="#f5d9df" stop-opacity="0.22" />' +
      '      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />' +
      "    </radialGradient>" +
      '    <linearGradient id="' +
      gLeafSoft +
      '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '      <stop offset="0%" stop-color="#cbc5bc" stop-opacity="0.72" />' +
      '      <stop offset="100%" stop-color="#b4aea4" stop-opacity="0.62" />' +
      "    </linearGradient>" +
      "  </defs>" +
      // 上方の光彩のにじみ
      '  <circle cx="152" cy="84" r="56" fill="url(#' +
      gPrismGlow +
      ')" />' +
      // 枝の線画
      '  <g stroke="#7b7369" stroke-width="1.25" stroke-linecap="round">' +
      '    <path d="M 48 206 C 78 176, 108 144, 134 106 C 148 84, 160 60, 174 38" />' +
      '    <path d="M 62 212 C 88 184, 114 158, 146 136 C 166 122, 184 114, 198 112" />' +
      '    <path d="M 102 146 C 90 124, 80 100, 74 78" />' +
      '    <path d="M 122 122 C 124 94, 132 68, 142 42" />' +
      '    <path d="M 136 144 C 154 150, 172 158, 186 168" />' +
      "  </g>" +
      // 奥側の落ち着いたグレイッシュなユーカリの葉群
      eucLeaf(72, 92, 0.95, 0.85, -35, "url(#" + gLeafSoft + ")", "#7d756b", 0.78) +
      eucLeaf(84, 118, 1.05, 0.95, 16, "url(#" + gLeafSoft + ")", "#7d756b", 0.78) +
      eucLeaf(66, 134, 0.9, 0.85, -24, "url(#" + gLeafSoft + ")", "#7d756b", 0.75) +
      eucLeaf(92, 152, 1.0, 0.92, -12, "url(#" + gLeafSoft + ")", "#7d756b", 0.78) +
      eucLeaf(114, 136, 0.95, 0.88, 22, "url(#" + gLeafSoft + ")", "#7d756b", 0.75) +
      eucLeaf(138, 162, 1.02, 0.9, -18, "url(#" + gLeafSoft + ")", "#7d756b", 0.78) +
      eucLeaf(162, 160, 0.98, 0.92, 26, "url(#" + gLeafSoft + ")", "#7d756b", 0.78) +
      eucLeaf(178, 176, 0.92, 0.88, 14, "url(#" + gLeafSoft + ")", "#7d756b", 0.75) +
      eucLeaf(192, 154, 0.85, 0.82, -28, "url(#" + gLeafSoft + ")", "#7d756b", 0.72) +
      eucLeaf(114, 86, 0.88, 0.85, -20, "url(#" + gLeafSoft + ")", "#7d756b", 0.7) +
      // 淡いプリズム光彩をまとった手前・上部のユーカリの葉群
      eucLeaf(138, 40, 0.92, 1.08, -14, "url(#" + gPrismA + ")", "#f5ebcf", 0.9) +
      eucLeaf(158, 30, 0.85, 0.95, 18, "url(#" + gPrismB + ")", "#f7eedb", 0.88) +
      eucLeaf(176, 46, 0.95, 1.02, 32, "url(#" + gPrismA + ")", "#f5e9d0", 0.9) +
      eucLeaf(146, 62, 1.02, 0.95, -26, "url(#" + gPrismB + ")", "#f4e6d2", 0.88) +
      eucLeaf(168, 72, 1.05, 0.95, 12, "url(#" + gPrismA + ")", "#f8eed9", 0.92) +
      eucLeaf(134, 84, 0.92, 0.88, 22, "url(#" + gPrismB + ")", "#ede4d3", 0.85) +
      eucLeaf(166, 98, 1.15, 1.05, -18, "url(#" + gPrismA + ")", "#f7edd7", 0.95) +
      eucLeaf(190, 96, 1.08, 0.95, 24, "url(#" + gPrismB + ")", "#f7eedb", 0.92) +
      eucLeaf(184, 118, 0.96, 0.9, -12, "url(#" + gPrismA + ")", "#f2e5d2", 0.86) +
      eucLeaf(148, 122, 0.94, 0.88, 14, "url(#" + gPrismB + ")", "#e6ddd0", 0.8) +
      "</svg>"
    );
  }

  /**
   * TUESDAY: アザミ（ルリタマアザミ風）の精密セピア点描線画
   */
  function createTuesdaySVG() {
    function thistleHead(cx, cy, r, seedOffset) {
      var out = '<g transform="translate(' + cx + "," + cy + ')">';
      // ベースの淡い球
      out +=
        '<circle cx="0" cy="0" r="' +
        (r * 0.92).toFixed(1) +
        '" fill="rgba(255,253,248,0.42)" stroke="#7c7267" stroke-width="1.05" />';
      // 放射状の細長い小花・トゲ（32本）
      for (var i = 0; i < 32; i++) {
        var a = (Math.PI * 2 * i) / 32 + seedOffset * 0.1;
        var innerR = r * 0.56;
        var outerR = r * (i % 2 === 0 ? 1.16 : 1.02);
        var x1 = Math.cos(a) * innerR;
        var y1 = Math.sin(a) * innerR;
        var x2 = Math.cos(a) * outerR;
        var y2 = Math.sin(a) * outerR;
        out +=
          '<line x1="' +
          x1.toFixed(1) +
          '" y1="' +
          y1.toFixed(1) +
          '" x2="' +
          x2.toFixed(1) +
          '" y2="' +
          y2.toFixed(1) +
          '" stroke="' +
          (i % 2 === 0 ? "#ffffff" : "#877c70") +
          '" stroke-width="' +
          (i % 2 === 0 ? "1.25" : "0.85") +
          '" stroke-linecap="round" />';
        if (i % 2 === 0) {
          out +=
            '<circle cx="' +
            (x2 * 0.92).toFixed(1) +
            '" cy="' +
            (y2 * 0.92).toFixed(1) +
            '" r="1.25" fill="#ffffff" />';
        }
      }
      // 中心部の黄金比スパイラル点描（フィロタキシス）で植物図鑑の質感を再現
      var goldenAngle = 2.3999632;
      var dotCount = Math.round(r * 2.4);
      for (var j = 0; j < dotCount; j++) {
        var rr = Math.sqrt((j + 0.5) / dotCount) * (r * 0.78);
        var theta = j * goldenAngle + seedOffset;
        var dx = Math.cos(theta) * rr;
        var dy = Math.sin(theta) * rr;
        var isWhite = j % 3 !== 0;
        out +=
          '<circle cx="' +
          dx.toFixed(1) +
          '" cy="' +
          dy.toFixed(1) +
          '" r="' +
          (isWhite ? "1.5" : "1.1") +
          '" fill="' +
          (isWhite ? "rgba(255,253,247,0.9)" : "#7c7267") +
          '" />';
      }
      // 花底の小さな総苞葉
      out +=
        '<path d="M -8 ' +
        (r * 0.85).toFixed(1) +
        ' Q 0 ' +
        (r * 1.15).toFixed(1) +
        " 8 " +
        (r * 0.85).toFixed(1) +
        '" fill="#8a7f73" fill-opacity="0.45" stroke="#7c7267" stroke-width="0.9" />';
      out += "</g>";
      return out;
    }

    // ギザギザしたアザミの葉＋葉脈ハッチング
    function jaggedLeaf(d, veins) {
      var s =
        '<path d="' +
        d +
        '" fill="rgba(146,136,124,0.28)" stroke="#7c7267" stroke-width="1.05" stroke-linejoin="round" />';
      veins.forEach(function (v) {
        s +=
          '<path d="' +
          v +
          '" stroke="#7c7267" stroke-width="0.7" stroke-opacity="0.75" />';
      });
      return s;
    }

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '  <g stroke="#7c7267" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' +
      // 主茎と複数の花柄
      '    <path d="M 122 216 C 122 178, 120 132, 118 58" />' +
      '    <path d="M 120 154 C 138 134, 154 114, 166 94" />' +
      '    <path d="M 119 118 C 106 108, 96 100, 88 94" />' +
      '    <path d="M 121 174 C 136 164, 148 152, 158 142" />' +
      '    <path d="M 142 128 C 146 112, 148 98, 146 84" />' +
      "  </g>" +
      // ギザギザのあるアザミの葉群
      jaggedLeaf(
        "M 120 162 C 104 158, 90 150, 74 138 C 82 138, 86 135, 84 129 C 94 136, 102 138, 106 132 C 110 142, 115 148, 120 154 Z",
        ["M 118 156 L 88 140", "M 106 148 L 96 136"]
      ) +
      jaggedLeaf(
        "M 121 182 C 136 178, 150 172, 166 160 C 158 160, 154 156, 156 150 C 146 156, 138 158, 134 154 C 130 162, 126 168, 121 174 Z",
        ["M 122 176 L 154 162", "M 134 170 L 144 158"]
      ) +
      jaggedLeaf(
        "M 119 138 C 104 130, 92 118, 80 106 C 90 108, 96 106, 98 100 C 106 110, 112 118, 119 126 Z",
        ["M 118 130 L 94 112"]
      ) +
      jaggedLeaf(
        "M 122 198 C 108 196, 96 190, 88 182 C 98 184, 108 186, 122 190 Z",
        ["M 120 194 L 98 186"]
      ) +
      // 4つのアザミ花頭＋蕾
      thistleHead(116, 48, 22, 0.3) +
      thistleHead(170, 88, 19, 1.4) +
      thistleHead(158, 138, 17, 2.2) +
      thistleHead(84, 90, 12, 0.9) +
      thistleHead(146, 78, 10, 2.8) +
      "</svg>"
    );
  }

  /**
   * WEDNESDAY: 左上から右下へ枝垂れる小葉の蔓と白・アイボリーの花房
   */
  function createWednesdaySVG() {
    var gBlossom = nextId("wedBlossom");
    var gLeaf = nextId("wedLeaf");

    function smallTwigLeaf(x, y, rx, ry, rot) {
      return (
        '<ellipse cx="' +
        x +
        '" cy="' +
        y +
        '" rx="' +
        rx +
        '" ry="' +
        ry +
        '" transform="rotate(' +
        rot +
        " " +
        x +
        " " +
        y +
        ')" fill="url(#' +
        gLeaf +
        ')" stroke="#7c7266" stroke-width="0.85" />'
      );
    }

    function softBlossomCluster(cx, cy, r, op) {
      return (
        '<g transform="translate(' +
        cx +
        "," +
        cy +
        ')" opacity="' +
        op +
        '">' +
        '<circle cx="0" cy="-' +
        (r * 0.45).toFixed(1) +
        '" r="' +
        (r * 0.62).toFixed(1) +
        '" fill="url(#' +
        gBlossom +
        ')" />' +
        '<circle cx="-' +
        (r * 0.48).toFixed(1) +
        '" cy="' +
        (r * 0.2).toFixed(1) +
        '" r="' +
        (r * 0.58).toFixed(1) +
        '" fill="url(#' +
        gBlossom +
        ')" />' +
        '<circle cx="' +
        (r * 0.48).toFixed(1) +
        '" cy="' +
        (r * 0.22).toFixed(1) +
        '" r="' +
        (r * 0.6).toFixed(1) +
        '" fill="url(#' +
        gBlossom +
        ')" />' +
        '<circle cx="0" cy="' +
        (r * 0.52).toFixed(1) +
        '" r="' +
        (r * 0.55).toFixed(1) +
        '" fill="url(#' +
        gBlossom +
        ')" />' +
        "</g>"
      );
    }

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      "  <defs>" +
      '    <linearGradient id="' +
      gLeaf +
      '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '      <stop offset="0%" stop-color="#cbc4b6" stop-opacity="0.82" />' +
      '      <stop offset="100%" stop-color="#b4ac9c" stop-opacity="0.72" />' +
      "    </linearGradient>" +
      '    <radialGradient id="' +
      gBlossom +
      '" cx="40%" cy="35%" r="65%">' +
      '      <stop offset="0%" stop-color="#fffdf8" stop-opacity="0.95" />' +
      '      <stop offset="70%" stop-color="#f2ead9" stop-opacity="0.82" />' +
      '      <stop offset="100%" stop-color="#e3d8c3" stop-opacity="0.35" />' +
      "    </radialGradient>" +
      "  </defs>" +
      // 枝垂れる主蔓と細枝
      '  <g stroke="#7c7266" stroke-width="1.2" stroke-linecap="round">' +
      '    <path d="M 32 32 C 60 36, 86 52, 108 78 C 132 106, 158 134, 198 156" />' +
      '    <path d="M 52 38 C 68 58, 76 80, 74 106" />' +
      '    <path d="M 78 52 C 88 76, 94 104, 88 136" />' +
      '    <path d="M 102 72 C 118 76, 134 86, 148 102" />' +
      '    <path d="M 122 96 C 142 98, 162 110, 178 128" />' +
      '    <path d="M 148 124 C 154 144, 152 162, 144 178" />' +
      "  </g>" +
      // 左上・中央に密に重なる繊細なセピアの葉群
      smallTwigLeaf(46, 32, 6, 4, -20) +
      smallTwigLeaf(58, 42, 7, 4.5, 18) +
      smallTwigLeaf(42, 48, 5.5, 3.8, 35) +
      smallTwigLeaf(70, 44, 6.5, 4.2, -12) +
      smallTwigLeaf(64, 58, 7.5, 5, 24) +
      smallTwigLeaf(84, 50, 7, 4.5, -22) +
      smallTwigLeaf(96, 62, 6.8, 4.8, 14) +
      smallTwigLeaf(78, 72, 7.2, 5.2, -16) +
      smallTwigLeaf(68, 86, 6.5, 4.6, 28) +
      smallTwigLeaf(92, 84, 7.8, 5.5, -18) +
      smallTwigLeaf(106, 76, 7.2, 5, 22) +
      smallTwigLeaf(118, 66, 6.5, 4.4, -26) +
      smallTwigLeaf(84, 102, 7, 5, 12) +
      smallTwigLeaf(102, 98, 8, 5.6, -15) +
      smallTwigLeaf(74, 112, 6, 4.5, 25) +
      smallTwigLeaf(90, 118, 7.4, 5.2, -20) +
      smallTwigLeaf(114, 112, 7.6, 5.4, 18) +
      smallTwigLeaf(128, 92, 7, 4.8, -14) +
      smallTwigLeaf(138, 104, 6.8, 4.6, 24) +
      smallTwigLeaf(104, 130, 6.5, 4.5, 16) +
      smallTwigLeaf(88, 138, 6.2, 4.2, -22) +
      // 中央〜右下に垂れ下がる淡い白クリーム色の柔らかな花房（輪郭なし）
      softBlossomCluster(138, 122, 11, 0.78) +
      softBlossomCluster(156, 112, 12, 0.85) +
      softBlossomCluster(174, 124, 13, 0.88) +
      softBlossomCluster(154, 138, 14, 0.9) +
      softBlossomCluster(136, 146, 10, 0.76) +
      softBlossomCluster(188, 142, 13, 0.92) +
      softBlossomCluster(170, 156, 14, 0.94) +
      softBlossomCluster(150, 166, 12, 0.88) +
      softBlossomCluster(198, 162, 13, 0.96) +
      softBlossomCluster(182, 174, 12, 0.92) +
      softBlossomCluster(208, 174, 11, 0.95) +
      softBlossomCluster(164, 182, 10, 0.85) +
      "</svg>"
    );
  }

  /**
   * THURSDAY: 光を抱くたんぽぽの綿毛（パラシュート状の繊細な冠毛＋星彩）
   */
  function createThursdaySVG() {
    var gGlow = nextId("thuGlow");
    var cx = 114;
    var cy = 96;
    var parts = "";

    // 3層（長・中・短）の放射状たんぽぽ綿毛（1本1本に種＋細い柄＋扇形の繊毛）
    var layers = [
      { count: 28, r: 74, pappusLen: 14, op: 0.92 },
      { count: 22, r: 58, pappusLen: 11, op: 0.82 },
      { count: 14, r: 40, pappusLen: 9, op: 0.72 },
    ];

    layers.forEach(function (layer, lIdx) {
      for (var i = 0; i < layer.count; i++) {
        var angle = (Math.PI * 2 * i) / layer.count + lIdx * 0.23;
        var seedR = layer.r * 0.24;
        var sx1 = cx + Math.cos(angle) * 6;
        var sy1 = cy + Math.sin(angle) * 6;
        var sx2 = cx + Math.cos(angle) * seedR;
        var sy2 = cy + Math.sin(angle) * seedR;
        var tx = cx + Math.cos(angle) * layer.r;
        var ty = cy + Math.sin(angle) * layer.r;

        // 茎から先端までの極細の軸線
        parts +=
          '<line x1="' +
          sx1.toFixed(1) +
          '" y1="' +
          sy1.toFixed(1) +
          '" x2="' +
          tx.toFixed(1) +
          '" y2="' +
          ty.toFixed(1) +
          '" stroke="rgba(255,253,245,' +
          (layer.op * 0.65).toFixed(2) +
          ')" stroke-width="0.72" />';

        // 小さな細長い種（内側寄り）
        parts +=
          '<line x1="' +
          sx1.toFixed(1) +
          '" y1="' +
          sy1.toFixed(1) +
          '" x2="' +
          sx2.toFixed(1) +
          '" y2="' +
          sy2.toFixed(1) +
          '" stroke="#f6e7c4" stroke-width="1.35" stroke-linecap="round" />';

        // パラシュート状の繊毛（7本の放射羽根）
        for (var f = -3; f <= 3; f++) {
          var fa = angle + f * 0.22;
          var flen = layer.pappusLen * (1 - Math.abs(f) * 0.08);
          var fx = tx + Math.cos(fa) * flen;
          var fy = ty + Math.sin(fa) * flen;
          parts +=
            '<line x1="' +
            tx.toFixed(1) +
            '" y1="' +
            ty.toFixed(1) +
            '" x2="' +
            fx.toFixed(1) +
            '" y2="' +
            fy.toFixed(1) +
            '" stroke="rgba(255,254,249,' +
            layer.op.toFixed(2) +
            ')" stroke-width="0.68" stroke-linecap="round" />';
        }

        // 先端の小さな光点
        parts +=
          '<circle cx="' +
          tx.toFixed(1) +
          '" cy="' +
          ty.toFixed(1) +
          '" r="1.25" fill="#fffdf7" fill-opacity="' +
          layer.op.toFixed(2) +
          '" />';
      }
    });

    // ふわっと舞い上がった数本の綿毛（右上・左上）
    var floatingSeeds = [
      { x: 186, y: 42, a: -0.9 },
      { x: 196, y: 74, a: -0.35 },
      { x: 42, y: 46, a: -2.2 },
    ];
    floatingSeeds.forEach(function (fs) {
      var bx = fs.x - Math.cos(fs.a) * 14;
      var by = fs.y - Math.sin(fs.a) * 14;
      parts +=
        '<line x1="' +
        bx.toFixed(1) +
        '" y1="' +
        by.toFixed(1) +
        '" x2="' +
        fs.x +
        '" y2="' +
        fs.y +
        '" stroke="rgba(255,252,240,0.85)" stroke-width="0.9" />';
      for (var k = -2; k <= 2; k++) {
        var ka = fs.a + k * 0.28;
        parts +=
          '<line x1="' +
          fs.x +
          '" y1="' +
          fs.y +
          '" x2="' +
          (fs.x + Math.cos(ka) * 10).toFixed(1) +
          '" y2="' +
          (fs.y + Math.sin(ka) * 10).toFixed(1) +
          '" stroke="rgba(255,254,249,0.9)" stroke-width="0.7" />';
      }
    });

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      "  <defs>" +
      '    <radialGradient id="' +
      gGlow +
      '" cx="50%" cy="50%" r="50%">' +
      '      <stop offset="0%" stop-color="#fffdf4" stop-opacity="0.58" />' +
      '      <stop offset="55%" stop-color="#f9edd0" stop-opacity="0.22" />' +
      '      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />' +
      "    </radialGradient>" +
      "  </defs>" +
      '  <circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="82" fill="url(#' +
      gGlow +
      ')" />' +
      // 淡いクリーム色の茎
      '  <path d="M ' +
      cx +
      " " +
      cy +
      ' Q 146 150, 174 212" stroke="#f7ebd0" stroke-width="2.4" stroke-linecap="round" />' +
      parts +
      '  <circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="7" fill="#fffdf6" fill-opacity="0.95" />' +
      '  <circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="4" fill="#efe2c2" />' +
      "</svg>"
    );
  }

  /**
   * FRIDAY: 透き通る丸葉・腎臓形の葉が水彩エッジで重なる優雅な枝
   */
  function createFridaySVG() {
    var gWater = nextId("friWater");
    var gWaterWarm = nextId("friWarm");

    // 腎臓形・丸い扇形の葉（水彩エッジグラデーション付き）
    function roundWaterLeaf(cx, cy, scale, rot, fillId) {
      return (
        '<g transform="translate(' +
        cx +
        "," +
        cy +
        ") rotate(" +
        rot +
        ") scale(" +
        scale +
        ')">' +
        '<path d="M 0 18 C -4 14, -18 14, -22 2 C -26 -10, -14 -22, 0 -19 C 14 -22, 26 -10, 22 2 C 18 14, 4 14, 0 18 Z" fill="url(#' +
        fillId +
        ')" stroke="#b6a897" stroke-opacity="0.65" stroke-width="0.75" />' +
        "</g>"
      );
    }

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      "  <defs>" +
      '    <radialGradient id="' +
      gWater +
      '" cx="45%" cy="40%" r="58%">' +
      '      <stop offset="0%" stop-color="#fbf7ef" stop-opacity="0.9" />' +
      '      <stop offset="72%" stop-color="#ebe1d2" stop-opacity="0.82" />' +
      '      <stop offset="100%" stop-color="#c9bba8" stop-opacity="0.88" />' +
      "    </radialGradient>" +
      '    <radialGradient id="' +
      gWaterWarm +
      '" cx="50%" cy="45%" r="55%">' +
      '      <stop offset="0%" stop-color="#fffcf5" stop-opacity="0.92" />' +
      '      <stop offset="75%" stop-color="#e3d5c3" stop-opacity="0.82" />' +
      '      <stop offset="100%" stop-color="#b9a894" stop-opacity="0.88" />' +
      "    </radialGradient>" +
      "  </defs>" +
      // しなやかな茶色の茎と細枝
      '  <g stroke="#7b6d5e" stroke-width="1.35" stroke-linecap="round">' +
      '    <path d="M 52 208 C 98 182, 134 150, 136 106 C 138 82, 128 60, 114 44" />' +
      '    <path d="M 134 114 C 154 96, 174 78, 192 56" />' +
      '    <path d="M 132 134 C 118 134, 102 140, 88 152" />' +
      '    <path d="M 122 156 C 134 158, 146 164, 156 172" />' +
      '    <path d="M 135 88 C 148 68, 154 52, 156 38" />' +
      "  </g>" +
      // 小さな蕾・芽の房
      '  <g fill="#8c7d6d">' +
      '    <ellipse cx="144" cy="112" rx="3.2" ry="2.2" transform="rotate(-30 144 112)" />' +
      '    <ellipse cx="152" cy="108" rx="2.8" ry="2.0" transform="rotate(15 152 108)" />' +
      '    <ellipse cx="148" cy="122" rx="2.6" ry="1.9" transform="rotate(40 148 122)" />' +
      '    <ellipse cx="122" cy="144" rx="2.4" ry="1.8" />' +
      "  </g>" +
      // 重なり合う水彩調の丸葉群
      roundWaterLeaf(158, 42, 0.92, -12, gWater) +
      roundWaterLeaf(192, 54, 1.04, 24, gWaterWarm) +
      roundWaterLeaf(118, 56, 0.88, -28, gWaterWarm) +
      roundWaterLeaf(146, 72, 0.96, 12, gWater) +
      roundWaterLeaf(114, 90, 1.05, -22, gWaterWarm) +
      roundWaterLeaf(162, 118, 0.72, 34, gWater) +
      roundWaterLeaf(94, 150, 0.76, -38, gWaterWarm) +
      roundWaterLeaf(158, 174, 0.65, 22, gWater) +
      "</svg>"
    );
  }

  /**
   * SATURDAY: 2輪のチューリップの精密ペン線画（細かな葉脈・花脈ハッチング）
   */
  function createSaturdaySVG() {
    function tulipPetalLines(paths) {
      return paths
        .map(function (d) {
          return (
            '<path d="' +
            d +
            '" stroke="#70665c" stroke-width="0.65" stroke-opacity="0.72" />'
          );
        })
        .join("");
    }

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '  <g stroke="#6c6258" stroke-linecap="round" stroke-linejoin="round">' +
      // 2本の茎
      '    <path d="M 116 216 C 114 176, 114 140, 114 106" stroke-width="1.5" />' +
      '    <path d="M 122 216 C 132 170, 146 120, 156 72" stroke-width="1.5" />' +
      // 左外側の大きく広がるチューリップの葉
      '    <path d="M 115 212 C 92 178, 72 138, 66 96 C 78 120, 96 156, 115 198 Z" fill="rgba(255,253,248,0.26)" stroke-width="1.15" />' +
      tulipPetalLines([
        "M 112 204 C 94 174, 78 140, 71 106",
        "M 110 196 C 95 168, 84 140, 76 114",
        "M 106 184 C 95 162, 87 142, 82 122",
      ]) +
      // 左内側の抱きかかえる葉
      '    <path d="M 116 206 C 98 168, 92 134, 96 106 C 102 132, 108 168, 118 202 Z" fill="rgba(255,253,248,0.22)" stroke-width="1.1" />' +
      tulipPetalLines([
        "M 115 198 C 103 168, 98 140, 99 114",
        "M 113 188 C 106 164, 103 142, 103 122",
      ]) +
      // 右側の伸びる葉と折れ返る先端
      '    <path d="M 124 212 C 148 182, 168 146, 174 104 C 158 134, 140 168, 122 204 Z" fill="rgba(255,253,248,0.28)" stroke-width="1.15" />' +
      tulipPetalLines([
        "M 126 204 C 146 176, 162 146, 169 114",
        "M 129 194 C 145 170, 157 146, 163 122",
        "M 134 182 C 145 164, 154 148, 158 132",
      ]) +
      '    <path d="M 122 200 C 138 164, 148 132, 154 100 C 142 130, 130 162, 120 194 Z" fill="rgba(255,253,248,0.2)" stroke-width="1.05" />' +
      // 手前（左）のチューリップの花（中心: 112, 84）
      '    <g transform="translate(110, 84)">' +
      '      <path d="M -18 8 C -26 -14, -14 -34, -2 -36 C 6 -30, 12 -14, 10 10 C 4 20, -12 18, -18 8 Z" fill="rgba(255,253,248,0.48)" stroke-width="1.2" />' +
      '      <path d="M -2 -34 C 8 -40, 22 -32, 24 -12 C 26 6, 14 18, 2 18 C -6 14, -6 -16, -2 -34 Z" fill="rgba(255,253,248,0.52)" stroke-width="1.2" />' +
      '      <path d="M -10 -22 C -4 -34, 6 -36, 12 -24 C 14 -6, 10 14, 0 18 C -10 14, -14 -4, -10 -22 Z" fill="rgba(255,253,248,0.6)" stroke-width="1.2" />' +
      tulipPetalLines([
        "M -14 10 C -19 -6, -15 -22, -6 -30",
        "M -10 12 C -13 -4, -10 -18, -4 -26",
        "M 0 16 C -2 0, -1 -16, 2 -28",
        "M 4 16 C 6 0, 7 -14, 5 -26",
        "M 10 14 C 16 2, 19 -14, 14 -26",
        "M 14 10 C 20 0, 21 -12, 18 -22",
      ]) +
      "    </g>" +
      // 奥（右）の高いチューリップの花（中心: 158, 50）
      '    <g transform="translate(158, 50) rotate(14)">' +
      '      <path d="M -15 6 C -21 -14, -12 -32, -1 -34 C 7 -26, 10 -10, 8 10 C 2 18, -10 16, -15 6 Z" fill="rgba(255,253,248,0.46)" stroke-width="1.15" />' +
      '      <path d="M -1 -32 C 8 -36, 20 -28, 20 -10 C 20 8, 10 18, 0 18 C -6 12, -5 -14, -1 -32 Z" fill="rgba(255,253,248,0.52)" stroke-width="1.15" />' +
      '      <path d="M -7 -22 C -2 -32, 6 -32, 11 -22 C 12 -6, 8 12, 0 18 C -8 12, -10 -6, -7 -22 Z" fill="rgba(255,253,248,0.62)" stroke-width="1.15" />' +
      tulipPetalLines([
        "M -11 8 C -15 -6, -12 -20, -4 -28",
        "M 0 16 C -1 0, 0 -14, 2 -26",
        "M 4 15 C 6 0, 6 -14, 5 -24",
        "M 10 12 C 15 0, 16 -14, 12 -24",
      ]) +
      "    </g>" +
      "  </g>" +
      "</svg>"
    );
  }

  /**
   * SUNDAY: カスミソウと小葉が編まれた繊細な祝福のリース
   */
  function createSundaySVG() {
    var cx = 120;
    var cy = 120;
    var baseR = 76;
    var twigs = "";
    var leaves = "";
    var blossoms = "";

    // リース土台の絡み合う細い小枝（8本の円弧）
    for (var t = 0; t < 16; t++) {
      var a1 = (Math.PI * 2 * t) / 16;
      var a2 = a1 + 0.55;
      var r1 = baseR + ((t % 3) - 1) * 3.5;
      var r2 = baseR + (((t + 1) % 3) - 1) * 3.5;
      var x1 = cx + Math.cos(a1) * r1;
      var y1 = cy + Math.sin(a1) * r1;
      var x2 = cx + Math.cos(a2) * r2;
      var y2 = cy + Math.sin(a2) * r2;
      var mx = cx + Math.cos((a1 + a2) / 2) * (baseR + (t % 2 === 0 ? 5 : -5));
      var my = cy + Math.sin((a1 + a2) / 2) * (baseR + (t % 2 === 0 ? 5 : -5));
      twigs +=
        '<path d="M ' +
        x1.toFixed(1) +
        " " +
        y1.toFixed(1) +
        " Q " +
        mx.toFixed(1) +
        " " +
        my.toFixed(1) +
        " " +
        x2.toFixed(1) +
        " " +
        y2.toFixed(1) +
        '" stroke="#877e73" stroke-width="0.95" stroke-opacity="0.72" />';
    }

    // リース全体の小葉（下半分〜左右は特に密に、グレイッシュな葉を重ねる）
    for (var i = 0; i < 64; i++) {
      var angle = (Math.PI * 2 * i) / 64;
      var sinA = Math.sin(angle); // 下側ほど > 0
      var radialOffset = ((i * 7) % 15) - 7;
      var rr = baseR + radialOffset;
      var lx = cx + Math.cos(angle) * rr;
      var ly = cy + Math.sin(angle) * rr;
      var leafDeg = ((angle * 180) / Math.PI) + 90 + (i % 2 === 0 ? 22 : -22);
      var leafScale = sinA > -0.1 ? 1.1 : 0.85;
      var fill =
        sinA > 0.15
          ? "rgba(148, 141, 131, 0.72)"
          : "rgba(182, 174, 160, 0.56)";
      leaves +=
        '<ellipse cx="' +
        lx.toFixed(1) +
        '" cy="' +
        ly.toFixed(1) +
        '" rx="' +
        (5.5 * leafScale).toFixed(1) +
        '" ry="' +
        (3.2 * leafScale).toFixed(1) +
        '" transform="rotate(' +
        leafDeg.toFixed(1) +
        " " +
        lx.toFixed(1) +
        " " +
        ly.toFixed(1) +
        ')" fill="' +
        fill +
        '" stroke="#756d63" stroke-width="0.65" stroke-opacity="0.72" />';
    }

    // 上部〜左右にふんわり咲き乱れるカスミソウの小花（5枚花弁の星小花＆粒）
    for (var b = 0; b < 78; b++) {
      var ba = (Math.PI * 2 * b) / 78;
      var bSin = Math.sin(ba); // 上側ほど < 0
      // 上半分・左右に特に多くカスミソウを咲かせる
      if (bSin > 0.52 && b % 3 !== 0) continue;
      var br = baseR + (((b * 13) % 20) - 10);
      var bx = cx + Math.cos(ba) * br;
      var by = cy + Math.sin(ba) * br;
      var isGold = b % 2 === 0;
      var col = isGold ? "#f4e8c4" : "#fffdf7";
      var petalR = b % 3 === 0 ? 3.1 : 2.3;

      // 小花（4〜5つの小さな丸花弁が寄り集まった形）
      blossoms +=
        '<g transform="translate(' +
        bx.toFixed(1) +
        "," +
        by.toFixed(1) +
        ')">' +
        '<circle cx="0" cy="-' +
        (petalR * 0.65).toFixed(1) +
        '" r="' +
        (petalR * 0.58).toFixed(1) +
        '" fill="' +
        col +
        '" fill-opacity="0.92" />' +
        '<circle cx="' +
        (petalR * 0.62).toFixed(1) +
        '" cy="0" r="' +
        (petalR * 0.58).toFixed(1) +
        '" fill="' +
        col +
        '" fill-opacity="0.92" />' +
        '<circle cx="0" cy="' +
        (petalR * 0.65).toFixed(1) +
        '" r="' +
        (petalR * 0.58).toFixed(1) +
        '" fill="' +
        col +
        '" fill-opacity="0.92" />' +
        '<circle cx="-' +
        (petalR * 0.62).toFixed(1) +
        '" cy="0" r="' +
        (petalR * 0.58).toFixed(1) +
        '" fill="' +
        col +
        '" fill-opacity="0.92" />' +
        '<circle cx="0" cy="0" r="1.1" fill="#e6d6a9" />' +
        "</g>";
    }

    return (
      '<svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      twigs +
      leaves +
      blossoms +
      "</svg>"
    );
  }

  /**
   * 7曜日のボタニカルデータ
   */
  var DAYS_DATA = [
    {
      day: "MONDAY",
      flowerJp: "ユーカリの枝と淡い光",
      romajiLines: [
        "dareka",
        "ga",
        "tudutta",
        "monogatari",
        "no",
        "itigyoume",
      ],
      romajiFull: "dareka ga tudutta monogatari no itigyoume",
      message:
        "誰かが綴った物語の一行目のように、あなたの新しい一年が、静かで美しい希望とともにひらきますように。ユーカリの葉が揺れるたび、穏やかな風が届きます。",
      svg: createMondaySVG,
    },
    {
      day: "TUESDAY",
      flowerJp: "瑠璃玉アザミの追憶",
      romajiLines: [
        "kimi",
        "ni",
        "hana",
        "wo",
        "morattakoto",
        "toga",
        "aru",
      ],
      romajiFull: "kimi ni hana wo morattakoto ga aru",
      message:
        "何気ない日にもらった一輪の花や、優しい言葉の記憶は、時が経つほど澄んだ光を帯びて心を照らしつづけます。",
      svg: createTuesdaySVG,
    },
    {
      day: "WEDNESDAY",
      flowerJp: "庭先に揺れる白い蔓花",
      romajiLines: [
        "niwa",
        "no",
        "hana",
        "wo",
        "itirin kudasai",
        "sai to",
        "kanarazu",
        "itta",
      ],
      romajiFull: "niwa no hana wo itirin kudasai to kanarazu itta",
      message:
        "小さな喜びを惜しみなく分かち合える日々が、これからの季節もずっと、あなたのそばに優しく咲いていますように。",
      svg: createWednesdaySVG,
    },
    {
      day: "THURSDAY",
      flowerJp: "光を抱くたんぽぽの綿毛",
      romajiLines: [
        "bokuniha",
        "mainitiga",
        "kagayaitemie",
        "noni",
        "minnaha",
        "mainitiga",
        "omosiroku",
        "nasasouda",
      ],
      romajiFull:
        "bokuniha mainitiga kagayaitemie noni minnaha mainitiga omosiroku nasasouda",
      message:
        "あなたの笑顔がそこにあるだけで、何気ない毎日がまるで光に満ちた特別な日のように輝きだします。",
      svg: createThursdaySVG,
    },
    {
      day: "FRIDAY",
      flowerJp: "透き通る銀杏と優しく広がる葉",
      romajiLines: [
        "yasasiku",
        "tutumarete",
        "siawasena",
        "kimotinina",
        "reta",
      ],
      romajiFull: "yasasiku tutumarete siawasena kimotininareta",
      message:
        "穏やかな温もりにやさしく包まれて、ふっと肩の力が抜けるような、幸せで満ち足りた時間が訪れますように。",
      svg: createFridaySVG,
    },
    {
      day: "SATURDAY",
      flowerJp: "春の約束を秘めたチューリップ",
      romajiLines: [
        "mosi",
        "kanaunara",
        "watasitati",
        "nokoto",
        "oboeteite",
      ],
      romajiFull: "mosi kanaunara watasitati nokoto oboeteite",
      message:
        "もし叶うなら、季節が何度巡っても、こうして祝い合った温かな日のことを、そっと覚えていてくれますように。",
      svg: createSaturdaySVG,
    },
    {
      day: "SUNDAY",
      flowerJp: "永遠を紡ぐ祝福の花冠",
      romajiLines: ["nemuru", "anoko ni", "syukuhukuwo"],
      romajiFull: "nemuru anoko ni syukuhukuwo",
      message:
        "穏やかな眠りと目覚めのすべてに、絶え間ない祝福が降り注ぎますように。お誕生日、本当におめでとう。",
      isCenterPoem: true,
      svg: createSundaySVG,
    },
  ];

  global.BotanicalArt = {
    createDiamondFrameSVG: createDiamondFrameSVG,
    createHeroFlowerSVG: createHeroFlowerSVG,
    createLetterCrestSVG: createLetterCrestSVG,
    DAYS_DATA: DAYS_DATA,
  };
})(window);
