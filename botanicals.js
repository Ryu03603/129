(function (global) {
  "use strict";

  /**
   * コーナーが少し交差してはみ出す二重菱形フレームのSVGを生成
   */
  function createDiamondFrameSVG(options) {
    var opts = options || {};
    var strokeWidth = opts.strokeWidth || 1.1;
    var outer = 92; // 0..100 の viewBox 内で回転後の菱形頂点
    var inner = 84;
    var ext = 5; // 交差のはみ出し量

    // 菱形（上・右・下・左）の4辺を少しだけ延長して描画し、角で繊細に交差させる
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
   * ヒーロー中央：優雅なS字の枝・松葉・一輪の花のペン線画SVG
   */
  function createHeroFlowerSVG() {
    return (
      '<svg viewBox="0 0 320 175" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '  <g stroke="#463f38" stroke-linecap="round" stroke-linejoin="round">' +
      '    <path class="draw-path" d="M 38 142 C 92 104, 152 68, 128 38 C 108 12, 32 34, 48 64 C 66 96, 206 106, 282 54" stroke-width="2.5" />' +
      '    <path class="draw-path" d="M 118 76 C 105 94, 92 114, 78 134" stroke-width="2.1" />' +
      '    <path d="M 108 88 L 93 84 M 104 94 L 87 91 M 99 101 L 82 99 M 94 108 L 78 107 M 89 115 L 74 115 M 84 122 L 71 123" stroke-width="1.6" />' +
      '    <path d="M 106 90 L 116 101 M 101 97 L 111 108 M 96 104 L 106 115 M 91 111 L 101 122 M 86 118 L 95 128" stroke-width="1.5" />' +
      '    <g transform="translate(178, 52)">' +
      '      <path class="draw-path" d="M -28 8 C -36 -18, -16 -38, 6 -34 C 30 -30, 42 -6, 26 16 C 12 34, -20 30, -28 8 Z" stroke-width="2.3" fill="rgba(255,253,248,0.34)" />' +
      '      <path class="draw-path" d="M -21 4 C -24 -12, -8 -24, 6 -21 C 20 -18, 26 -2, 16 12 C 6 24, -15 20, -21 4 Z" stroke-width="1.9" />' +
      '      <path class="draw-path" d="M -10 -2 C -11 -12, 0 -17, 7 -13 C 15 -9, 14 4, 4 8 C -4 11, -10 5, -10 -2 Z" stroke-width="1.6" />' +
      '      <path d="M -18 -20 C -8 -29, 8 -28, 17 -19 M 21 -8 C 25 2, 18 16, 8 20 M -19 14 C -24 6, -24 -5, -18 -13" stroke-width="1.4" />' +
      '      <circle cx="0" cy="-2" r="2.1" fill="#463f38" />' +
      '      <path d="M 0 -2 L -5 -8 M 0 -2 L 4 -9 M 0 -2 L 7 -3 M 0 -2 L 3 5 M 0 -2 L -6 3" stroke-width="1.3" />' +
      "    </g>" +
      "  </g>" +
      "</svg>"
    );
  }

  /**
   * 手紙カード上の小さな紋章（一輪の線画＋菱形）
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
   * 7曜日のボタニカルデータと固有イラストSVG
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
      svg: function () {
        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          "  <defs>" +
          '    <linearGradient id="eucPrism1" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '      <stop offset="0%" stop-color="#f7e8d0" stop-opacity="0.92" />' +
          '      <stop offset="55%" stop-color="#f3d4d8" stop-opacity="0.82" />' +
          '      <stop offset="100%" stop-color="#e3ead5" stop-opacity="0.88" />' +
          "    </linearGradient>" +
          '    <linearGradient id="eucLeafSoft" x1="0%" y1="0%" x2="100%" y2="100%">' +
          '      <stop offset="0%" stop-color="#c9c4bc" stop-opacity="0.72" />' +
          '      <stop offset="100%" stop-color="#b5afa6" stop-opacity="0.58" />' +
          "    </linearGradient>" +
          "  </defs>" +
          '  <g stroke="#7a7168" stroke-width="1.15" stroke-linecap="round">' +
          '    <path d="M 48 192 C 80 156, 114 114, 146 66 C 158 48, 168 34, 178 24" />' +
          '    <path d="M 96 136 C 84 112, 74 88, 66 64" />' +
          '    <path d="M 118 106 C 138 112, 156 122, 174 134" />' +
          '    <ellipse cx="144" cy="40" rx="14" ry="18" transform="rotate(-18 144 40)" fill="url(#eucPrism1)" stroke="#e6dcc6" />' +
          '    <ellipse cx="172" cy="44" rx="12" ry="16" transform="rotate(24 172 44)" fill="url(#eucPrism1)" stroke="#e6dcc6" />' +
          '    <ellipse cx="158" cy="70" rx="15" ry="13" transform="rotate(-12 158 70)" fill="url(#eucPrism1)" stroke="#e6dcc6" />' +
          '    <ellipse cx="122" cy="78" rx="13" ry="15" transform="rotate(-28 122 78)" fill="url(#eucPrism1)" stroke="#e6dcc6" />' +
          '    <ellipse cx="74" cy="78" rx="13" ry="11" transform="rotate(14 74 78)" fill="url(#eucLeafSoft)" />' +
          '    <ellipse cx="58" cy="102" rx="14" ry="12" transform="rotate(-16 58 102)" fill="url(#eucLeafSoft)" />' +
          '    <ellipse cx="96" cy="108" rx="12" ry="14" transform="rotate(20 96 108)" fill="url(#eucLeafSoft)" />' +
          '    <ellipse cx="136" cy="116" rx="15" ry="12" transform="rotate(-15 136 116)" fill="url(#eucLeafSoft)" />' +
          '    <ellipse cx="166" cy="134" rx="13" ry="11" transform="rotate(18 166 134)" fill="url(#eucLeafSoft)" />' +
          '    <ellipse cx="86" cy="148" rx="14" ry="11" transform="rotate(-22 86 148)" fill="url(#eucLeafSoft)" />' +
          '    <ellipse cx="64" cy="166" rx="12" ry="10" transform="rotate(16 64 166)" fill="url(#eucLeafSoft)" />' +
          "  </g>" +
          "</svg>"
        );
      },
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
      svg: function () {
        function thistleHead(cx, cy, r) {
          var spikes = "";
          for (var i = 0; i < 20; i++) {
            var a = (Math.PI * 2 * i) / 20;
            var x1 = cx + Math.cos(a) * (r * 0.72);
            var y1 = cy + Math.sin(a) * (r * 0.72);
            var x2 = cx + Math.cos(a) * (r * 1.12);
            var y2 = cy + Math.sin(a) * (r * 1.12);
            spikes +=
              '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" />';
          }
          return (
            "<g>" +
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(255,253,248,0.58)" stroke="#7c7267" stroke-width="1" />' +
            '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.68).toFixed(1) + '" stroke="#7c7267" stroke-dasharray="2 2.2" stroke-width="1.1" />' +
            '<g stroke="#ffffff" stroke-width="1.15">' +
            spikes +
            "</g>" +
            "</g>"
          );
        }

        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '  <g stroke="#7c7267" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">' +
          '    <path d="M 118 202 C 116 164, 114 118, 108 46" />' +
          '    <path d="M 114 134 C 128 114, 144 98, 158 84" />' +
          '    <path d="M 112 108 C 124 88, 134 74, 140 58" />' +
          '    <path d="M 114 156 C 96 150, 82 142, 72 130 C 86 134, 98 140, 113 148" fill="rgba(130,120,108,0.22)" />' +
          '    <path d="M 116 172 C 134 166, 148 158, 158 148 C 142 152, 130 158, 117 166" fill="rgba(130,120,108,0.22)" />' +
          "  </g>" +
          thistleHead(106, 40, 20) +
          thistleHead(162, 82, 18) +
          thistleHead(144, 128, 14) +
          "</svg>"
        );
      },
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
      svg: function () {
        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '  <g stroke="#857a6e" stroke-width="1.15" stroke-linecap="round">' +
          '    <path d="M 44 36 C 72 44, 98 68, 118 96 C 138 126, 156 146, 186 158" />' +
          '    <path d="M 88 60 C 96 86, 98 112, 92 138" />' +
          '    <path d="M 116 94 C 138 88, 156 96, 174 114" />' +
          "  </g>" +
          '  <g fill="#f5efe2" fill-opacity="0.82" stroke="#b9b0a3" stroke-width="0.85">' +
          '    <circle cx="82" cy="54" r="6" /><circle cx="96" cy="52" r="5" /><circle cx="106" cy="64" r="6.5" />' +
          '    <circle cx="92" cy="76" r="5.5" /><circle cx="104" cy="84" r="5" /><circle cx="90" cy="96" r="6" />' +
          '    <circle cx="116" cy="88" r="6.5" /><circle cx="128" cy="98" r="5.5" /><circle cx="118" cy="110" r="6" />' +
          '    <circle cx="144" cy="96" r="6" /><circle cx="158" cy="106" r="5.5" /><circle cx="168" cy="118" r="7" />' +
          '    <circle cx="152" cy="134" r="6.5" /><circle cx="176" cy="144" r="7.5" /><circle cx="188" cy="156" r="6" />' +
          '    <circle cx="168" cy="160" r="5.5" /><circle cx="94" cy="126" r="5.5" /><circle cx="82" cy="116" r="5" />' +
          "  </g>" +
          "</svg>"
        );
      },
    },
    {
      day: "THURSDAY",
      flowerJp: "光を抱くたんぽぽの綿毛",
      romajiLines: [
        "bokuniha",
        "mainitiga",
        "kagayaku",
        "no youni",
        "omoeta",
      ],
      romajiFull: "bokuniha mainitiga kagayaku no youni omoeta",
      message:
        "あなたの笑顔がそこにあるだけで、何気ない毎日がまるで光に満ちた特別な日のように輝きだします。",
      svg: function () {
        var rays = "";
        var cx = 116;
        var cy = 96;
        for (var i = 0; i < 36; i++) {
          var a = (Math.PI * 2 * i) / 36;
          var r = i % 2 === 0 ? 64 : 52;
          var x = cx + Math.cos(a) * r;
          var y = cy + Math.sin(a) * r;
          rays +=
            '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="rgba(255,253,244,0.88)" stroke-width="0.95" />' +
            '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.9" fill="#fffdf6" />' +
            '<path d="M ' + (x - 4).toFixed(1) + " " + (y - 2).toFixed(1) + " Q " + x.toFixed(1) + " " + (y - 6).toFixed(1) + " " + (x + 4).toFixed(1) + " " + (y - 2).toFixed(1) + '" stroke="rgba(255,253,244,0.72)" stroke-width="0.8" />';
        }
        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '  <circle cx="' + cx + '" cy="' + cy + '" r="68" fill="rgba(255, 250, 232, 0.24)" />' +
          '  <line x1="' + cx + '" y1="' + cy + '" x2="158" y2="196" stroke="#f7eed6" stroke-width="2" stroke-linecap="round" />' +
          rays +
          '  <circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#fffdf5" />' +
          "</svg>"
        );
      },
    },
    {
      day: "FRIDAY",
      flowerJp: "透き通る銀杏と柔らかな葉",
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
      svg: function () {
        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '  <g stroke="#7b6f62" stroke-width="1.25" stroke-linecap="round">' +
          '    <path d="M 76 196 C 118 164, 134 128, 128 84 C 124 60, 114 44, 102 32" />' +
          '    <path d="M 124 128 C 108 120, 92 118, 76 126" />' +
          '    <path d="M 128 96 C 146 84, 160 72, 172 56" />' +
          "  </g>" +
          '  <g fill="#f3ece0" fill-opacity="0.82" stroke="#c7bcb0" stroke-width="0.9">' +
          '    <path d="M 102 32 C 82 22, 74 44, 88 54 C 96 60, 102 48, 102 32 Z" />' +
          '    <path d="M 134 42 C 154 24, 174 38, 162 58 C 152 72, 136 60, 134 42 Z" />' +
          '    <path d="M 172 56 C 194 48, 198 76, 178 84 C 162 90, 160 72, 172 56 Z" />' +
          '    <path d="M 122 82 C 102 64, 84 82, 98 100 C 110 114, 124 100, 122 82 Z" />' +
          '    <path d="M 76 126 C 52 114, 42 142, 64 152 C 82 160, 88 138, 76 126 Z" />' +
          '    <path d="M 142 132 C 166 124, 172 152, 150 158 C 134 162, 132 142, 142 132 Z" />' +
          "  </g>" +
          "</svg>"
        );
      },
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
      svg: function () {
        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '  <g stroke="#70665c" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">' +
          '    <path d="M 106 196 C 104 156, 108 118, 114 86" />' +
          '    <path d="M 116 196 C 128 154, 138 112, 146 66" />' +
          '    <path d="M 106 194 C 82 158, 70 124, 72 86 C 84 114, 96 146, 108 188" fill="rgba(255,253,248,0.3)" />' +
          '    <path d="M 120 194 C 146 164, 160 132, 162 96 C 148 122, 134 150, 118 188" fill="rgba(255,253,248,0.3)" />' +
          '    <path d="M 96 78 C 90 54, 102 36, 114 34 C 126 36, 134 54, 128 78 C 122 92, 104 92, 96 78 Z" fill="rgba(255,253,248,0.52)" />' +
          '    <path d="M 108 38 C 112 52, 112 68, 112 86" />' +
          '    <path d="M 134 60 C 132 38, 142 24, 154 24 C 164 26, 168 42, 160 62 C 152 74, 138 72, 134 60 Z" fill="rgba(255,253,248,0.52)" />' +
          '    <path d="M 148 26 C 150 40, 148 54, 146 68" />' +
          "  </g>" +
          "</svg>"
        );
      },
    },
    {
      day: "SUNDAY",
      flowerJp: "永遠を紡ぐ祝福の花冠",
      romajiLines: ["nemuru", "anoko ni", "syukuhukuwo"],
      romajiFull: "nemuru anoko ni syukuhukuwo",
      message:
        "穏やかな眠りと目覚めのすべてに、絶え間ない祝福が降り注ぎますように。お誕生日、本当におめでとう。",
      isCenterPoem: true,
      svg: function () {
        var dots = "";
        for (var i = 0; i < 42; i++) {
          var a = (Math.PI * 2 * i) / 42;
          var r = 68 + (i % 3) * 4 - 4;
          var x = 110 + Math.cos(a) * r;
          var y = 110 + Math.sin(a) * r;
          var color = i % 2 === 0 ? "#efe5c6" : "#fffdf7";
          dots +=
            '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (i % 3 === 0 ? 3.2 : 2.1) + '" fill="' + color + '" fill-opacity="0.88" />';
        }
        return (
          '<svg viewBox="0 0 220 220" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '  <circle cx="110" cy="110" r="68" stroke="#9d9387" stroke-width="5" stroke-opacity="0.34" />' +
          '  <circle cx="110" cy="110" r="64" stroke="#857c71" stroke-width="1.2" stroke-dasharray="6 5" />' +
          '  <circle cx="110" cy="110" r="72" stroke="#dfd4b7" stroke-width="1.3" stroke-dasharray="4 7" />' +
          dots +
          "</svg>"
        );
      },
    },
  ];

  global.BotanicalArt = {
    createDiamondFrameSVG: createDiamondFrameSVG,
    createHeroFlowerSVG: createHeroFlowerSVG,
    createLetterCrestSVG: createLetterCrestSVG,
    DAYS_DATA: DAYS_DATA,
  };
})(window);
