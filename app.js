/**
 * ============================================================================
 * 🎄 3D 星尘圣诞树核心渲染与互动引擎 (app.js)
 * - 零外部 CDN 依赖：原生 WebGL 着色器粒子系统 + 2D 矢量花体手写星尘层
 * - 支持 noel.js 诗意代码逐行同步生长、触屏/鼠标旋转缩放、挂件卡片与树顶星轨彩蛋
 * ============================================================================
 */
(function () {
  "use strict";

  const CONFIG = window.CHRISTMAS_CONFIG || {};

  // 内置 Copperplate 手写花体 "Merry Christmas" 精确矢量字形（零外部字体依赖，国内微信秒开）
  const MERRY_CALLIGRAPHY_DATA = {"ok": true, "bbox": [5.1, -72.2, 648.9, 103.0], "glyphs": [{"char": "M", "x": 0.0, "d": "M112.3 -26.9Q109.2 -20.0 104.8 -14.9Q100.4 -9.8 95.0 -6.5Q89.6 -3.2 83.3 -1.6Q77.0 -0.0 70.2 -0.0Q68.1 -0.0 66.7 0.2Q65.3 0.3 64.4 0.5Q63.5 0.6 62.9 0.7Q62.3 0.8 61.7 0.8Q60.8 0.8 60.2 0.6Q59.6 0.3 59.6 -0.3Q59.6 -1.1 60.5 -1.2Q61.3 -1.4 61.8 -1.4Q63.2 -1.4 64.5 -1.2Q65.8 -1.0 67.2 -0.8Q73.2 -3.7 77.4 -9.2Q81.6 -14.6 84.9 -21.4Q88.2 -28.1 91.1 -35.5Q93.9 -42.9 97.4 -49.6Q100.8 -56.2 105.3 -61.6Q109.8 -66.9 116.3 -69.6L116.1 -69.8Q111.8 -69.1 106.9 -66.0Q102.0 -62.9 97.1 -58.2Q92.1 -53.6 87.2 -47.9Q82.4 -42.1 78.0 -36.0Q74.6 -31.2 71.0 -26.2Q67.5 -21.2 63.7 -16.4Q59.9 -11.7 55.6 -7.3Q51.3 -2.9 46.2 0.8L45.5 -0.2Q49.0 -5.7 51.2 -12.0Q53.3 -18.3 55.2 -24.8Q57.0 -31.3 58.9 -37.7Q60.8 -44.1 63.8 -49.9Q66.7 -55.7 71.1 -60.6Q75.5 -65.5 82.2 -68.9L82.0 -69.1Q75.4 -66.9 69.9 -62.8Q64.4 -58.6 59.7 -53.4Q55.0 -48.1 51.0 -42.1Q47.0 -36.0 43.3 -30.0Q39.6 -24.0 36.2 -18.4Q32.8 -12.8 29.2 -8.6Q25.6 -4.3 21.5 -1.8Q17.4 0.8 12.3 0.8Q11.0 0.8 9.8 0.6Q8.5 0.4 7.5 -0.2Q6.4 -0.8 5.8 -1.8Q5.1 -2.8 5.1 -4.4Q5.1 -5.9 6.1 -6.9Q7.1 -7.9 8.6 -7.9Q9.9 -7.9 10.7 -6.9Q11.5 -5.9 11.5 -4.6Q11.5 -3.8 11.2 -2.9Q10.8 -2.0 10.0 -1.8Q10.1 -1.2 11.2 -0.8Q12.3 -0.4 13.3 -0.4Q17.7 -0.4 21.5 -3.2Q25.3 -5.9 29.0 -10.5Q32.6 -15.0 36.2 -20.9Q39.8 -26.7 43.7 -33.0Q48.3 -40.3 52.9 -46.7Q57.5 -53.1 62.8 -58.2Q68.1 -63.2 74.5 -66.7Q80.8 -70.2 88.9 -71.8L89.0 -70.9Q82.8 -69.0 78.7 -64.9Q74.6 -60.7 71.7 -55.1Q68.7 -49.5 66.5 -42.9Q64.4 -36.3 62.2 -29.6Q59.9 -22.8 57.2 -16.3Q54.5 -9.8 50.4 -4.3L50.6 -4.1Q54.3 -7.3 58.1 -11.7Q61.8 -16.0 65.4 -20.8Q69.0 -25.5 72.4 -30.2Q75.7 -35.0 78.6 -39.0Q86.4 -49.7 92.9 -56.2Q99.4 -62.7 104.9 -66.2Q110.4 -69.8 115.0 -71.0Q119.5 -72.2 123.4 -72.2Q124.9 -72.2 126.3 -71.8Q127.7 -71.3 127.7 -70.3Q127.7 -69.5 127.1 -69.3Q126.5 -69.1 125.7 -69.1Q124.3 -69.1 122.8 -69.5Q121.2 -69.8 119.7 -69.8Q117.4 -69.8 115.1 -67.8Q112.7 -65.8 110.4 -62.6Q108.0 -59.4 105.8 -55.5Q103.6 -51.5 101.8 -47.7Q99.9 -43.8 98.6 -40.5Q97.2 -37.2 96.4 -35.3Q94.8 -31.0 92.7 -26.2Q90.6 -21.3 87.5 -16.7Q84.4 -12.0 80.0 -7.9Q75.5 -3.8 69.1 -1.0L69.1 -0.8Q84.3 -0.8 94.9 -7.4Q105.4 -14.0 111.5 -27.1Z"}, {"char": "e", "x": 100.0, "d": "M130.0 -31.2Q130.0 -32.6 129.2 -33.3Q128.5 -34.0 127.4 -34.0Q125.3 -34.0 122.8 -32.4Q120.4 -30.7 118.0 -28.2Q115.6 -25.8 113.7 -23.0Q111.7 -20.2 110.7 -18.0Q112.9 -18.4 116.2 -19.6Q119.5 -20.7 122.5 -22.4Q125.6 -24.1 127.8 -26.4Q130.0 -28.6 130.0 -31.2ZM146.2 -25.9Q144.7 -23.4 142.4 -20.4Q140.2 -17.4 137.3 -14.5Q134.5 -11.5 131.2 -8.8Q128.0 -6.0 124.5 -3.9Q121.0 -1.7 117.5 -0.5Q113.9 0.8 110.5 0.8Q106.3 0.8 104.0 -1.4Q101.7 -3.5 101.7 -7.5Q101.7 -11.9 104.3 -16.8Q107.0 -21.6 111.1 -25.7Q115.2 -29.8 120.1 -32.5Q125.0 -35.2 129.5 -35.2Q132.0 -35.2 133.4 -34.1Q134.8 -33.1 134.8 -31.1Q134.8 -28.7 132.2 -26.5Q129.6 -24.2 125.8 -22.4Q122.1 -20.5 117.8 -19.1Q113.5 -17.6 110.2 -16.9Q109.1 -14.9 108.4 -12.4Q107.7 -9.9 107.7 -7.4Q107.7 -6.2 108.0 -5.1Q108.2 -3.9 108.8 -3.0Q109.3 -2.0 110.2 -1.4Q111.2 -0.8 112.6 -0.8Q115.9 -0.8 120.3 -3.0Q124.8 -5.1 129.4 -8.7Q134.0 -12.3 138.2 -16.9Q142.4 -21.5 145.4 -26.4Z"}, {"char": "r", "x": 133.3, "d": "M155.5 -34.4L142.8 -15.9L143.0 -15.7Q144.4 -17.4 146.6 -19.7Q148.7 -21.9 151.2 -24.2Q153.8 -26.6 156.6 -28.9Q159.4 -31.2 162.1 -33.0Q162.6 -34.0 163.2 -34.6Q163.8 -35.2 165.6 -35.2Q166.7 -35.2 167.6 -35.1Q168.4 -35.1 169.3 -35.0Q167.6 -33.3 166.0 -30.9Q164.4 -28.4 164.4 -25.5Q164.4 -23.2 165.6 -21.9Q166.7 -20.6 168.4 -20.6Q169.9 -20.6 171.4 -21.2Q172.8 -21.8 174.1 -22.7Q175.4 -23.6 176.6 -24.6Q177.8 -25.6 178.7 -26.4L179.3 -26.0Q178.3 -25.0 177.0 -23.9Q175.7 -22.7 174.2 -21.7Q172.7 -20.7 171.0 -20.1Q169.3 -19.4 167.5 -19.4Q164.3 -19.4 162.4 -21.4Q160.4 -23.3 160.4 -26.8Q160.4 -29.2 161.5 -31.1L161.3 -31.3Q157.2 -28.5 152.3 -24.0Q147.4 -19.4 141.9 -13.2Q139.9 -11.0 137.8 -7.4Q135.6 -3.8 134.0 -0.0L127.5 -0.0Q132.9 -8.6 138.3 -17.1Q143.7 -25.6 149.4 -34.4Z"}, {"char": "r", "x": 166.6, "d": "M188.8 -34.4L176.1 -15.9L176.3 -15.7Q177.7 -17.4 179.9 -19.7Q182.0 -21.9 184.6 -24.2Q187.1 -26.6 189.9 -28.9Q192.7 -31.2 195.4 -33.0Q195.9 -34.0 196.5 -34.6Q197.1 -35.2 198.9 -35.2Q200.0 -35.2 200.9 -35.1Q201.7 -35.1 202.6 -35.0Q200.9 -33.3 199.3 -30.9Q197.7 -28.4 197.7 -25.5Q197.7 -23.2 198.9 -21.9Q200.0 -20.6 201.7 -20.6Q203.2 -20.6 204.7 -21.2Q206.1 -21.8 207.4 -22.7Q208.7 -23.6 209.9 -24.6Q211.1 -25.6 212.0 -26.4L212.6 -26.0Q211.6 -25.0 210.3 -23.9Q209.0 -22.7 207.5 -21.7Q206.0 -20.7 204.3 -20.1Q202.6 -19.4 200.8 -19.4Q197.6 -19.4 195.7 -21.4Q193.7 -23.3 193.7 -26.8Q193.7 -29.2 194.8 -31.1L194.6 -31.3Q190.5 -28.5 185.6 -24.0Q180.7 -19.4 175.2 -13.2Q173.2 -11.0 171.1 -7.4Q168.9 -3.8 167.3 -0.0L160.8 -0.0Q166.2 -8.6 171.6 -17.1Q177.0 -25.6 182.7 -34.4Z"}, {"char": "y", "x": 199.9, "d": "M223.1 -34.4Q219.5 -29.2 215.9 -24.4Q212.3 -19.6 209.5 -15.6Q206.6 -11.6 204.8 -8.6Q203.0 -5.5 203.0 -3.7Q203.0 -0.8 205.8 -0.8Q208.7 -0.8 212.6 -3.6Q216.4 -6.4 220.7 -11.1Q225.0 -15.7 229.5 -21.8Q233.9 -27.8 238.0 -34.4L244.2 -34.4Q238.3 -26.3 233.2 -17.8Q228.1 -9.2 222.5 -0.8Q232.0 -2.5 240.7 -9.2Q249.3 -15.8 256.0 -25.7L256.7 -25.4Q249.5 -14.4 240.4 -7.8Q231.2 -1.1 221.8 0.4Q217.9 5.7 213.9 11.2Q209.8 16.6 205.0 21.0Q200.1 25.3 194.3 28.1Q188.5 30.8 181.2 30.8Q177.9 30.8 175.0 30.0Q172.0 29.1 169.8 27.6Q167.6 26.1 166.3 24.0Q165.0 21.9 165.0 19.5Q165.0 14.3 168.5 11.9Q171.9 9.5 176.8 9.5L176.8 9.8Q173.2 10.6 171.5 13.1Q169.8 15.5 169.8 19.2Q169.8 21.7 170.8 23.7Q171.8 25.6 173.4 26.9Q175.0 28.2 177.1 28.9Q179.1 29.6 181.3 29.6Q186.0 29.6 190.4 27.4Q194.8 25.2 198.9 21.6Q202.9 18.0 206.6 13.5Q210.3 8.9 213.6 4.0Q216.9 -0.8 219.8 -5.5Q222.6 -10.1 225.0 -13.8L224.8 -14.0Q223.2 -12.1 220.9 -9.6Q218.6 -7.0 215.9 -4.7Q213.1 -2.4 210.0 -0.8Q206.9 0.8 203.6 0.8Q200.4 0.8 199.0 -0.5Q197.6 -1.8 197.6 -4.0Q197.6 -6.0 198.7 -8.2Q199.7 -10.5 202.0 -13.9Q204.3 -17.3 207.9 -22.2Q211.4 -27.1 216.4 -34.4Z"}, {"char": "C", "x": 269.3, "d": "M323.9 -55.6Q323.8 -55.0 323.8 -54.4Q323.8 -53.9 323.8 -53.2Q323.8 -51.1 324.6 -49.7Q325.3 -48.3 326.5 -47.5Q327.7 -46.6 329.3 -46.2Q330.8 -45.9 332.4 -45.9Q335.1 -45.9 337.9 -47.2Q340.7 -48.6 343.0 -51.0Q345.3 -53.3 346.8 -56.4Q348.2 -59.5 348.2 -62.9Q348.2 -67.1 345.9 -68.5Q343.6 -70.0 339.7 -70.0Q335.2 -70.0 329.8 -67.9Q324.4 -65.7 318.9 -61.9Q313.3 -58.1 308.2 -52.9Q303.0 -47.7 299.0 -41.6Q294.9 -35.5 292.5 -28.8Q290.1 -22.1 290.1 -15.2Q290.1 -12.4 290.8 -9.6Q291.5 -6.8 293.0 -4.5Q294.5 -2.3 296.9 -1.0Q299.3 0.4 302.7 0.4Q307.6 0.4 312.1 -1.9Q316.5 -4.1 319.9 -7.7Q323.2 -11.3 325.2 -15.8Q327.2 -20.2 327.2 -24.6Q327.2 -28.6 324.9 -30.7Q322.5 -32.8 318.5 -32.8L318.4 -34.0Q324.7 -34.0 327.8 -31.5Q330.8 -29.0 330.8 -23.0Q330.8 -19.5 329.0 -15.2Q327.1 -10.9 323.5 -7.2Q319.9 -3.4 314.6 -0.9Q309.2 1.6 302.3 1.6Q297.1 1.6 293.6 -0.2Q290.0 -2.0 287.8 -4.7Q285.6 -7.4 284.7 -10.6Q283.7 -13.7 283.7 -16.4Q283.7 -22.7 286.4 -29.2Q289.1 -35.8 293.6 -41.9Q298.0 -48.0 303.8 -53.4Q309.6 -58.7 315.8 -62.7Q321.9 -66.6 328.1 -68.9Q334.2 -71.2 339.3 -71.2Q345.6 -71.2 348.7 -68.6Q351.8 -66.0 351.8 -61.0Q351.8 -57.5 350.2 -54.5Q348.5 -51.5 345.8 -49.4Q343.0 -47.2 339.5 -46.0Q336.0 -44.7 332.3 -44.7Q328.4 -44.7 325.6 -46.6Q322.8 -48.4 322.6 -52.9Q322.6 -53.5 322.6 -54.2Q322.6 -55.0 322.7 -55.6Z"}, {"char": "h", "x": 336.0, "d": "M381.4 -69.2L346.0 -16.6L346.2 -16.4Q348.2 -18.9 350.9 -22.2Q353.6 -25.4 356.8 -28.3Q359.9 -31.2 363.4 -33.2Q366.9 -35.2 370.4 -35.2Q376.5 -35.2 376.5 -29.1Q376.5 -27.5 375.4 -25.3Q374.2 -23.1 372.5 -20.7Q370.7 -18.2 368.7 -15.7Q366.7 -13.2 365.0 -10.9Q363.2 -8.5 362.1 -6.5Q360.9 -4.4 360.9 -3.0Q360.9 -1.9 361.6 -1.2Q362.2 -0.4 363.3 -0.4Q365.6 -0.4 368.4 -1.9Q371.1 -3.3 374.1 -5.7Q377.0 -8.0 379.9 -10.9Q382.8 -13.8 385.3 -16.7Q387.7 -19.5 389.7 -22.1Q391.6 -24.6 392.5 -26.2L393.1 -26.0Q392.0 -24.1 390.0 -21.4Q388.0 -18.7 385.5 -15.7Q382.9 -12.7 380.0 -9.8Q377.0 -6.8 374.1 -4.5Q371.1 -2.1 368.2 -0.7Q365.3 0.8 362.8 0.8Q360.2 0.8 358.6 -0.8Q356.9 -2.4 356.9 -5.2Q356.9 -7.2 358.1 -9.6Q359.2 -12.0 361.0 -14.5Q362.7 -16.9 364.7 -19.4Q366.7 -21.8 368.5 -24.0Q370.2 -26.2 371.4 -28.1Q372.5 -29.9 372.5 -31.2Q372.5 -32.8 371.6 -33.4Q370.7 -34.0 369.4 -34.0Q366.9 -34.0 363.9 -32.1Q360.8 -30.3 357.6 -27.3Q354.3 -24.3 351.1 -20.6Q347.9 -16.8 345.1 -13.0Q342.2 -9.2 340.1 -5.8Q337.9 -2.4 336.7 -0.0L330.2 -0.0Q335.7 -8.6 341.5 -17.5Q347.3 -26.4 353.1 -35.2Q358.8 -44.0 364.3 -52.6Q369.8 -61.1 374.7 -68.9Z"}, {"char": "r", "x": 380.4, "d": "M402.6 -34.4L389.9 -15.9L390.1 -15.7Q391.5 -17.4 393.7 -19.7Q395.8 -21.9 398.4 -24.2Q400.9 -26.6 403.7 -28.9Q406.5 -31.2 409.2 -33.0Q409.7 -34.0 410.3 -34.6Q410.9 -35.2 412.7 -35.2Q413.8 -35.2 414.7 -35.1Q415.5 -35.1 416.4 -35.0Q414.7 -33.3 413.1 -30.9Q411.5 -28.4 411.5 -25.5Q411.5 -23.2 412.7 -21.9Q413.8 -20.6 415.5 -20.6Q417.0 -20.6 418.5 -21.2Q419.9 -21.8 421.2 -22.7Q422.5 -23.6 423.7 -24.6Q424.9 -25.6 425.8 -26.4L426.4 -26.0Q425.4 -25.0 424.1 -23.9Q422.8 -22.7 421.3 -21.7Q419.8 -20.7 418.1 -20.1Q416.4 -19.4 414.6 -19.4Q411.4 -19.4 409.5 -21.4Q407.5 -23.3 407.5 -26.8Q407.5 -29.2 408.6 -31.1L408.4 -31.3Q404.3 -28.5 399.4 -24.0Q394.5 -19.4 389.0 -13.2Q387.0 -11.0 384.9 -7.4Q382.7 -3.8 381.1 -0.0L374.6 -0.0Q380.0 -8.6 385.4 -17.1Q390.8 -25.6 396.5 -34.4Z"}, {"char": "i", "x": 413.7, "d": "M436.9 -34.4Q431.4 -26.5 427.6 -21.1Q423.8 -15.7 421.5 -12.1Q419.1 -8.5 418.1 -6.4Q417.0 -4.3 417.0 -3.0Q417.0 -0.4 419.1 -0.4Q421.1 -0.4 423.8 -1.9Q426.4 -3.3 429.3 -5.6Q432.2 -7.9 435.1 -10.8Q438.0 -13.7 440.6 -16.6Q443.1 -19.4 445.1 -22.1Q447.0 -24.7 447.9 -26.4L448.7 -25.9Q447.5 -23.9 445.5 -21.1Q443.4 -18.3 440.8 -15.4Q438.2 -12.4 435.3 -9.5Q432.4 -6.6 429.4 -4.3Q426.4 -2.0 423.6 -0.6Q420.7 0.8 418.3 0.8Q415.6 0.8 414.3 -0.7Q413.0 -2.2 413.0 -4.0Q413.0 -6.1 414.0 -8.5Q414.9 -10.8 417.0 -14.2Q419.1 -17.6 422.5 -22.5Q425.8 -27.3 430.5 -34.4ZM442.7 -53.0Q444.1 -53.0 445.0 -52.1Q445.9 -51.1 445.9 -49.7Q445.9 -48.3 445.0 -47.4Q444.1 -46.4 442.7 -46.4Q441.3 -46.4 440.4 -47.4Q439.5 -48.3 439.5 -49.7Q439.5 -51.1 440.4 -52.1Q441.3 -53.0 442.7 -53.0Z"}, {"char": "s", "x": 435.9, "d": "M481.8 -25.8Q478.8 -21.0 474.9 -16.2Q470.9 -11.5 466.2 -7.7Q461.5 -3.9 456.0 -1.6Q450.4 0.8 444.1 0.8Q441.7 0.8 439.6 0.2Q437.5 -0.4 436.0 -1.6Q434.4 -2.8 433.5 -4.7Q432.5 -6.5 432.5 -9.0Q432.5 -11.6 434.2 -13.7Q435.9 -15.8 438.8 -15.8Q440.3 -15.8 441.3 -15.1Q442.2 -14.3 442.2 -12.8Q442.2 -11.4 441.5 -10.4Q440.8 -9.4 439.4 -9.4Q438.3 -9.4 437.7 -10.0Q437.0 -10.6 436.8 -11.5Q435.7 -10.9 435.3 -9.8Q434.9 -8.6 434.9 -7.4Q434.9 -3.9 437.6 -2.1Q440.2 -0.4 443.5 -0.4Q445.6 -0.4 447.2 -1.2Q448.7 -2.1 449.8 -3.5Q450.8 -4.8 451.3 -6.6Q451.8 -8.4 451.8 -10.2Q451.8 -12.1 451.2 -14.2Q450.5 -16.2 449.7 -18.2Q448.9 -20.2 448.2 -22.2Q447.5 -24.1 447.5 -25.8Q447.5 -28.0 448.4 -29.8Q449.3 -31.5 450.9 -32.7Q452.4 -33.9 454.4 -34.6Q456.4 -35.2 458.6 -35.2Q462.6 -35.2 465.1 -33.5Q467.6 -31.7 467.6 -28.8Q467.6 -26.2 465.7 -25.0Q463.7 -23.8 461.3 -23.8Q461.9 -24.9 462.4 -26.5Q462.8 -28.0 462.8 -29.3Q462.8 -31.3 461.6 -32.6Q460.3 -34.0 458.0 -34.0Q455.1 -34.0 453.7 -32.2Q452.3 -30.5 452.3 -28.0Q452.3 -25.8 453.1 -23.8Q453.8 -21.8 454.8 -19.8Q455.7 -17.8 456.5 -15.7Q457.2 -13.6 457.2 -11.0Q457.2 -9.1 456.4 -7.4Q455.5 -5.6 454.1 -4.2Q452.7 -2.7 451.0 -1.7Q449.2 -0.7 447.4 -0.4L447.6 -0.2Q453.0 -0.8 457.9 -3.4Q462.8 -5.9 467.1 -9.6Q471.3 -13.2 474.9 -17.6Q478.5 -21.9 481.2 -26.1Z"}, {"char": "t", "x": 469.2, "d": "M498.8 -46.0L490.9 -34.4L504.1 -34.4L503.5 -33.2L490.1 -33.2Q486.1 -26.7 483.0 -22.0Q479.8 -17.2 477.7 -13.8Q475.5 -10.3 474.4 -8.0Q473.3 -5.6 473.3 -3.8Q473.3 -1.9 474.6 -1.2Q475.9 -0.4 477.6 -0.4Q481.2 -0.4 485.6 -3.2Q489.9 -5.9 494.2 -9.9Q498.5 -13.9 502.4 -18.4Q506.3 -22.9 509.0 -26.5L509.6 -26.1Q506.2 -21.8 502.2 -17.1Q498.1 -12.3 493.8 -8.3Q489.5 -4.4 485.2 -1.8Q480.8 0.8 476.9 0.8Q473.8 0.8 471.6 -1.1Q469.3 -3.0 469.3 -6.4Q469.3 -8.7 470.6 -11.6Q471.9 -14.4 474.0 -17.7Q476.1 -21.0 478.8 -24.9Q481.4 -28.8 484.2 -33.2L478.8 -33.2L479.4 -34.4L485.0 -34.4L492.8 -46.0Z"}, {"char": "m", "x": 497.0, "d": "M491.2 -0.0Q493.4 -3.7 496.3 -8.1Q499.1 -12.5 502.1 -17.1Q505.0 -21.6 507.9 -26.1Q510.7 -30.5 513.0 -34.4L519.1 -34.4L505.9 -15.8L506.1 -15.6Q508.0 -17.9 510.7 -21.2Q513.4 -24.6 516.7 -27.7Q519.9 -30.8 523.6 -33.0Q527.3 -35.2 531.2 -35.2Q533.6 -35.2 535.2 -34.0Q536.7 -32.7 536.7 -30.3Q536.7 -28.9 535.7 -26.9Q534.7 -24.9 533.4 -22.9Q532.0 -20.8 530.6 -18.9Q529.2 -17.0 528.4 -15.8L528.6 -15.6Q530.7 -18.6 533.7 -22.0Q536.6 -25.4 540.0 -28.4Q543.3 -31.3 546.9 -33.2Q550.4 -35.2 553.7 -35.2Q556.6 -35.2 558.1 -33.8Q559.5 -32.4 559.5 -29.9Q559.5 -28.2 558.4 -25.9Q557.2 -23.6 555.5 -21.1Q553.7 -18.5 551.7 -15.9Q549.7 -13.3 548.0 -10.9Q546.2 -8.5 545.1 -6.5Q543.9 -4.4 543.9 -3.0Q543.9 -1.8 544.7 -1.1Q545.4 -0.4 546.5 -0.4Q548.9 -0.4 552.2 -2.3Q555.4 -4.2 559.2 -7.6Q562.9 -11.0 567.0 -15.8Q571.1 -20.5 575.3 -26.2L576.1 -25.8Q572.0 -20.2 567.9 -15.4Q563.8 -10.5 560.0 -6.9Q556.1 -3.3 552.6 -1.2Q549.0 0.8 546.0 0.8Q542.9 0.8 541.4 -1.0Q539.9 -2.7 539.9 -5.3Q539.9 -7.2 541.1 -9.6Q542.2 -11.9 544.0 -14.4Q545.7 -16.9 547.7 -19.4Q549.7 -21.9 551.5 -24.2Q553.2 -26.5 554.4 -28.4Q555.5 -30.3 555.5 -31.5Q555.5 -32.9 554.8 -33.5Q554.0 -34.0 552.9 -34.0Q550.9 -34.0 548.2 -32.6Q545.5 -31.3 542.6 -28.9Q539.6 -26.4 536.5 -23.2Q533.4 -19.9 530.5 -16.2Q527.5 -12.4 524.9 -8.2Q522.3 -4.1 520.4 -0.0L514.0 -0.0Q516.8 -5.0 520.1 -10.0Q523.3 -15.0 526.1 -19.2Q528.9 -23.5 530.8 -26.7Q532.7 -29.8 532.7 -31.3Q532.7 -34.0 529.9 -34.0Q527.4 -34.0 524.3 -32.1Q521.2 -30.3 518.0 -27.4Q514.8 -24.4 511.7 -20.7Q508.6 -16.9 505.9 -13.1Q503.1 -9.3 501.0 -5.9Q498.9 -2.4 497.7 -0.0Z"}, {"char": "a", "x": 563.7, "d": "M602.4 -34.4L608.9 -34.4Q605.2 -29.2 601.8 -24.3Q598.4 -19.4 595.8 -15.2Q593.1 -11.1 591.5 -8.0Q589.9 -4.8 589.9 -3.0Q589.9 -0.4 592.6 -0.4Q594.7 -0.4 598.0 -2.5Q601.2 -4.5 605.0 -8.1Q608.8 -11.7 612.8 -16.5Q616.8 -21.3 620.4 -26.7L621.0 -26.5Q618.3 -22.4 614.7 -17.7Q611.0 -12.9 607.0 -8.8Q603.0 -4.7 599.0 -2.0Q595.0 0.8 591.5 0.8Q588.6 0.8 587.3 -0.7Q585.9 -2.1 585.9 -4.1Q585.9 -5.5 586.4 -6.9Q586.8 -8.2 587.3 -9.6L587.1 -9.7Q585.8 -8.3 583.9 -6.5Q581.9 -4.6 579.7 -3.0Q577.4 -1.4 575.0 -0.3Q572.6 0.8 570.4 0.8Q566.7 0.8 565.2 -1.5Q563.7 -3.8 563.7 -6.7Q563.7 -10.8 566.3 -15.8Q568.9 -20.7 572.9 -25.1Q576.9 -29.4 581.6 -32.3Q586.3 -35.2 590.5 -35.2Q592.5 -35.2 594.0 -34.6Q595.5 -34.1 596.5 -33.1Q597.5 -32.2 598.1 -31.0Q598.6 -29.8 598.9 -28.5L599.1 -28.5ZM569.7 -6.4Q569.7 -4.1 570.7 -2.9Q571.6 -1.6 573.3 -1.6Q575.0 -1.6 577.3 -2.9Q579.6 -4.1 582.1 -6.2Q584.6 -8.3 587.1 -11.1Q589.5 -13.8 591.4 -16.9Q593.3 -20.0 594.5 -23.2Q595.7 -26.4 595.7 -29.3Q595.7 -31.6 594.4 -32.8Q593.1 -34.0 591.2 -34.0Q588.2 -34.0 584.5 -31.4Q580.8 -28.8 577.5 -24.8Q574.2 -20.7 572.0 -15.8Q569.7 -10.9 569.7 -6.4Z"}, {"char": "s", "x": 608.1, "d": "M654.0 -25.8Q651.0 -21.0 647.1 -16.2Q643.1 -11.5 638.4 -7.7Q633.7 -3.9 628.2 -1.6Q622.6 0.8 616.3 0.8Q613.9 0.8 611.8 0.2Q609.7 -0.4 608.2 -1.6Q606.6 -2.8 605.7 -4.7Q604.7 -6.5 604.7 -9.0Q604.7 -11.6 606.4 -13.7Q608.1 -15.8 611.0 -15.8Q612.5 -15.8 613.5 -15.1Q614.4 -14.3 614.4 -12.8Q614.4 -11.4 613.7 -10.4Q613.0 -9.4 611.6 -9.4Q610.5 -9.4 609.9 -10.0Q609.2 -10.6 609.0 -11.5Q607.9 -10.9 607.5 -9.8Q607.1 -8.6 607.1 -7.4Q607.1 -3.9 609.8 -2.1Q612.4 -0.4 615.7 -0.4Q617.8 -0.4 619.4 -1.2Q620.9 -2.1 622.0 -3.5Q623.0 -4.8 623.5 -6.6Q624.0 -8.4 624.0 -10.2Q624.0 -12.1 623.4 -14.2Q622.7 -16.2 621.9 -18.2Q621.1 -20.2 620.4 -22.2Q619.7 -24.1 619.7 -25.8Q619.7 -28.0 620.6 -29.8Q621.5 -31.5 623.1 -32.7Q624.6 -33.9 626.6 -34.6Q628.6 -35.2 630.8 -35.2Q634.8 -35.2 637.3 -33.5Q639.8 -31.7 639.8 -28.8Q639.8 -26.2 637.9 -25.0Q635.9 -23.8 633.5 -23.8Q634.1 -24.9 634.6 -26.5Q635.0 -28.0 635.0 -29.3Q635.0 -31.3 633.8 -32.6Q632.5 -34.0 630.2 -34.0Q627.3 -34.0 625.9 -32.2Q624.5 -30.5 624.5 -28.0Q624.5 -25.8 625.3 -23.8Q626.0 -21.8 627.0 -19.8Q627.9 -17.8 628.7 -15.7Q629.4 -13.6 629.4 -11.0Q629.4 -9.1 628.6 -7.4Q627.7 -5.6 626.3 -4.2Q624.9 -2.7 623.2 -1.7Q621.4 -0.7 619.6 -0.4L619.8 -0.2Q625.2 -0.8 630.1 -3.4Q635.0 -5.9 639.3 -9.6Q643.5 -13.2 647.1 -17.6Q650.7 -21.9 653.4 -26.1Z"}]};

  // 粒子分组常量
  const GRP_BG_STAR = 0;
  const GRP_PINE = 1;
  const GRP_GARLAND = 2;
  const GRP_BULB = 3;
  const GRP_ORNAMENT = 4;
  const GRP_TRUNK = 5;
  const GRP_TOP_STAR = 6;
  const GRP_SHOCK_RING = 7;
  const GRP_SNOW = 8;
  const GRP_RISING_DUST = 9;

  // 工具数学函数
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0 || 1e-6), 0, 1);
    return t * t * (3 - 2 * t);
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // 4x4 矩阵工具（与 WebGL 列主序完全一致）
  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad / 2);
    const nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0
    ]);
  }

  function mat4LookAt(eye, center, up) {
    let zx = eye[0] - center[0], zy = eye[1] - center[1], zz = eye[2] - center[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;

    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz) || 1;
    xx /= len; xy /= len; xz /= len;

    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;

    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1
    ]);
  }

  function mat4Multiply(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  function projectPoint3D(pt, vpMat, width, height) {
    const x = pt[0], y = pt[1], z = pt[2];
    const cx = vpMat[0] * x + vpMat[4] * y + vpMat[8] * z + vpMat[12];
    const cy = vpMat[1] * x + vpMat[5] * y + vpMat[9] * z + vpMat[13];
    const cz = vpMat[2] * x + vpMat[6] * y + vpMat[10] * z + vpMat[14];
    const cw = vpMat[3] * x + vpMat[7] * y + vpMat[11] * z + vpMat[15];
    if (cw <= 0.05) return null;
    const ndcX = cx / cw;
    const ndcY = cy / cw;
    const ndcZ = cz / cw;
    return {
      x: (ndcX * 0.5 + 0.5) * width,
      y: (0.5 - ndcY * 0.5) * height,
      z: ndcZ,
      w: cw
    };
  }

  // ==================== WebGL 着色器源码 ====================
  const VERTEX_SHADER_SRC = `
    attribute vec3 aTreePos;
    attribute vec3 aOrbitPos;
    attribute vec3 aAltPos;
    attribute vec3 aColor;
    attribute vec4 aMeta; // x: group, y: size, z: seed, w: order

    uniform mat4 uViewProj;
    uniform float uTime;
    uniform float uDpr;
    uniform float uCamDist;

    uniform float uWindProgress;
    uniform float uPineProgress;
    uniform float uGarlandProgress;
    uniform float uBulbProgress;
    uniform float uOrnamentProgress;
    uniform float uTrunkProgress;
    uniform float uStarProgress;
    uniform float uRingProgress;
    uniform float uSnowProgress;

    uniform float uMorphScatter;
    uniform float uMorphOrbit;
    uniform float uMorphAlt;

    varying vec3 vColor;
    varying float vAlpha;
    varying float vSparkle;

    void main() {
      float grp = aMeta.x;
      float baseSize = aMeta.y;
      float seed = aMeta.z;
      float order = aMeta.w;

      vec3 pos = aTreePos;
      vec3 col = aColor;
      float alpha = 1.0;
      float sizeMul = 1.0;
      vSparkle = 0.0;

      if (grp < 0.5) {
        // 0: 远景密集闪烁星海（点点闪亮 + 钻耀星芒）
        float speed = 1.6 + seed * 3.2;
        float wave = 0.5 + 0.5 * sin(uTime * speed + seed * 62.83);
        float tw = 0.22 + 0.78 * pow(wave, 1.7);
        alpha = tw * 0.95;
        sizeMul = 0.82 + 0.55 * pow(wave, 3.0);
        vSparkle = step(0.68, seed) * pow(wave, 2.0) * 0.85;
      } else if (grp > 8.5) {
        // 9: 环绕圣诞树缓缓升腾的流光星尘微粒
        float appear = smoothstep(0.25, 1.0, uPineProgress) * (1.0 - uMorphOrbit * 0.8);
        if (appear <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        float riseCycle = fract(order + uTime * (0.048 + seed * 0.045));
        float h = mix(-3.05, 3.85, riseCycle);
        float hNorm = clamp((h + 3.05) / 6.9, 0.0, 1.0);
        float coneR = (1.0 - hNorm * 0.82) * 2.55 + 0.22;
        float swirlA = seed * 6.28318 + uTime * (0.28 + seed * 0.22) + riseCycle * 3.6;
        float rSpread = coneR * (0.82 + 0.42 * fract(seed * 7.3));
        pos = vec3(cos(swirlA) * rSpread, h, sin(swirlA) * rSpread);
        float fadeEnds = smoothstep(0.0, 0.15, riseCycle) * (1.0 - smoothstep(0.82, 1.0, riseCycle));
        float glisten = 0.45 + 0.55 * sin(uTime * 3.6 + seed * 47.0);
        alpha = appear * fadeEnds * glisten * 0.82;
        sizeMul = 0.85 + 0.45 * glisten;
        vSparkle = 0.65;
      } else if (grp > 7.5) {
        // 8: 3D 漫天飘雪
        if (uSnowProgress <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        float fallSpeed = 0.34 + seed * 0.46;
        float yWrap = mod(aTreePos.y - uTime * fallSpeed + 6.5, 13.0) - 6.0;
        pos.y = yWrap;
        pos.x += sin(uTime * 0.58 + seed * 31.0 + yWrap * 0.4) * 0.34;
        pos.z += cos(uTime * 0.48 + seed * 23.0 + yWrap * 0.35) * 0.34;
        float edgeFade = smoothstep(-6.0, -4.6, yWrap) * (1.0 - smoothstep(4.8, 6.4, yWrap));
        alpha = uSnowProgress * edgeFade * (0.42 + 0.4 * sin(uTime * 1.5 + seed * 20.0));
      } else if (grp > 6.5 && grp < 7.5) {
        // 7: 树顶星绽放时的水平星尘光波环
        if (uRingProgress <= 0.001 || uRingProgress >= 0.999) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        float ringDelay = order * 0.28;
        float rt = clamp((uRingProgress - ringDelay) / (1.0 - ringDelay), 0.0, 1.0);
        float expand = 0.12 + pow(rt, 0.68) * 3.85;
        float spin = uTime * 0.7 + seed * 6.28318;
        pos = vec3(
          cos(spin) * expand * aTreePos.x,
          3.62 + aTreePos.y * (1.0 - rt * 0.5),
          sin(spin) * expand * aTreePos.x
        );
        alpha = sin(rt * 3.1415926) * (1.0 - rt * 0.35) * 0.85 * (1.0 - uMorphOrbit);
      } else {
        // 1..6: 圣诞树主体粒子（松针、流金丝带、暖灯、红金挂件、树干、树顶星）
        // 计算盘旋上升的星尘风带位置 (windPos)
        float hNorm = clamp((aTreePos.y + 3.0) / 6.6, 0.0, 1.0);
        float windAngle = hNorm * 9.5 - uTime * 2.2 + seed * 1.9;
        float windRadius = (1.15 - hNorm * 0.65) + (seed - 0.5) * 0.55;
        vec3 windPos = vec3(
          cos(windAngle) * windRadius + sin(hNorm * 4.2 + uTime * 0.9) * 0.32,
          mix(-3.5, 3.45, hNorm) + (seed - 0.5) * 0.26,
          sin(windAngle) * windRadius + cos(hNorm * 3.6 + uTime * 0.8) * 0.28
        );

        if (grp < 1.5) {
          // 1: 森绿松针（先随星尘起风盘旋，再舒展为层叠松枝）
          float wAppear = clamp((uWindProgress * 1.42) - hNorm * 0.52 - seed * 0.12, 0.0, 1.0);
          if (wAppear <= 0.001 && uPineProgress <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          float settle = clamp((uPineProgress * 1.45) - (1.0 - hNorm) * 0.42 - seed * 0.1, 0.0, 1.0);
          float sCurve = settle * settle * (3.0 - 2.0 * settle);
          pos = mix(windPos, aTreePos, sCurve);
          // 风带阶段呈暖银金星尘色，落定松枝时渐变为浓郁森绿与璀璨霜尖色
          vec3 dustTint = vec3(0.98, 0.94, 0.8);
          col = mix(dustTint, aColor, smoothstep(0.15, 0.85, sCurve));
          float tw = 0.76 + 0.24 * sin(uTime * 2.5 + seed * 43.0);
          alpha = max(wAppear * 0.8, sCurve * 0.88) * tw;
          vSparkle = step(0.86, seed) * 0.42;
        } else if (grp < 2.5) {
          // 2: 流金丝带
          float t = clamp((uGarlandProgress * 1.45) - order * 0.48, 0.0, 1.0);
          if (t <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          float sc = t * t * (3.0 - 2.0 * t);
          pos = aTreePos + vec3(0.0, (1.0 - sc) * 0.32, 0.0);
          float shimmer = 0.74 + 0.26 * sin(uTime * 3.8 + seed * 60.0);
          alpha = sc * 0.94 * shimmer;
          sizeMul = 1.08 + (1.0 - sc) * 0.55;
          vSparkle = 0.62;
        } else if (grp < 3.5) {
          // 3: 暖黄灯串
          float t = clamp((uBulbProgress * 1.4) - order * 0.42, 0.0, 1.0);
          if (t <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          float breathe = 0.68 + 0.32 * sin(uTime * (2.4 + seed * 1.8) + seed * 37.0);
          alpha = t * 0.98 * breathe;
          sizeMul = 0.96 + 0.28 * breathe + (1.0 - t) * 0.45;
          vSparkle = 0.92;
        } else if (grp < 4.5) {
          // 4: 圣诞红金挂件球
          float t = clamp((uOrnamentProgress * 1.4) - order * 0.4, 0.0, 1.0);
          if (t <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          float sc = t * t * (3.0 - 2.0 * t);
          pos = aTreePos + vec3(0.0, (1.0 - sc) * 0.18, 0.0);
          float glint = 0.86 + 0.14 * sin(uTime * 2.6 + seed * 51.0);
          alpha = sc * 0.94 * glint;
          vSparkle = 0.45;
        } else if (grp < 5.5) {
          // 5: 古铜雪松树干与雪地微光底座
          float t = clamp((uTrunkProgress * 1.35) - order * 0.35, 0.0, 1.0);
          if (t <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          alpha = t * 0.72;
        } else {
          // 6: 树顶五角星
          float t = clamp(uStarProgress * 1.25 - order * 0.25, 0.0, 1.0);
          if (t <= 0.001) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }
          float sc = t * t * (3.0 - 2.0 * t);
          pos = mix(vec3(0.0, 3.62, 0.0), aTreePos, sc);
          float pulse = 0.85 + 0.15 * sin(uTime * 3.2 + seed * 30.0);
          alpha = sc * 0.95 * pulse;
          sizeMul = 1.0 + (1.0 - sc) * 0.8;
          vSparkle = 0.9;
        }

        // 冬夜微风轻拂树梢
        float swayAmt = max(0.0, (pos.y + 2.8) * 0.14) * (1.0 - uMorphOrbit) * (1.0 - uMorphScatter);
        pos.x += sin(uTime * 0.95 + pos.y * 0.75) * 0.022 * swayAmt;
        pos.z += cos(uTime * 0.82 + pos.y * 0.65) * 0.018 * swayAmt;

        // 树顶星彩蛋：漫天星尘散开 -> 璀璨星环星轨 -> 迷你发光树阵
        if (uMorphScatter > 0.001 || uMorphOrbit > 0.001 || uMorphAlt > 0.001) {
          float spinSlow = uTime * 0.24;
          mat2 rotOrbit = mat2(cos(spinSlow), -sin(spinSlow), sin(spinSlow), cos(spinSlow));

          vec3 orbitTarget = aOrbitPos;
          orbitTarget.xz = rotOrbit * orbitTarget.xz;

          vec3 altTarget = aAltPos;
          altTarget.xz = rotOrbit * altTarget.xz;

          vec3 celestialPos = mix(orbitTarget, altTarget, uMorphAlt);

          // 散开过渡时的轻盈星云涡流
          float burstAngle = seed * 6.28318 + uTime * 0.6;
          float burstR = 1.2 + seed * 2.6;
          vec3 nebulaOffset = vec3(
            cos(burstAngle) * burstR,
            (fract(seed * 13.7) - 0.48) * 3.4,
            sin(burstAngle) * burstR
          );

          vec3 morphed = mix(pos, celestialPos, uMorphOrbit);
          morphed += nebulaOffset * uMorphScatter;
          pos = morphed;

          // 星轨态下色彩微微镀上一层温暖星辉
          vec3 starTint = mix(col, vec3(1.0, 0.9, 0.68), 0.35);
          col = mix(col, starTint, uMorphOrbit * 0.65);
          alpha = mix(alpha, max(alpha, 0.62), uMorphOrbit);
        }
      }

      vec4 clipPos = uViewProj * vec4(pos, 1.0);
      gl_Position = clipPos;

      // 透视点大小衰减（全方位增强粒子尺寸与璀璨光晕）
      float dist = max(1.2, clipPos.w);
      float zoomGlowBalance = clamp(8.6 / uCamDist, 0.62, 1.24);
      vAlpha = alpha * zoomGlowBalance;
      vColor = col;

      float ptSize = baseSize * sizeMul * uDpr * (11.2 / dist);
      gl_PointSize = clamp(ptSize, 1.2, 82.0);
    }
  `;

  const FRAGMENT_SHADER_SRC = `
    precision mediump float;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vSparkle;

    void main() {
      vec2 uv = gl_PointCoord - vec2(0.5);
      float r = length(uv) * 2.0;
      if (r > 1.0) discard;

      float core = exp(-r * r * 4.6);
      float halo = pow(max(0.0, 1.0 - r), 2.0) * 0.62;

      // 星芒十字微光（仅高光灯泡与树顶星明显）
      float crossFlare = (exp(-abs(uv.x) * 24.0) * exp(-abs(uv.y) * 5.5) +
                          exp(-abs(uv.y) * 24.0) * exp(-abs(uv.x) * 5.5)) * 0.38 * vSparkle;

      float shape = clamp(core + halo + crossFlare, 0.0, 1.0);
      vec3 finalCol = mix(vColor, vec3(1.0, 0.98, 0.92), core * 0.32);
      // SRC_ALPHA, ONE 混合下不再对 RGB 重复乘 shape，保证森绿松针与红宝石挂件饱满鲜亮！
      gl_FragColor = vec4(finalCol, shape * vAlpha);
    }
  `;

  // ==================== 生成整棵圣诞树与星轨彩蛋粒子数据 ====================
  function generateParticles(isMobile, ornamentsConfig, morphShape) {
    const rand = mulberry32(20261225);

    const counts = {
      bgStars: isMobile ? 850 : 1320,
      pine: isMobile ? 13800 : 20500,
      garland: isMobile ? 2700 : 3900,
      bulbs: isMobile ? 480 : 720,
      decoOrnaments: isMobile ? 960 : 1450,
      specialOrnaments: ornamentsConfig.length * (isMobile ? 95 : 130),
      trunk: isMobile ? 820 : 1180,
      topStar: isMobile ? 420 : 580,
      shockRings: isMobile ? 420 : 600,
      snow: isMobile ? 680 : 980,
      risingDust: isMobile ? 900 : 1380
    };

    const total =
      counts.bgStars +
      counts.pine +
      counts.garland +
      counts.bulbs +
      counts.decoOrnaments +
      counts.specialOrnaments +
      counts.trunk +
      counts.topStar +
      counts.shockRings +
      counts.snow +
      counts.risingDust;

    const treePos = new Float32Array(total * 3);
    const orbitPos = new Float32Array(total * 3);
    const altPos = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);
    const meta = new Float32Array(total * 4);

    let cursor = 0;

    // 预生成树顶彩蛋的目标坐标函数：
    // 1) 璀璨星环星轨（三道交错倾角星环 + 银河双螺旋流光，复刻原视频 00:48）
    function assignCelestialTargets(idx) {
      const u = rand();
      let ox = 0, oy = 0, oz = 0;
      if (u < 0.62) {
        // 3 条不同倾角的星轨圆环
        const ringIdx = idx % 3;
        const theta = rand() * Math.PI * 2;
        const baseR = ringIdx === 0 ? 3.25 : ringIdx === 1 ? 2.45 : 1.72;
        const r = baseR + (rand() - 0.5) * 0.24;
        let x = Math.cos(theta) * r;
        let y = (rand() - 0.5) * 0.14;
        let z = Math.sin(theta) * r;

        const tiltX = ringIdx === 0 ? 0.48 : ringIdx === 1 ? -0.56 : 0.82;
        const tiltZ = ringIdx === 0 ? -0.32 : ringIdx === 1 ? 0.42 : 0.25;

        const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
        const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
        ox = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
        oy = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ) + 0.45;
        oz = z1;
      } else {
        // 盘旋向上的双股星尘流光带（原视频 00:48 盘旋星线）
        const s = rand();
        const arm = idx % 2 === 0 ? 0 : Math.PI;
        const ang = s * Math.PI * 5.2 + arm;
        const rad = (0.45 + Math.sin(s * Math.PI) * 2.55) + (rand() - 0.5) * 0.18;
        ox = Math.cos(ang) * rad + Math.sin(s * 9.0) * 0.35;
        oy = lerp(-2.5, 3.3, s) + (rand() - 0.5) * 0.18;
        oz = Math.sin(ang) * rad + Math.cos(s * 7.0) * 0.35;
      }
      orbitPos[idx * 3 + 0] = ox;
      orbitPos[idx * 3 + 1] = oy;
      orbitPos[idx * 3 + 2] = oz;

      // 2) 第二变幻形态：迷你发光圣诞树阵（原视频 00:49）或 3D 发光星尘爱心
      let ax = ox, ay = oy, az = oz;
      if (morphShape === "heart") {
        // 3D 心形参数曲面
        const t = rand() * Math.PI * 2;
        const fill = Math.pow(rand(), 0.45);
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const thickness = (rand() - 0.5) * 1.1 * (1 - Math.abs(Math.sin(t)) * 0.35);
        ax = (hx / 6.2) * fill;
        ay = (hy / 6.2) * fill + 0.65;
        az = thickness * fill;
      } else if (morphShape === "orbit-only") {
        ax = ox * 1.06;
        ay = oy;
        az = oz * 1.06;
      } else {
        // 默认推荐：28 棵精致发光迷你圣诞树沿星河螺旋排布（还原原视频 00:49！）
        const miniCount = 28;
        const treeId = idx % miniCount;
        const fNorm = (treeId + 0.5) / miniCount;
        const spiralAng = fNorm * Math.PI * 6.4;
        const spiralRad = 0.65 + (1 - fNorm * 0.72) * 2.55;
        const cx = Math.cos(spiralAng) * spiralRad;
        const cy = lerp(-2.45, 2.95, fNorm);
        const cz = Math.sin(spiralAng) * spiralRad;

        const mh = rand(); // 迷你树局部高度 0..1
        const mr = (1 - mh) * 0.34 * Math.pow(rand(), 0.45);
        const ma = rand() * Math.PI * 2;
        ax = cx + Math.cos(ma) * mr;
        ay = cy + (mh - 0.4) * 0.78;
        az = cz + Math.sin(ma) * mr;
      }

      altPos[idx * 3 + 0] = ax;
      altPos[idx * 3 + 1] = ay;
      altPos[idx * 3 + 2] = az;
    }

    function pushParticle(px, py, pz, r, g, b, grp, size, order) {
      if (cursor >= total) return;
      const i = cursor++;
      treePos[i * 3 + 0] = px;
      treePos[i * 3 + 1] = py;
      treePos[i * 3 + 2] = pz;

      colors[i * 3 + 0] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;

      meta[i * 4 + 0] = grp;
      meta[i * 4 + 1] = size;
      meta[i * 4 + 2] = rand();
      meta[i * 4 + 3] = clamp(order, 0, 1);

      if (grp >= 1 && grp <= 6) {
        assignCelestialTargets(i);
      }
    }

    // 0. 远景密集闪烁星海（冷暖双色 + 淡紫星云微星）
    for (let i = 0; i < counts.bgStars; i++) {
      const u = rand() * 2 - 1;
      const theta = rand() * Math.PI * 2;
      const rad = 14 + rand() * 15;
      const sq = Math.sqrt(1 - u * u);
      const x = Math.cos(theta) * sq * rad;
      const y = Math.abs(u) * rad * 0.68 - 1.2;
      const z = -Math.abs(Math.sin(theta) * sq * rad) - 2.6;
      const tint = rand();
      const sr = tint > 0.68 ? 1.0 : tint > 0.36 ? 0.84 : 0.94;
      const sg = tint > 0.68 ? 0.93 : tint > 0.36 ? 0.94 : 0.82;
      const sb = tint > 0.68 ? 0.76 : tint > 0.36 ? 1.0 : 1.0;
      pushParticle(
        x, y, z,
        sr, sg, sb,
        GRP_BG_STAR,
        1.7 + Math.pow(rand(), 1.6) * 3.4,
        0
      );
    }

    // 1. 森绿松针层叠树冠（15 层自然下垂轮生松枝 + 霜白暖金针尖）
    const numTiers = 15;
    const treeTopY = 3.42;
    const treeBaseY = -2.48;
    const treeHeight = treeTopY - treeBaseY;

    for (let i = 0; i < counts.pine; i++) {
      // 偏向中下层体积更大，保证整棵树丰满匀称
      const tierFloat = Math.pow(rand(), 0.68) * (numTiers - 0.01);
      const tierIdx = Math.floor(tierFloat);
      const tierT = tierIdx / (numTiers - 1); // 0=树尖, 1=底层树裙

      const tierY = treeTopY - tierT * treeHeight;
      const maxTierRadius = 0.14 + Math.pow(tierT, 0.92) * 2.38;
      const branchesInTier = Math.round(5 + tierT * 8);
      const branchIdx = Math.floor(rand() * branchesInTier);
      const goldenOffset = tierIdx * 2.39996;
      const baseAngle = (branchIdx / branchesInTier) * Math.PI * 2 + goldenOffset;

      // 沿主枝向外延伸 tBranch (0..1)
      const tBranch = Math.pow(rand(), 0.58);
      const rMain = tBranch * maxTierRadius;

      // 松枝自然重力微垂 + 梢端微微翘起
      const droopY = -0.26 * Math.pow(tBranch, 1.55) * (0.35 + tierT * 0.85) + 0.06 * Math.pow(tBranch, 3.0);

      // 侧生羽状小松针扇面展开
      const subSpread = (rand() - 0.5) * (0.12 + tBranch * 0.42) * (0.45 + tierT * 0.65);
      const needleLift = (rand() - 0.5) * (0.08 + (1 - tBranch) * 0.14);

      const cosA = Math.cos(baseAngle);
      const sinA = Math.sin(baseAngle);
      const px = cosA * rMain - sinA * subSpread;
      const pz = sinA * rMain + cosA * subSpread;
      const py = tierY + droopY + needleLift;

      // 色彩层次：深邃松林绿 -> 鲜活祖母绿 -> 枝梢璀璨霜雪暖金尖
      let r, g, b, ptSize;
      const tipRoll = rand();
      if (tBranch > 0.7 && tipRoll > 0.62) {
        // 枝梢霜雪微金高亮点
        r = lerp(0.76, 1.0, tipRoll);
        g = lerp(0.96, 0.99, tipRoll);
        b = lerp(0.82, 0.9, tipRoll);
        ptSize = 3.5 + rand() * 2.8;
      } else {
        const shade = 0.54 + tBranch * 0.62;
        r = (0.09 + rand() * 0.11) * shade;
        g = (0.58 + rand() * 0.4) * shade;
        b = (0.28 + rand() * 0.22) * shade;
        ptSize = 3.5 + rand() * 3.0;
      }

      pushParticle(px, py, pz, r, g, b, GRP_PINE, ptSize, tierT);
    }

    // 2. 流金丝带（双股悬链垂感金色星尘光带缠绕树身）
    for (let i = 0; i < counts.garland; i++) {
      const strand = i % 2;
      const s = Math.pow(rand(), 0.85); // 0(顶) -> 1(底)
      const turns = 5.2;
      const theta = s * Math.PI * 2 * turns + strand * Math.PI;
      const baseR = 0.16 + Math.pow(s, 0.92) * 2.34;
      // 悬链花环垂弧感
      const scallop = Math.abs(Math.sin(theta * 3.0));
      const radius = baseR * (0.94 + 0.08 * scallop) + (rand() - 0.5) * 0.11;
      const y = treeTopY - 0.18 - s * (treeHeight - 0.25) - scallop * 0.14 + (rand() - 0.5) * 0.09;

      const px = Math.cos(theta) * radius;
      const pz = Math.sin(theta) * radius;

      const bright = 0.82 + rand() * 0.18;
      pushParticle(
        px, y, pz,
        1.0 * bright,
        (0.78 + rand() * 0.14) * bright,
        (0.36 + rand() * 0.26) * bright,
        GRP_GARLAND,
        2.3 + rand() * 2.2,
        s
      );
    }

    // 3. 暖黄串灯（呼吸闪烁的鹅黄烛光小灯泡）
    const bulbAnchors = Math.floor(counts.bulbs / 2);
    for (let i = 0; i < bulbAnchors; i++) {
      const s = 0.06 + Math.pow(rand(), 0.78) * 0.9;
      const theta = rand() * Math.PI * 2;
      const rad = (0.15 + Math.pow(s, 0.92) * 2.32) * (0.86 + rand() * 0.16);
      const py = treeTopY - s * treeHeight - 0.12;
      const px = Math.cos(theta) * rad;
      const pz = Math.sin(theta) * rad;

      // 灯芯亮点 + 柔和暖黄光晕点
      pushParticle(px, py, pz, 1.0, 0.95, 0.78, GRP_BULB, 5.4 + rand() * 1.8, s);
      pushParticle(px, py, pz, 1.0, 0.72, 0.28, GRP_BULB, 10.5 + rand() * 3.2, s);
    }

    // 4A. 装饰性小型红金挂件球（点缀全树，丰富细节）
    const numDecoBalls = 22;
    const ptsPerDeco = Math.floor(counts.decoOrnaments / numDecoBalls);
    for (let bIdx = 0; bIdx < numDecoBalls; bIdx++) {
      const s = 0.14 + (bIdx / numDecoBalls) * 0.8;
      const theta = bIdx * 2.39996 + 0.7;
      const rad = (0.16 + Math.pow(s, 0.92) * 2.26) * (0.9 + (bIdx % 3) * 0.04);
      const cy = treeTopY - s * treeHeight - 0.18;
      const cx = Math.cos(theta) * rad;
      const cz = Math.sin(theta) * rad;
      const isRuby = bIdx % 3 !== 0;
      const ballR = 0.085 + (bIdx % 2) * 0.02;

      for (let p = 0; p < ptsPerDeco; p++) {
        const u = rand() * 2 - 1;
        const ang = rand() * Math.PI * 2;
        const sq = Math.sqrt(1 - u * u);
        const ox = cx + Math.cos(ang) * sq * ballR;
        const oy = cy + u * ballR;
        const oz = cz + Math.sin(ang) * sq * ballR;

        if (isRuby) {
          pushParticle(ox, oy, oz, 0.94, 0.16 + rand() * 0.16, 0.24 + rand() * 0.14, GRP_ORNAMENT, 2.6 + rand() * 1.2, s);
        } else {
          pushParticle(ox, oy, oz, 0.98, 0.74 + rand() * 0.15, 0.3 + rand() * 0.15, GRP_ORNAMENT, 2.6 + rand() * 1.2, s);
        }
      }
    }

    // 4B. 专属可点按互动挂件球（3D 立体宝石球簇 + 记录精确坐标用于点按/悬停）
    const interactiveOrnaments = [];
    const ptsPerSpecial = Math.floor(counts.specialOrnaments / Math.max(1, ornamentsConfig.length));

    ornamentsConfig.forEach((item, idx) => {
      const count = ornamentsConfig.length;
      const s = 0.22 + (idx / Math.max(1, count - 1)) * 0.62;
      // 均匀环绕 360 度分布，每颗挂件高度与角度错开，绝不重叠
      const theta = (idx / count) * Math.PI * 2 + 0.35;
      const rad = (0.18 + Math.pow(s, 0.92) * 2.34) * 0.98;
      const cy = treeTopY - s * treeHeight - 0.16;
      const cx = Math.cos(theta) * rad;
      const cz = Math.sin(theta) * rad;
      const ballR = 0.145;
      const isRuby = item.color !== "gold";

      interactiveOrnaments.push({
        index: idx,
        data: item,
        pos: [cx, cy, cz],
        theta: theta,
        isRuby: isRuby
      });

      for (let p = 0; p < ptsPerSpecial; p++) {
        if (p === 0) {
          // 中心柔和呼吸光晕核
          if (isRuby) {
            pushParticle(cx, cy, cz, 1.0, 0.32, 0.42, GRP_ORNAMENT, 14.0, s);
          } else {
            pushParticle(cx, cy, cz, 1.0, 0.82, 0.38, GRP_ORNAMENT, 14.0, s);
          }
          continue;
        }
        const u = rand() * 2 - 1;
        const ang = rand() * Math.PI * 2;
        const sq = Math.sqrt(1 - u * u);
        const shell = 0.78 + 0.22 * rand();
        const lx = Math.cos(ang) * sq * ballR * shell;
        const ly = u * ballR * shell;
        const lz = Math.sin(ang) * sq * ballR * shell;

        // 左上方高光反射点，营造真实玻璃彩球立体感
        const spec = lx < -0.03 && ly > 0.04 && lz > 0.02;
        if (spec) {
          pushParticle(cx + lx, cy + ly, cz + lz, 1.0, 0.96, 0.92, GRP_ORNAMENT, 3.4, s);
        } else if (isRuby) {
          pushParticle(cx + lx, cy + ly, cz + lz, 0.96, 0.14 + rand() * 0.18, 0.25 + rand() * 0.14, GRP_ORNAMENT, 3.1 + rand() * 1.3, s);
        } else {
          pushParticle(cx + lx, cy + ly, cz + lz, 1.0, 0.76 + rand() * 0.16, 0.28 + rand() * 0.16, GRP_ORNAMENT, 3.1 + rand() * 1.3, s);
        }
      }
    });

    // 5. 古铜雪松树干 + 树底落雪微光环
    const trunkPts = Math.floor(counts.trunk * 0.62);
    const groundPts = counts.trunk - trunkPts;
    for (let i = 0; i < trunkPts; i++) {
      const h = rand(); // 0=底(-3.2), 1=衔接树冠(-2.1)
      const py = lerp(-3.18, -2.05, h);
      const rad = lerp(0.28, 0.17, h) * Math.sqrt(rand() * 0.45 + 0.55);
      const ang = rand() * Math.PI * 2;
      pushParticle(
        Math.cos(ang) * rad,
        py,
        Math.sin(ang) * rad,
        0.68 + rand() * 0.16,
        0.44 + rand() * 0.14,
        0.3 + rand() * 0.1,
        GRP_TRUNK,
        2.4 + rand() * 1.5,
        1 - h
      );
    }
    for (let i = 0; i < groundPts; i++) {
      const r = Math.pow(rand(), 0.55) * 2.45;
      const ang = rand() * Math.PI * 2;
      pushParticle(
        Math.cos(ang) * r,
        -3.2 + (rand() - 0.5) * 0.05,
        Math.sin(ang) * r,
        0.85,
        0.78,
        0.64,
        GRP_TRUNK,
        1.8 + rand() * 1.6,
        r / 2.45
      );
    }

    // 6. 树顶 3D 立体五角星 (y = 3.62)
    const starCenterY = 3.62;
    const outerR = 0.36;
    const innerR = 0.145;
    // 中心耀斑核
    pushParticle(0, starCenterY, 0, 1.0, 0.96, 0.84, GRP_TOP_STAR, 22.0, 0);
    pushParticle(0, starCenterY, 0, 1.0, 0.84, 0.48, GRP_TOP_STAR, 34.0, 0);

    for (let i = 2; i < counts.topStar; i++) {
      const arm = i % 5;
      const aOuter = (arm / 5) * Math.PI * 2 + Math.PI / 2;
      const aLeft = aOuter + Math.PI / 5;
      const aRight = aOuter - Math.PI / 5;

      const side = rand() > 0.5 ? aLeft : aRight;
      // 三角棱面内部插值（带前后 Z 立体棱脊，任何旋转角度都立体饱满）
      let u = rand(), v = rand();
      if (u + v > 1) { u = 1 - u; v = 1 - v; }

      const ox = Math.cos(aOuter) * outerR;
      const oy = Math.sin(aOuter) * outerR;
      const ix = Math.cos(side) * innerR;
      const iy = Math.sin(side) * innerR;

      const px = u * ox + v * ix;
      const py = starCenterY + u * oy + v * iy;
      const ridgeZ = (1 - u - v) * 0.11 * (rand() > 0.5 ? 1 : -1) + (rand() - 0.5) * 0.025;

      pushParticle(
        px, py, ridgeZ,
        1.0,
        0.88 + rand() * 0.12,
        0.58 + rand() * 0.34,
        GRP_TOP_STAR,
        3.0 + rand() * 2.4,
        u
      );
    }

    // 7. 树顶绽放瞬间双层水平光波环（复刻原视频 00:12）
    for (let i = 0; i < counts.shockRings; i++) {
      const waveIdx = i % 2;
      const rScale = 0.92 + (rand() - 0.5) * 0.12;
      const yJit = (rand() - 0.5) * 0.08;
      pushParticle(
        rScale, yJit, 0,
        1.0, 0.9, 0.68,
        GRP_SHOCK_RING,
        2.2 + rand() * 1.8,
        waveIdx
      );
    }

    // 8. 3D 漫天飘雪粒子
    for (let i = 0; i < counts.snow; i++) {
      const px = (rand() - 0.5) * 16.0;
      const py = (rand() - 0.5) * 13.0;
      const pz = (rand() - 0.5) * 14.0;
      pushParticle(
        px, py, pz,
        0.94, 0.97, 1.0,
        GRP_SNOW,
        2.4 + rand() * 3.5,
        rand()
      );
    }

    // 9. 环绕树身缓缓升腾的流光星尘微粒（暖金 + 冰翠星辉）
    for (let i = 0; i < counts.risingDust; i++) {
      const isGold = rand() > 0.35;
      pushParticle(
        0, 0, 0,
        isGold ? 1.0 : 0.68,
        isGold ? 0.88 : 0.98,
        isGold ? 0.54 : 0.84,
        GRP_RISING_DUST,
        2.6 + rand() * 3.4,
        rand()
      );
    }

    return {
      count: cursor,
      treePos,
      orbitPos,
      altPos,
      colors,
      meta,
      interactiveOrnaments,
      topStarPos: [0, starCenterY, 0]
    };
  }

  // ==================== 主应用控制器 ====================
  class ChristmasTreeApp {
    constructor() {
      this.auroraCanvas = document.getElementById("aurora-canvas");
      this.auroraCtx = this.auroraCanvas ? this.auroraCanvas.getContext("2d") : null;
      this.sceneCanvas = document.getElementById("scene-canvas");
      this.overlayCanvas = document.getElementById("overlay-canvas");
      this.ctx2d = this.overlayCanvas.getContext("2d");

      this.skyBackdrop = document.getElementById("sky-backdrop");
      this.codePanel = document.getElementById("code-panel");
      this.codeHeader = document.getElementById("code-header");
      this.codeToggleLabel = document.getElementById("code-toggle-label");
      this.codeLinesEl = document.getElementById("code-lines");

      this.topControls = document.getElementById("top-controls");
      this.musicBtn = document.getElementById("music-btn");
      this.replayBtn = document.getElementById("replay-btn");
      this.greetingSubEl = document.getElementById("greeting-sub");

      this.bottomHud = document.getElementById("bottom-hud");
      this.gestureHint = document.getElementById("gesture-hint");
      this.tourOrnamentBtn = document.getElementById("tour-ornament-btn");
      this.tourOrnamentText = document.getElementById("tour-ornament-text");
      this.reopenLetterBtn = document.getElementById("reopen-letter-btn");
      this.reformTreeBtn = document.getElementById("reform-tree-btn");

      this.ornamentCard = document.getElementById("ornament-card");
      this.cardCloseBtn = document.getElementById("card-close-btn");
      this.cardImageWrap = document.getElementById("card-image-wrap");
      this.cardImage = document.getElementById("card-image");
      this.cardDate = document.getElementById("card-date");
      this.cardIndex = document.getElementById("card-index");
      this.cardTitle = document.getElementById("card-title");
      this.cardText = document.getElementById("card-text");
      this.cardPrevBtn = document.getElementById("card-prev-btn");
      this.cardNextBtn = document.getElementById("card-next-btn");

      this.letterBackdrop = document.getElementById("letter-backdrop");
      this.letterTag = document.getElementById("letter-tag");
      this.letterSalutation = document.getElementById("letter-salutation");
      this.letterParagraphs = document.getElementById("letter-paragraphs");
      this.letterClosing = document.getElementById("letter-closing");
      this.letterSignature = document.getElementById("letter-signature");
      this.letterPeekBtn = document.getElementById("letter-peek-btn");
      this.letterCloseBtn = document.getElementById("letter-close-btn");

      this.openingGate = document.getElementById("opening-gate");
      this.igniteTrigger = document.getElementById("ignite-trigger");
      this.gatePromptBtn = document.getElementById("gate-prompt-btn");
      this.nameBox = document.getElementById("name-box");
      this.visitorNameLabel = document.getElementById("visitor-name-label");
      this.visitorNameInput = document.getElementById("visitor-name-input");
      this.nameError = document.getElementById("name-error");

      // 当前打开页面的访客名字（开场输入后实时同步到信笺、祝福副标题与 noel.js 代码中）
      this.visitorName = CONFIG.recipientName || "朋友";

      this.audio = new window.WinterAudioEngine(CONFIG);

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.isMobile = this.width <= 860;

      // 相机轨道参数（全方位放大圣诞树画面占比，粒子视觉更饱满震撼）
      this.yaw = 0.15;
      this.targetYaw = 0.15;
      this.pitch = 0.07;
      this.targetPitch = 0.07;
      this.camDist = this.isMobile ? 9.35 : 8.85;
      this.targetCamDist = this.camDist;
      this.autoRotate = true;
      this.isDragging = false;

      // 生长动画进度状态
      this.hasStarted = false;
      this.growthStartTime = 0;
      this.growthComplete = false;
      this.mobileAutoCollapsed = false;
      this.starChimePlayed = false;
      this.writeChimePlayed = false;

      this.progress = {
        wind: 0,
        pine: 0,
        garland: 0,
        bulb: 0,
        ornament: 0,
        trunk: 0,
        star: 0,
        ring: 0,
        aurora: 0,
        snow: 0,
        calligraphy: 0,
        arrow: 0
      };

      // 极光闪烁星海与圣诞老人驯鹿飞掠状态
      this.skyStars2D = [];
      this.santaFlight = {
        active: false,
        progress: 0,
        duration: 12.2,
        nextTriggerAt: 0,
        passCount: 0,
        dir: 1,
        baseYRatio: 0.21,
        arcLift: 34,
        trail: []
      };
      this.initBackdropStars();

      // 树顶彩蛋变幻状态: "tree" | "to-celestial" | "celestial" | "to-tree"
      this.easterState = "tree";
      this.easterTimer = 0;
      this.morphScatter = 0;
      this.morphOrbit = 0;
      this.morphAlt = 0;
      this.letterAutoShown = false;

      // 互动挂件与屏幕投影缓存
      this.ornamentsList = Array.isArray(CONFIG.ornaments) ? CONFIG.ornaments : [];
      this.visitedOrnaments = new Set();
      this.activeOrnamentIdx = -1;
      this.hoveredOrnamentIdx = -1;
      this.hoveredTopStar = false;
      this.projectedOrnaments = [];
      this.projectedTopStar = null;

      // 花体手写笔尖飞散火花粒子
      this.calligraphySparks = [];
      this.lastCalligraphyProg = 0;
      this.calligraphyPath2DList = null;

      this.initStaticTexts();
      this.prepareCalligraphyPaths();
      this.initWebGL();
      this.buildCodeScript();
      this.bindEvents();
      this.resize();

      this.lastFrameTime = performance.now();
      requestAnimationFrame((t) => this.animate(t));
    }

    applyNameTemplate(str) {
      if (!str) return "";
      return String(str).replace(/\{name\}/g, this.visitorName);
    }

    refreshPersonalizedTexts() {
      // 1. 花体祝福下方副标题
      if (CONFIG.greeting && CONFIG.greeting.subText) {
        this.greetingSubEl.textContent = this.applyNameTemplate(CONFIG.greeting.subText);
      }

      // 2. 冬日圣诞长信中的称呼与正文段落
      const letter = (CONFIG.topStarEasterEgg && CONFIG.topStarEasterEgg.letter) || {};
      if (letter.tag) this.letterTag.textContent = this.applyNameTemplate(letter.tag);
      const rawSalutation = letter.salutation || "展信佳，{name}：";
      this.letterSalutation.textContent = rawSalutation.includes("{name}")
        ? this.applyNameTemplate(rawSalutation)
        : `展信佳，${this.visitorName}：`;

      this.letterParagraphs.innerHTML = "";
      (letter.paragraphs || []).forEach((para) => {
        const p = document.createElement("p");
        p.textContent = this.applyNameTemplate(para);
        this.letterParagraphs.appendChild(p);
      });
      this.letterClosing.textContent = this.applyNameTemplate(letter.closing || "圣诞快乐");
      this.letterSignature.textContent = this.applyNameTemplate(letter.signature || CONFIG.senderName || "");
    }

    initStaticTexts() {
      if (CONFIG.pageTitle) document.title = CONFIG.pageTitle;
      const yearEl = document.getElementById("gate-year");
      const subEl = document.getElementById("gate-subtitle");
      if (yearEl && CONFIG.yearLabel) yearEl.textContent = CONFIG.yearLabel;
      if (subEl && CONFIG.opening && CONFIG.opening.subtitle) {
        subEl.textContent = CONFIG.opening.subtitle;
      }
      if (this.gatePromptBtn && CONFIG.opening && CONFIG.opening.promptText) {
        this.gatePromptBtn.textContent = CONFIG.opening.promptText;
      }

      // 访客名字输入框初始化
      const nameCfg = CONFIG.opening && CONFIG.opening.nameInput;
      if (this.nameBox) {
        if (nameCfg && nameCfg.enabled === false) {
          this.nameBox.classList.add("is-hidden");
        } else {
          this.nameBox.classList.remove("is-hidden");
          if (nameCfg && nameCfg.label && this.visitorNameLabel) {
            this.visitorNameLabel.textContent = nameCfg.label;
          }
          if (nameCfg && nameCfg.placeholder && this.visitorNameInput) {
            this.visitorNameInput.placeholder = nameCfg.placeholder;
          }
          // 支持可选 URL 参数 ?name=xxx 预填（仍可自己修改）
          try {
            const urlName = new URLSearchParams(window.location.search).get("name");
            if (urlName && this.visitorNameInput) {
              this.visitorNameInput.value = urlName.trim().slice(0, 24);
            }
          } catch (_) {}
        }
      }

      // 暗语锁初始化
      const lock = CONFIG.opening && CONFIG.opening.passcodeLock;
      const passBox = document.getElementById("passcode-box");
      if (lock && lock.enabled && passBox) {
        passBox.classList.remove("is-hidden");
        document.getElementById("passcode-label").textContent = lock.question || "请输入专属暗语";
        const input = document.getElementById("passcode-input");
        input.placeholder = lock.placeholder || "";
      }

      // 挂件计数按钮
      this.updateTourButtonLabel();
      this.refreshPersonalizedTexts();
      this.updateMusicButtonLabel();
    }

    prepareCalligraphyPaths() {
      const mainText = (CONFIG.greeting && CONFIG.greeting.mainText) || "Merry Christmas";
      this.useVectorMerry = mainText.trim() === "Merry Christmas" && MERRY_CALLIGRAPHY_DATA && Array.isArray(MERRY_CALLIGRAPHY_DATA.glyphs);
      if (this.useVectorMerry && typeof Path2D !== "undefined") {
        this.calligraphyPath2DList = MERRY_CALLIGRAPHY_DATA.glyphs.map((g) => ({
          char: g.char,
          x: g.x,
          path: new Path2D(g.d)
        }));
      }
    }

    initWebGL() {
      const gl = this.sceneCanvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false
      });
      if (!gl) {
        console.error("WebGL unavailable");
        return;
      }
      this.gl = gl;

      const vs = this.compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
      const fs = this.compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      this.program = prog;
      gl.useProgram(prog);

      const morphShape = (CONFIG.topStarEasterEgg && CONFIG.topStarEasterEgg.morphShape) || "orbit-and-trees";
      const data = generateParticles(this.isMobile, this.ornamentsList, morphShape);
      this.particleCount = data.count;
      this.interactiveOrnaments = data.interactiveOrnaments;
      this.topStarPos = data.topStarPos;

      this.bufTree = this.createBuffer(data.treePos);
      this.bufOrbit = this.createBuffer(data.orbitPos);
      this.bufAlt = this.createBuffer(data.altPos);
      this.bufColor = this.createBuffer(data.colors);
      this.bufMeta = this.createBuffer(data.meta);

      this.attribs = {
        aTreePos: gl.getAttribLocation(prog, "aTreePos"),
        aOrbitPos: gl.getAttribLocation(prog, "aOrbitPos"),
        aAltPos: gl.getAttribLocation(prog, "aAltPos"),
        aColor: gl.getAttribLocation(prog, "aColor"),
        aMeta: gl.getAttribLocation(prog, "aMeta")
      };

      this.uniforms = {
        uViewProj: gl.getUniformLocation(prog, "uViewProj"),
        uTime: gl.getUniformLocation(prog, "uTime"),
        uDpr: gl.getUniformLocation(prog, "uDpr"),
        uCamDist: gl.getUniformLocation(prog, "uCamDist"),
        uWindProgress: gl.getUniformLocation(prog, "uWindProgress"),
        uPineProgress: gl.getUniformLocation(prog, "uPineProgress"),
        uGarlandProgress: gl.getUniformLocation(prog, "uGarlandProgress"),
        uBulbProgress: gl.getUniformLocation(prog, "uBulbProgress"),
        uOrnamentProgress: gl.getUniformLocation(prog, "uOrnamentProgress"),
        uTrunkProgress: gl.getUniformLocation(prog, "uTrunkProgress"),
        uStarProgress: gl.getUniformLocation(prog, "uStarProgress"),
        uRingProgress: gl.getUniformLocation(prog, "uRingProgress"),
        uSnowProgress: gl.getUniformLocation(prog, "uSnowProgress"),
        uMorphScatter: gl.getUniformLocation(prog, "uMorphScatter"),
        uMorphOrbit: gl.getUniformLocation(prog, "uMorphOrbit"),
        uMorphAlt: gl.getUniformLocation(prog, "uMorphAlt")
      };

      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    }

    compileShader(type, source) {
      const gl = this.gl;
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
      }
      return shader;
    }

    createBuffer(typedArray) {
      const gl = this.gl;
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, typedArray, gl.STATIC_DRAW);
      return buf;
    }

    // 构建左侧 noel.js 15 行诗意代码与卡点时间轴
    buildCodeScript() {
      const egg = CONFIG.codeEasterEgg || {};
      const varName = egg.specialConstName || "keeper";
      const recipient = this.visitorName || CONFIG.recipientName || "You";
      const commentLine = egg.comment || "// Christmas Eve";

      this.scriptLines = [
        { at: 0.2, raw: commentLine, tokens: [["tok-comment", commentLine]] },
        {
          at: 0.9,
          raw: `const ${varName} = "${recipient}";`,
          tokens: [["tok-kw", "const "], ["tok-obj", varName], ["", " = "], ["tok-str", `"${recipient}"`], ["", ";"]]
        },
        {
          at: 1.6,
          raw: `const tree = new Pine(${varName});`,
          tokens: [["tok-kw", "const "], ["tok-obj", "tree"], ["", " = "], ["tok-kw", "new "], ["tok-fn", "Pine"], ["", `(${varName});`]]
        },
        { at: 2.1, raw: "", tokens: [] },
        {
          at: 2.3,
          raw: "const wind = dust.drift();",
          tokens: [["tok-kw", "const "], ["tok-obj", "wind"], ["", " = "], ["tok-obj", "dust."], ["tok-fn", "drift"], ["", "();"]]
        },
        {
          at: 3.0,
          raw: "await wind.rise();",
          tokens: [["tok-kw", "await "], ["tok-obj", "wind."], ["tok-fn", "rise"], ["", "();"]]
        },
        {
          at: 5.2,
          raw: "emerald.grow(tree);",
          tokens: [["tok-obj", "emerald."], ["tok-fn", "grow"], ["", "(tree);"]]
        },
        {
          at: 7.6,
          raw: "gold.weave(garland);",
          tokens: [["tok-obj", "gold."], ["tok-fn", "weave"], ["", "(garland);"]]
        },
        { at: 9.0, raw: "", tokens: [] },
        {
          at: 9.2,
          raw: "amber.light(bulbs);",
          tokens: [["tok-obj", "amber."], ["tok-fn", "light"], ["", "(bulbs);"]]
        },
        {
          at: 10.5,
          raw: "ruby.hang(ornaments);",
          tokens: [["tok-obj", "ruby."], ["tok-fn", "hang"], ["", "(ornaments);"]]
        },
        {
          at: 11.8,
          raw: "cedar.grow(trunk);",
          tokens: [["tok-obj", "cedar."], ["tok-fn", "grow"], ["", "(trunk);"]]
        },
        {
          at: 13.0,
          raw: "tree.top = star();",
          tokens: [["tok-obj", "tree.top"], ["", " = "], ["tok-fn", "star"], ["", "();"]]
        },
        {
          at: 14.4,
          raw: "sky.wake(aurora, snow);",
          tokens: [["tok-obj", "sky."], ["tok-fn", "wake"], ["", "(aurora, snow);"]]
        },
        {
          at: 15.8,
          raw: "dust.write(greeting);",
          tokens: [["tok-obj", "dust."], ["tok-fn", "write"], ["", "(greeting);"]]
        }
      ];

      this.codeLinesEl.innerHTML = "";
      this.codeDomRows = this.scriptLines.map((line, idx) => {
        const row = document.createElement("div");
        row.className = "code-line";

        const ln = document.createElement("span");
        ln.className = "code-ln";
        ln.textContent = String(idx + 1).padStart(2, "0");

        const content = document.createElement("span");
        content.className = "code-content";

        row.appendChild(ln);
        row.appendChild(content);
        this.codeLinesEl.appendChild(row);

        return {
          row,
          content,
          raw: line.raw,
          tokens: line.tokens,
          at: line.at,
          typedLen: -1,
          completed: false
        };
      });
    }

    renderSyntaxSubstring(tokens, maxChars, showCursor) {
      let remaining = maxChars;
      let html = "";
      for (let i = 0; i < tokens.length; i++) {
        if (remaining <= 0) break;
        const [cls, text] = tokens[i];
        const slice = text.slice(0, remaining);
        remaining -= slice.length;
        const escaped = slice
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
        html += cls ? `<span class="${cls}">${escaped}</span>` : escaped;
      }
      if (showCursor) {
        html += `<span class="typing-cursor"></span>`;
      }
      return html;
    }

    updateCodeTyping(elapsed) {
      let activeIdx = -1;
      for (let i = 0; i < this.codeDomRows.length; i++) {
        if (elapsed >= this.codeDomRows[i].at) activeIdx = i;
      }

      for (let i = 0; i < this.codeDomRows.length; i++) {
        const item = this.codeDomRows[i];
        if (elapsed < item.at) continue;

        if (!item.row.classList.contains("is-visible")) {
          item.row.classList.add("is-visible");
        }

        const totalChars = item.raw.length;
        const charSpeed = 34; // 每秒打字字符数
        const charsNow = Math.min(totalChars, Math.floor((elapsed - item.at) * charSpeed));
        const isCurrentLine = i === activeIdx && elapsed < 18.2;

        if (charsNow !== item.typedLen || item.hadCursor !== isCurrentLine) {
          item.typedLen = charsNow;
          item.hadCursor = isCurrentLine;
          item.content.innerHTML = this.renderSyntaxSubstring(item.tokens, charsNow, isCurrentLine);
        }
      }
    }

    // 点亮进入体验
    igniteExperience() {
      if (this.hasStarted) return;

      // 1. 校验访客名字输入
      const nameCfg = CONFIG.opening && CONFIG.opening.nameInput;
      if (!nameCfg || nameCfg.enabled !== false) {
        const enteredName = this.visitorNameInput ? (this.visitorNameInput.value || "").trim() : "";
        if (!enteredName) {
          if (this.nameError) {
            this.nameError.textContent = (nameCfg && nameCfg.emptyTip) || "请先写下你的名字吧";
          }
          if (this.visitorNameInput) {
            this.visitorNameInput.classList.remove("is-shake");
            void this.visitorNameInput.offsetWidth;
            this.visitorNameInput.classList.add("is-shake");
            this.visitorNameInput.focus();
          }
          return;
        }
        this.visitorName = enteredName;
        if (this.nameError) this.nameError.textContent = "";
        if (this.visitorNameInput) this.visitorNameInput.blur();
      }

      // 2. 校验可选暗语锁
      const lock = CONFIG.opening && CONFIG.opening.passcodeLock;
      if (lock && lock.enabled) {
        const input = document.getElementById("passcode-input");
        const err = document.getElementById("passcode-error");
        const val = (input.value || "").trim();
        if (val !== String(lock.passcode || "").trim()) {
          err.textContent = lock.errorTip || "暗语不对，再试一次吧";
          input.focus();
          return;
        }
        err.textContent = "";
        input.blur();
      }

      // 3. 将访客输入的名字同步到信笺、祝福副标题与代码变量中
      this.refreshPersonalizedTexts();

      this.hasStarted = true;
      this.openingGate.classList.add("is-dismissed");
      this.codePanel.classList.remove("is-hidden");
      this.topControls.classList.remove("is-hidden");

      this.audio.start();
      this.updateMusicButtonLabel();
      this.startGrowthSequence();
    }

    startGrowthSequence() {
      this.growthStartTime = performance.now();
      this.growthComplete = false;
      this.mobileAutoCollapsed = false;
      this.starChimePlayed = false;
      this.writeChimePlayed = false;
      this.lastCalligraphyProg = 0;
      this.calligraphySparks = [];
      this.santaFlight.active = false;
      this.santaFlight.trail = [];
      this.santaFlight.passCount = 0;
      this.santaFlight.nextTriggerAt = 0;

      this.easterState = "tree";
      this.morphScatter = 0;
      this.morphOrbit = 0;
      this.morphAlt = 0;

      this.closeOrnamentCard();
      this.letterBackdrop.classList.add("is-hidden");
      this.reopenLetterBtn.classList.add("is-hidden");
      this.reformTreeBtn.classList.add("is-hidden");
      this.greetingSubEl.classList.add("is-hidden");
      this.bottomHud.classList.add("is-hidden");
      this.skyBackdrop.classList.remove("is-awake");
      this.codePanel.classList.remove("is-collapsed");
      this.codeToggleLabel.textContent = "收起";

      this.buildCodeScript();
    }

    updateGrowthTimeline(now) {
      if (!this.hasStarted) return;
      const e = (now - this.growthStartTime) / 1000;

      this.updateCodeTyping(e);

      this.progress.wind = smoothstep(2.2, 5.3, e);
      this.progress.pine = smoothstep(5.1, 7.8, e);
      this.progress.garland = smoothstep(7.6, 9.3, e);
      this.progress.bulb = smoothstep(9.2, 10.6, e);
      this.progress.ornament = smoothstep(10.5, 11.9, e);
      this.progress.trunk = smoothstep(11.8, 13.0, e);
      this.progress.star = smoothstep(13.0, 14.3, e);
      this.progress.ring = clamp((e - 13.0) / 2.2, 0, 1);
      this.progress.aurora = smoothstep(14.3, 16.8, e);
      this.progress.snow = smoothstep(14.4, 16.4, e);
      this.progress.calligraphy = smoothstep(15.8, 18.2, e);
      this.progress.arrow = smoothstep(13.8, 15.0, e);

      // 极光亮起时首次召唤圣诞老人驾着驯鹿从远空隐约掠过
      const skyMagic = CONFIG.skyMagic || {};
      if (skyMagic.santaEnabled !== false && e >= 15.0 && this.santaFlight.passCount === 0 && !this.santaFlight.active) {
        this.launchSantaFlight(now / 1000);
      }

      if (e >= 13.05 && !this.starChimePlayed) {
        this.starChimePlayed = true;
        this.audio.playOrnamentChime(3);
      }

      if (e >= 14.4 && !this.skyBackdrop.classList.contains("is-awake")) {
        this.skyBackdrop.classList.add("is-awake");
      }

      if (e >= 15.85 && !this.writeChimePlayed) {
        this.writeChimePlayed = true;
        this.audio.playSparkleWrite();
      }

      if (e >= 17.6 && !this.growthComplete) {
        this.growthComplete = true;
        if (CONFIG.greeting && CONFIG.greeting.subText) {
          this.greetingSubEl.classList.remove("is-hidden");
        }
        this.bottomHud.classList.remove("is-hidden");
      }

      // 手机竖屏生长完毕后，自动将代码框收折为轻巧胶囊，腾出视野旋转点按圣诞树
      if (this.isMobile && e >= 19.6 && !this.mobileAutoCollapsed) {
        this.mobileAutoCollapsed = true;
        this.codePanel.classList.add("is-collapsed");
        this.codeToggleLabel.textContent = "展开";
      }
    }

    // ==================== 树顶五角星点击彩蛋控制 ====================
    triggerTopStarEasterEgg() {
      if (!this.growthComplete) return;
      if (this.easterState === "to-celestial" || this.easterState === "celestial") {
        this.openLetterModal();
        return;
      }

      this.closeOrnamentCard();
      this.audio.playStarBurst();
      this.easterState = "to-celestial";
      this.easterTimer = 0;
      this.letterAutoShown = false;
      this.autoRotate = true;
    }

    reformBackToTree() {
      this.letterBackdrop.classList.add("is-hidden");
      this.reopenLetterBtn.classList.add("is-hidden");
      this.reformTreeBtn.classList.add("is-hidden");
      if (this.easterState === "tree") return;

      this.audio.playSparkleWrite();
      this.easterState = "to-tree";
      this.easterTimer = 0;
    }

    openLetterModal() {
      this.letterBackdrop.classList.remove("is-hidden");
      this.reopenLetterBtn.classList.add("is-hidden");
      this.reformTreeBtn.classList.add("is-hidden");
    }

    peekCelestialScene() {
      // 暂时收起信纸，让对方自由拖动欣赏 3D 星环星轨与迷你圣诞树阵
      this.letterBackdrop.classList.add("is-hidden");
      this.reopenLetterBtn.classList.remove("is-hidden");
      this.reformTreeBtn.classList.remove("is-hidden");
    }

    updateEasterMorph(dt) {
      if (this.easterState === "tree") {
        this.morphScatter = 0;
        this.morphOrbit = 0;
        this.morphAlt = 0;
        return;
      }

      this.easterTimer += dt;
      const t = this.easterTimer;

      if (this.easterState === "to-celestial") {
        // 0..1.1s 化作漫天星尘散开 -> 1.1..2.6s 凝聚为星环星轨 -> 2.6..4.5s 幻化迷你发光树阵 -> 4.3s 展开来信
        this.morphScatter = Math.sin(clamp(t / 1.8, 0, 1) * Math.PI) * 0.85;
        this.morphOrbit = smoothstep(0.35, 2.2, t);
        this.morphAlt = smoothstep(2.4, 4.3, t);

        if (t >= 4.2 && !this.letterAutoShown) {
          this.letterAutoShown = true;
          this.openLetterModal();
        }
        if (t >= 4.6) {
          this.easterState = "celestial";
          this.easterTimer = 0;
        }
      } else if (this.easterState === "celestial") {
        // 在星环星轨与迷你树阵之间温柔呼吸流转
        this.morphScatter = 0.04 * Math.sin(t * 0.8);
        this.morphOrbit = 1.0;
        this.morphAlt = 0.5 + 0.5 * Math.cos(t * 0.42);
      } else if (this.easterState === "to-tree") {
        const back = smoothstep(0, 1.8, t);
        this.morphScatter = Math.sin(back * Math.PI) * 0.45;
        this.morphOrbit = 1.0 - back;
        this.morphAlt = (1.0 - back) * 0.5;
        if (t >= 1.85) {
          this.easterState = "tree";
          this.morphScatter = 0;
          this.morphOrbit = 0;
          this.morphAlt = 0;
        }
      }
    }

    // ==================== 挂件回忆卡片逻辑 ====================
    openOrnamentByIndex(idx) {
      if (!this.ornamentsList.length || !this.growthComplete) return;
      if (this.easterState !== "tree") return;

      const count = this.ornamentsList.length;
      const safeIdx = ((idx % count) + count) % count;
      this.activeOrnamentIdx = safeIdx;
      this.visitedOrnaments.add(safeIdx);
      this.updateTourButtonLabel();

      const item = this.ornamentsList[safeIdx];
      const ornament3d = this.interactiveOrnaments[safeIdx];

      // 自动温柔旋转圣诞树，使当前选中的发光挂件转到正前方视野
      if (ornament3d) {
        const desiredYaw = Math.PI / 2 - ornament3d.theta;
        // 取最短角度差平滑旋转
        const diff = Math.atan2(Math.sin(desiredYaw - this.targetYaw), Math.cos(desiredYaw - this.targetYaw));
        this.targetYaw = this.targetYaw + diff;
        this.autoRotate = false;
      }

      this.audio.playOrnamentChime(safeIdx);

      this.cardDate.textContent = this.applyNameTemplate(item.date || "Winter Memory");
      this.cardIndex.textContent = `${safeIdx + 1} / ${count}`;
      this.cardTitle.textContent = this.applyNameTemplate(item.title || "");
      this.cardText.textContent = this.applyNameTemplate(item.text || "");

      const imgPath = (item.image || "").trim();
      if (imgPath) {
        this.cardImage.src = imgPath;
        this.cardImageWrap.classList.remove("is-hidden");
      } else {
        this.cardImage.removeAttribute("src");
        this.cardImageWrap.classList.add("is-hidden");
      }

      this.ornamentCard.classList.remove("is-hidden");
    }

    closeOrnamentCard() {
      this.activeOrnamentIdx = -1;
      this.ornamentCard.classList.add("is-hidden");
      this.autoRotate = true;
    }

    updateTourButtonLabel() {
      const total = this.ornamentsList.length;
      if (total === 0) {
        this.tourOrnamentBtn.classList.add("is-hidden");
        return;
      }
      const visited = this.visitedOrnaments.size;
      if (visited >= total) {
        this.tourOrnamentText.textContent = `已点亮全部悄悄话 (${total}/${total})`;
      } else {
        this.tourOrnamentText.textContent = `点亮枝头悄悄话 (${visited}/${total})`;
      }
    }

    updateMusicButtonLabel() {
      this.musicBtn.textContent = this.audio.enabled ? "音乐: 开" : "音乐: 关";
    }

    // ==================== 事件绑定（触屏单指旋转、双指缩放、点按拾取） ====================
    bindEvents() {
      window.addEventListener("resize", () => this.resize());

      // 第一屏点亮触发与回车提交名字
      const tryIgnite = () => this.igniteExperience();
      this.igniteTrigger.addEventListener("click", tryIgnite);
      this.gatePromptBtn.addEventListener("click", tryIgnite);

      if (this.visitorNameInput) {
        this.visitorNameInput.addEventListener("input", () => {
          if (this.nameError && this.nameError.textContent) {
            this.nameError.textContent = "";
          }
        });
        this.visitorNameInput.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") {
            ev.preventDefault();
            tryIgnite();
          }
        });
      }

      const passSubmit = document.getElementById("passcode-submit");
      const passInput = document.getElementById("passcode-input");
      if (passSubmit) passSubmit.addEventListener("click", tryIgnite);
      if (passInput) {
        passInput.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter") tryIgnite();
        });
      }

      // 代码面板展开/折叠
      this.codeHeader.addEventListener("click", () => {
        const collapsed = this.codePanel.classList.toggle("is-collapsed");
        this.codeToggleLabel.textContent = collapsed ? "展开" : "收起";
      });

      // 右上角开关
      this.musicBtn.addEventListener("click", () => {
        this.audio.toggle();
        this.updateMusicButtonLabel();
      });

      this.replayBtn.addEventListener("click", () => {
        this.startGrowthSequence();
      });

      // 底部按钮
      this.tourOrnamentBtn.addEventListener("click", () => {
        const nextIdx = this.activeOrnamentIdx >= 0 ? this.activeOrnamentIdx + 1 : this.visitedOrnaments.size;
        this.openOrnamentByIndex(nextIdx);
      });

      this.reopenLetterBtn.addEventListener("click", () => this.openLetterModal());
      this.reformTreeBtn.addEventListener("click", () => this.reformBackToTree());

      // 挂件卡片内部导航
      this.cardCloseBtn.addEventListener("click", () => this.closeOrnamentCard());
      this.cardPrevBtn.addEventListener("click", () => this.openOrnamentByIndex(this.activeOrnamentIdx - 1));
      this.cardNextBtn.addEventListener("click", () => this.openOrnamentByIndex(this.activeOrnamentIdx + 1));

      // 圣诞长信按钮
      this.letterPeekBtn.addEventListener("click", () => this.peekCelestialScene());
      this.letterCloseBtn.addEventListener("click", () => this.reformBackToTree());

      // 鼠标拖拽旋转、滚轮缩放与悬停检测
      let downX = 0, downY = 0, downTime = 0;
      let lastX = 0, lastY = 0;

      this.sceneCanvas.addEventListener("mousedown", (e) => {
        this.isDragging = true;
        downX = lastX = e.clientX;
        downY = lastY = e.clientY;
        downTime = performance.now();
      });

      window.addEventListener("mousemove", (e) => {
        if (this.isDragging) {
          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          this.targetYaw -= dx * 0.0065;
          this.targetPitch = clamp(this.targetPitch + dy * 0.0045, -0.35, 0.55);
          if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) {
            this.gestureHint.style.opacity = "0.28";
          }
        } else {
          this.updateHoverHitTest(e.clientX, e.clientY);
        }
      });

      window.addEventListener("mouseup", (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
        const dt = performance.now() - downTime;
        if (moveDist < 8 && dt < 450) {
          this.handleCanvasTap(e.clientX, e.clientY, 28);
        }
      });

      this.sceneCanvas.addEventListener("wheel", (e) => {
        e.preventDefault();
        this.targetCamDist = clamp(this.targetCamDist + e.deltaY * 0.0065, 4.6, 16.5);
      }, { passive: false });

      // 手机端单指旋转 + 双指捏合缩放 + 轻触拾取
      let touchStartDist = 0;
      let touchStartCamDist = this.camDist;
      let touchMoved = false;

      this.sceneCanvas.addEventListener("touchstart", (e) => {
        if (e.touches.length === 1) {
          this.isDragging = true;
          touchMoved = false;
          downX = lastX = e.touches[0].clientX;
          downY = lastY = e.touches[0].clientY;
          downTime = performance.now();
        } else if (e.touches.length === 2) {
          this.isDragging = false;
          touchMoved = true;
          touchStartDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          touchStartCamDist = this.targetCamDist;
        }
      }, { passive: true });

      this.sceneCanvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        if (e.touches.length === 1 && this.isDragging) {
          const x = e.touches[0].clientX;
          const y = e.touches[0].clientY;
          const dx = x - lastX;
          const dy = y - lastY;
          lastX = x;
          lastY = y;
          if (Math.hypot(x - downX, y - downY) > 9) {
            touchMoved = true;
            this.gestureHint.style.opacity = "0.28";
          }
          this.targetYaw -= dx * 0.008;
          this.targetPitch = clamp(this.targetPitch + dy * 0.0055, -0.35, 0.55);
        } else if (e.touches.length === 2 && touchStartDist > 10) {
          const curDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          const scale = touchStartDist / Math.max(20, curDist);
          this.targetCamDist = clamp(touchStartCamDist * scale, 5.0, 16.5);
        }
      }, { passive: false });

      this.sceneCanvas.addEventListener("touchend", (e) => {
        this.isDragging = false;
        if (!touchMoved && e.changedTouches.length === 1 && performance.now() - downTime < 480) {
          const t = e.changedTouches[0];
          this.handleCanvasTap(t.clientX, t.clientY, 38);
        }
      });
    }

    updateHoverHitTest(x, y) {
      if (!this.growthComplete) {
        this.hoveredOrnamentIdx = -1;
        this.hoveredTopStar = false;
        this.sceneCanvas.style.cursor = "grab";
        return;
      }

      if (this.easterState === "tree" && this.projectedTopStar) {
        const dStar = Math.hypot(x - this.projectedTopStar.x, y - this.projectedTopStar.y);
        if (dStar <= 30) {
          this.hoveredTopStar = true;
          this.hoveredOrnamentIdx = -1;
          this.sceneCanvas.style.cursor = "pointer";
          return;
        }
      }
      this.hoveredTopStar = false;

      let bestIdx = -1;
      let bestDist = 26;
      if (this.easterState === "tree") {
        for (let i = 0; i < this.projectedOrnaments.length; i++) {
          const p = this.projectedOrnaments[i];
          if (!p) continue;
          const d = Math.hypot(x - p.x, y - p.y);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = p.index;
          }
        }
      }

      this.hoveredOrnamentIdx = bestIdx;
      this.sceneCanvas.style.cursor = bestIdx >= 0 ? "pointer" : "grab";
    }

    handleCanvasTap(x, y, hitRadius) {
      if (!this.growthComplete) return;

      // 1. 优先检测树顶星彩蛋点击（包含手绘小箭头文字附近区域）
      if (this.easterState === "tree" && this.projectedTopStar) {
        const dStar = Math.hypot(x - this.projectedTopStar.x, y - this.projectedTopStar.y);
        const dArrowTip = Math.hypot(x - (this.projectedTopStar.x + 56), y - (this.projectedTopStar.y + 18));
        if (dStar <= hitRadius * 1.15 || dArrowTip <= hitRadius * 0.9) {
          this.triggerTopStarEasterEgg();
          return;
        }
      }

      // 2. 检测树上发光挂件点按
      if (this.easterState === "tree") {
        let bestIdx = -1;
        let bestDist = hitRadius;
        for (let i = 0; i < this.projectedOrnaments.length; i++) {
          const p = this.projectedOrnaments[i];
          if (!p) continue;
          const d = Math.hypot(x - p.x, y - p.y);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = p.index;
          }
        }
        if (bestIdx >= 0) {
          this.openOrnamentByIndex(bestIdx);
          return;
        }
      }

      // 点按空白处可轻轻收起当前挂件卡片
      if (this.activeOrnamentIdx >= 0) {
        this.closeOrnamentCard();
      }
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      const wasMobile = this.isMobile;
      this.isMobile = this.width <= 860;

      if (wasMobile !== this.isMobile && !this.isDragging) {
        this.targetCamDist = this.isMobile ? 9.35 : 8.85;
      }

      if (this.auroraCanvas) {
        // 极光画布使用适度分辨率渲染，天然柔和丝滑且省电高速
        const auroraScale = Math.min(this.dpr, 1.5);
        this.auroraCanvas.width = Math.floor(this.width * auroraScale);
        this.auroraCanvas.height = Math.floor(this.height * auroraScale);
        this.auroraScale = auroraScale;
      }
      this.sceneCanvas.width = Math.floor(this.width * this.dpr);
      this.sceneCanvas.height = Math.floor(this.height * this.dpr);
      this.overlayCanvas.width = Math.floor(this.width * this.dpr);
      this.overlayCanvas.height = Math.floor(this.height * this.dpr);

      if (this.gl) {
        this.gl.viewport(0, 0, this.sceneCanvas.width, this.sceneCanvas.height);
      }
    }

    initBackdropStars() {
      const rand = mulberry32(991225);
      this.skyStars2D = [];
      for (let i = 0; i < 210; i++) {
        const tintRoll = rand();
        let color = "248, 251, 255";
        if (tintRoll > 0.72) color = "255, 232, 175";      // 暖香槟星光
        else if (tintRoll > 0.44) color = "186, 232, 255"; // 冰蓝星光
        else if (tintRoll > 0.26) color = "238, 198, 255"; // 星云淡紫星点

        this.skyStars2D.push({
          u: rand(),
          v: Math.pow(rand(), 1.15) * 0.78,
          r: 0.55 + Math.pow(rand(), 2.1) * 1.95,
          speed: 1.4 + rand() * 3.4,
          phase: rand() * Math.PI * 2,
          glint: rand() > 0.84,
          color
        });
      }
    }

    launchSantaFlight(timeSec) {
      const sf = this.santaFlight;
      sf.active = true;
      sf.progress = 0;
      sf.passCount += 1;
      // 交替从左向右或从右向左在远空极光深处掠过
      sf.dir = sf.passCount % 2 === 1 ? 1 : -1;
      sf.baseYRatio = this.isMobile
        ? (sf.passCount % 2 === 1 ? 0.215 : 0.255)
        : (sf.passCount % 2 === 1 ? 0.195 : 0.245);
      sf.arcLift = this.isMobile ? 26 : 38;
      sf.duration = this.isMobile ? 11.2 : 12.8;
    }

    updateSantaFlight(dt, timeSec) {
      const skyMagic = CONFIG.skyMagic || {};
      if (skyMagic.santaEnabled === false || !this.hasStarted) return;

      const sf = this.santaFlight;
      const interval = Math.max(10, Number(skyMagic.santaIntervalSeconds) || 22);

      if (!sf.active && sf.passCount > 0 && timeSec >= sf.nextTriggerAt) {
        this.launchSantaFlight(timeSec);
      }

      if (sf.active) {
        sf.progress += dt / sf.duration;
        if (sf.progress >= 1.0) {
          sf.active = false;
          sf.nextTriggerAt = timeSec + interval;
        }
      }

      // 更新驯鹿雪橇身后飘落的细碎金星拖尾
      for (let i = sf.trail.length - 1; i >= 0; i--) {
        const p = sf.trail[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt * 0.42;
        if (p.life <= 0) {
          sf.trail.splice(i, 1);
        }
      }
    }

    renderAuroraBackdrop(timeSec, dt) {
      const ctx = this.auroraCtx;
      if (!ctx) return;

      const w = this.width;
      const h = this.height;
      const scale = this.auroraScale || 1;
      const skyMagic = CONFIG.skyMagic || {};
      const auroraAmt = skyMagic.auroraEnabled === false ? 0 : this.progress.aurora;

      ctx.save();
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1. 漫天点点闪亮呼吸星海（含四角星芒闪烁）
      const starBoost = 0.55 + 0.45 * auroraAmt;
      for (let i = 0; i < this.skyStars2D.length; i++) {
        const st = this.skyStars2D[i];
        const sx = st.u * w;
        const sy = st.v * h;
        const wave = 0.5 + 0.5 * Math.sin(timeSec * st.speed + st.phase);
        const tw = 0.16 + 0.84 * Math.pow(wave, 2.1);
        const alpha = tw * starBoost;

        ctx.fillStyle = `rgba(${st.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, st.r * (0.85 + 0.25 * wave), 0, Math.PI * 2);
        ctx.fill();

        if (st.glint && wave > 0.72) {
          const flareAlpha = ((wave - 0.72) / 0.28) * 0.65 * starBoost;
          const arm = (st.r * 3.8 + 2.4) * wave;
          ctx.strokeStyle = `rgba(${st.color}, ${flareAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }

      // 2. 梦幻多彩极光光幕（青绿翠色基底 + 冰蓝过渡 + 淡淡星云紫粉高空晕染）
      if (auroraAmt > 0.005) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // 柔和星云紫粉与青绿远景底霞
        const nebulaGrad = ctx.createRadialGradient(
          w * (0.5 + Math.sin(timeSec * 0.12) * 0.08),
          h * 0.26,
          10,
          w * 0.5,
          h * 0.3,
          Math.max(w, h) * 0.58
        );
        nebulaGrad.addColorStop(0, `rgba(176, 98, 238, ${(0.11 * auroraAmt).toFixed(3)})`);
        nebulaGrad.addColorStop(0.45, `rgba(42, 206, 172, ${(0.09 * auroraAmt).toFixed(3)})`);
        nebulaGrad.addColorStop(1, "rgba(10, 20, 35, 0)");
        ctx.fillStyle = nebulaGrad;
        ctx.fillRect(0, 0, w, h * 0.78);

        // 三道错落流动的垂直极光绸带（还原极光竖向光束褶皱感）
        const ribbons = [
          { yBase: 0.34, amp1: 30, amp2: 16, height: h * 0.34, speed: 0.34, phase: 0.0, hueShift: 0 },
          { yBase: 0.27, amp1: 24, amp2: 18, height: h * 0.3, speed: -0.26, phase: 2.1, hueShift: 1 },
          { yBase: 0.40, amp1: 20, amp2: 12, height: h * 0.26, speed: 0.42, phase: 4.2, hueShift: 2 }
        ];

        const cols = this.isMobile ? 48 : 76;
        const colW = w / cols;

        for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
          const rb = ribbons[rIdx];
          for (let c = -1; c <= cols; c++) {
            const u = c / cols;
            const x = u * w;
            // 横向边缘自然渐隐
            const edgeFade = Math.sin(clamp(u, 0, 1) * Math.PI);
            if (edgeFade <= 0.02) continue;

            const waveY =
              Math.sin(u * 5.2 + timeSec * rb.speed + rb.phase) * rb.amp1 +
              Math.cos(u * 9.4 - timeSec * rb.speed * 0.7 + rb.phase) * rb.amp2;

            // 极光褶皱明暗律动
            const fold =
              0.5 +
              0.5 *
                Math.sin(
                  u * 16.0 -
                    timeSec * (0.65 + rIdx * 0.18) +
                    Math.sin(u * 6.0 + timeSec * 0.25) * 2.2 +
                    rb.phase
                );
            const rayIntensity = (0.22 + 0.78 * Math.pow(fold, 1.75)) * edgeFade * auroraAmt;
            if (rayIntensity < 0.02) continue;

            const bottomY = h * rb.yBase + waveY + rb.height * 0.36;
            const topY = bottomY - rb.height * (0.72 + 0.38 * fold);

            const grad = ctx.createLinearGradient(x, bottomY, x, topY);
            if (rb.hueShift === 0) {
              // 主光幕：底部鲜亮极光翡翠绿 -> 中段冰青色 -> 顶部浪漫星云紫粉
              grad.addColorStop(0.0, "rgba(36, 238, 158, 0)");
              grad.addColorStop(0.18, `rgba(46, 238, 162, ${(0.24 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(0.46, `rgba(56, 204, 218, ${(0.18 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(0.78, `rgba(188, 108, 242, ${(0.14 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(1.0, "rgba(232, 126, 204, 0)");
            } else if (rb.hueShift === 1) {
              // 高空光幕：梦幻星云紫粉与柔玫光晕
              grad.addColorStop(0.0, "rgba(68, 216, 196, 0)");
              grad.addColorStop(0.24, `rgba(74, 214, 208, ${(0.16 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(0.62, `rgba(198, 112, 246, ${(0.18 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(0.88, `rgba(244, 138, 198, ${(0.11 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(1.0, "rgba(244, 138, 198, 0)");
            } else {
              // 低空薄雾光幕：通透青翠极光
              grad.addColorStop(0.0, "rgba(42, 232, 152, 0)");
              grad.addColorStop(0.22, `rgba(52, 236, 164, ${(0.19 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(0.65, `rgba(88, 188, 232, ${(0.12 * rayIntensity).toFixed(3)})`);
              grad.addColorStop(1.0, "rgba(148, 118, 236, 0)");
            }

            ctx.fillStyle = grad;
            ctx.fillRect(x - colW * 0.9, topY, colW * 1.85, bottomY - topY);
          }
        }
        ctx.restore();
      }

      // 3. 隐隐约约的圣诞老人驾着驯鹿掠过极光夜空 + 星尘拖尾
      this.updateSantaFlight(dt, timeSec);
      this.renderSantaAndTrail(ctx, w, h, timeSec);

      ctx.restore();
    }

    renderSantaAndTrail(ctx, w, h, timeSec) {
      const sf = this.santaFlight;
      if (!sf.active && sf.trail.length === 0) return;

      // 先绘制身后渐渐消散的金色星尘轨迹
      if (sf.trail.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < sf.trail.length; i++) {
          const p = sf.trail[i];
          const tw = 0.45 + 0.55 * Math.sin(timeSec * 8.0 + p.seed * 20.0);
          const a = clamp(p.life, 0, 1) * tw * 0.58;
          ctx.fillStyle = p.warm
            ? `rgba(255, 230, 162, ${a.toFixed(3)})`
            : `rgba(182, 244, 226, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * clamp(p.life + 0.2, 0.3, 1.0), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!sf.active) return;

      const t = clamp(sf.progress, 0, 1);
      // 柔和的云雾淡入与淡出（0~20% 渐显，80~100% 渐隐，保持“隐隐约约”的梦幻偶遇感）
      const mistEnvelope = smoothstep(0.0, 0.2, t) * (1.0 - smoothstep(0.78, 1.0, t));
      if (mistEnvelope <= 0.005) return;

      const margin = this.isMobile ? 90 : 150;
      const startX = sf.dir > 0 ? -margin : w + margin;
      const endX = sf.dir > 0 ? w + margin : -margin;
      const curX = lerp(startX, endX, t);
      const nextT = clamp(t + 0.01, 0, 1);
      const nextX = lerp(startX, endX, nextT);

      const arcY = (u) =>
        h * sf.baseYRatio - Math.sin(u * Math.PI) * sf.arcLift + Math.sin(u * Math.PI * 3.0) * 5.5;
      const curY = arcY(t);
      const nextY = arcY(nextT);

      // 计算行进切线仰角
      const dx = (nextX - curX) * sf.dir;
      const dy = nextY - curY;
      const pitchAngle = Math.atan2(dy, Math.max(1e-3, Math.abs(dx))) * 0.85;

      const teamScale = this.isMobile ? 0.64 : 0.88;
      // 整体保持朦胧月光微透质感（约 0.38 最大不透明度，若隐若现不喧宾夺主）
      const silhouetteAlpha = 0.39 * mistEnvelope;

      // 生成飘散星尘尾迹
      if (Math.random() < 0.85) {
        const rearOffset = -46 * teamScale * sf.dir;
        for (let k = 0; k < 2; k++) {
          sf.trail.push({
            x: curX + rearOffset + (Math.random() - 0.5) * 28 * teamScale,
            y: curY + (Math.random() - 0.5) * 10 * teamScale + 4,
            vx: -sf.dir * (6 + Math.random() * 12),
            vy: 4 + Math.random() * 9,
            life: 0.75 + Math.random() * 0.55,
            size: 0.9 + Math.random() * 1.6,
            seed: Math.random(),
            warm: Math.random() > 0.28
          });
        }
      }

      ctx.save();
      ctx.translate(curX, curY);
      ctx.scale(sf.dir * teamScale, teamScale);
      ctx.rotate(pitchAngle);

      // 朦胧月白星辉外发光包裹剪影
      const silColor = `rgba(224, 238, 250, ${silhouetteAlpha.toFixed(3)})`;
      ctx.fillStyle = silColor;
      ctx.strokeStyle = `rgba(245, 234, 202, ${(silhouetteAlpha * 0.88).toFixed(3)})`;
      ctx.shadowColor = `rgba(255, 226, 168, ${(silhouetteAlpha * 1.25).toFixed(3)})`;
      ctx.shadowBlur = 12;

      // 1) 绘制古典雪橇与圣诞老人微光剪影 (位于 x = -42)
      ctx.save();
      ctx.translate(-42, 2);

      // 雪橇弧形滑撬底座（前端优雅卷曲）
      ctx.lineWidth = 1.35;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-18, 9);
      ctx.lineTo(12, 9);
      ctx.bezierCurveTo(19, 9, 22, 4, 19, 1);
      ctx.bezierCurveTo(17, -1, 14, 1, 15, 3.5);
      ctx.stroke();
      // 滑撬支架
      ctx.beginPath();
      ctx.moveTo(-10, 9); ctx.lineTo(-10, 4);
      ctx.moveTo(5, 9); ctx.lineTo(5, 4);
      ctx.stroke();

      // 雪橇船身
      ctx.beginPath();
      ctx.moveTo(-17, 4.5);
      ctx.bezierCurveTo(-19, -2, -15, -6.5, -10, -5);
      ctx.lineTo(4, -2);
      ctx.bezierCurveTo(9, -2, 12, -5, 14, -6.5);
      ctx.bezierCurveTo(15, -1, 12, 4.5, 7, 4.5);
      ctx.closePath();
      ctx.fill();

      // 后座鼓鼓的礼物袋
      ctx.beginPath();
      ctx.arc(-10.5, -6.8, 4.8, 0, Math.PI * 2);
      ctx.fill();

      // 圣诞老人剪影（微倾身躯 + 圣诞帽）
      ctx.beginPath();
      ctx.ellipse(-1.5, -6.2, 4.4, 5.2, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-0.5, -12.2, 2.7, 0, Math.PI * 2);
      ctx.fill();
      // 垂落的圣诞帽尖与绒球
      ctx.beginPath();
      ctx.moveTo(-2.8, -13.2);
      ctx.quadraticCurveTo(-5.5, -16.5, -8.2, -13.5);
      ctx.lineTo(-1.2, -14.2);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-8.6, -13.2, 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2) 绘制三只轻盈踏空奔跑的驯鹿 (x = -4, +24, +52)
      const deerPositions = [-4, 24, 52];
      const reinPoints = [[-40, -5]];

      for (let d = 0; d < deerPositions.length; d++) {
        const dxPos = deerPositions[d];
        const gaitPhase = timeSec * 7.2 + d * 1.45;
        const boundY = Math.sin(gaitPhase) * 2.1 - d * 0.7;
        const bodyTilt = Math.cos(gaitPhase) * 0.09;

        reinPoints.push([dxPos + 4, boundY - 4]);
        this.drawSingleReindeer(ctx, dxPos, boundY, bodyTilt, gaitPhase, d === deerPositions.length - 1, silhouetteAlpha);
      }

      // 3) 纤细若隐若现的星光缰绳串联雪橇与三只驯鹿
      ctx.save();
      ctx.strokeStyle = `rgba(255, 236, 188, ${(silhouetteAlpha * 0.52).toFixed(3)})`;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(reinPoints[0][0], reinPoints[0][1]);
      for (let i = 1; i < reinPoints.length; i++) {
        const prev = reinPoints[i - 1];
        const curr = reinPoints[i];
        const mx = (prev[0] + curr[0]) * 0.5;
        const my = Math.max(prev[1], curr[1]) + 2.8;
        ctx.quadraticCurveTo(mx, my, curr[0], curr[1]);
      }
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    drawSingleReindeer(ctx, x, y, tilt, phase, isLeader, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);

      // 躯干与修长脖颈、头部
      ctx.beginPath();
      ctx.ellipse(0, 0, 7.2, 3.1, -0.06, 0, Math.PI * 2);
      ctx.fill();

      // 向上扬起的修长鹿颈
      ctx.beginPath();
      ctx.moveTo(4.2, -1.2);
      ctx.quadraticCurveTo(6.8, -5.5, 8.2, -8.2);
      ctx.lineTo(10.0, -7.2);
      ctx.quadraticCurveTo(8.5, -3.5, 6.4, 0.8);
      ctx.closePath();
      ctx.fill();

      // 鹿头与吻部
      ctx.beginPath();
      ctx.ellipse(10.2, -8.2, 3.1, 1.65, 0.18, 0, Math.PI * 2);
      ctx.fill();

      // 小巧鹿尾
      ctx.beginPath();
      ctx.moveTo(-6.8, -0.8);
      ctx.quadraticCurveTo(-9.2, -2.6, -8.4, 0.4);
      ctx.closePath();
      ctx.fill();

      // 精致分叉鹿角
      ctx.lineWidth = 0.95;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(8.8, -9.2);
      ctx.quadraticCurveTo(7.2, -13.2, 5.2, -14.8);
      ctx.moveTo(7.3, -12.0);
      ctx.lineTo(9.2, -14.2);
      ctx.moveTo(6.4, -13.4);
      ctx.lineTo(4.4, -12.6);
      ctx.stroke();

      // 四条交替轻盈迈步的鹿腿
      const swingA = Math.sin(phase);
      const swingB = Math.sin(phase + Math.PI * 0.75);
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      // 后腿对
      ctx.moveTo(-4.8, 1.5);
      ctx.quadraticCurveTo(-6.2 - swingA * 2.4, 5.2, -7.5 - swingA * 3.8, 8.4 - Math.max(0, swingA) * 1.8);
      ctx.moveTo(-3.4, 1.6);
      ctx.quadraticCurveTo(-4.2 + swingA * 2.0, 5.2, -3.8 + swingA * 3.2, 8.2 - Math.max(0, -swingA) * 1.6);
      // 前腿对
      ctx.moveTo(4.8, 1.4);
      ctx.quadraticCurveTo(6.4 + swingB * 2.6, 4.8, 8.2 + swingB * 3.8, 7.8 - Math.max(0, swingB) * 2.2);
      ctx.moveTo(3.6, 1.6);
      ctx.quadraticCurveTo(4.6 - swingB * 2.0, 5.0, 4.8 - swingB * 3.2, 8.0 - Math.max(0, -swingB) * 1.8);
      ctx.stroke();

      // 领头驯鹿鼻尖一粒极其克制的温暖微星红光（Rudolph 微光彩蛋）
      if (isLeader) {
        ctx.save();
        ctx.fillStyle = `rgba(255, 176, 145, ${(alpha * 1.45).toFixed(3)})`;
        ctx.shadowColor = "rgba(255, 138, 112, 0.85)";
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(13.2, -7.7, 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    // ==================== 2D 叠加层绘制：手绘小箭头、挂件微光环、花体手写星尘 ====================
    renderOverlay2D(timeSec, vpMat) {
      const ctx = this.ctx2d;
      const w = this.width;
      const h = this.height;

      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 计算树顶星与所有互动挂件的实时 2D 屏幕坐标
      this.projectedTopStar = projectPoint3D(this.topStarPos, vpMat, w, h);
      this.projectedOrnaments = this.interactiveOrnaments.map((orn) => {
        const rotPos = orn.pos;
        const proj = projectPoint3D(rotPos, vpMat, w, h);
        const facing = Math.sin(this.yaw) * Math.cos(orn.theta) + Math.cos(this.yaw) * Math.sin(orn.theta);
        return proj
          ? { ...proj, index: orn.index, title: orn.data.title, date: orn.data.date, isRuby: orn.isRuby, facing }
          : null;
      });

      // 1. 绘制互动挂件的呼吸星芒提示圈与悬停浮标
      if (this.progress.ornament > 0.65 && this.easterState === "tree") {
        const hintAlpha = smoothstep(0.65, 1.0, this.progress.ornament);
        for (let i = 0; i < this.projectedOrnaments.length; i++) {
          const p = this.projectedOrnaments[i];
          if (!p) continue;
          const isSelected = this.activeOrnamentIdx === p.index;
          const isHovered = this.hoveredOrnamentIdx === p.index;
          const isVisited = this.visitedOrnaments.has(p.index);
          const frontFactor = isSelected ? 1.0 : lerp(0.18, 1.0, smoothstep(-0.25, 0.3, p.facing));

          const pulse = 0.5 + 0.5 * Math.sin(timeSec * 2.6 + p.index * 1.4);
          const baseR = clamp(95 / p.w, 8, 17);
          const ringR = baseR * (isSelected ? 1.45 : isHovered ? 1.3 : 1.0 + pulse * 0.18);

          ctx.save();
          ctx.strokeStyle = isSelected
            ? "rgba(255, 232, 170, 0.92)"
            : isHovered
            ? "rgba(255, 224, 150, 0.8)"
            : isVisited
            ? `rgba(255, 220, 155, ${0.24 * frontFactor})`
            : `rgba(255, 215, 145, ${(0.26 + pulse * 0.36) * hintAlpha * frontFactor})`;
          ctx.lineWidth = isSelected ? 1.6 : 1.05;
          ctx.beginPath();
          ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
          ctx.stroke();

          // 电脑悬停时在挂件旁浮现精致小标题（原视频 00:20 悬停浮字效果）
          if ((isHovered || isSelected) && !this.isMobile && p.title) {
            ctx.font = '12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
            const label = p.title;
            const tw = ctx.measureText(label).width;
            const lx = p.x + ringR + 10;
            const ly = p.y + 4;
            ctx.fillStyle = "rgba(10, 15, 20, 0.72)";
            ctx.beginPath();
            if (typeof ctx.roundRect === "function") {
              ctx.roundRect(lx - 8, ly - 14, tw + 16, 22, 6);
            } else {
              ctx.rect(lx - 8, ly - 14, tw + 16, 22);
            }
            ctx.fill();
            ctx.strokeStyle = "rgba(255, 216, 138, 0.35)";
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.fillStyle = "rgba(255, 244, 220, 0.95)";
            ctx.fillText(label, lx, ly + 1);
          }
          ctx.restore();
        }
      }

      // 2. 绘制指向树顶五角星的手绘弧线小箭头（还原原视频 00:12 - 00:46 标志性手绘箭头！）
      if (this.progress.arrow > 0.01 && this.easterState === "tree" && this.projectedTopStar) {
        const sp = this.projectedTopStar;
        const drawT = this.progress.arrow;
        const scale = this.isMobile ? 0.82 : 1.0;
        const bob = Math.sin(timeSec * 2.2) * 2.5;

        const startX = sp.x + 76 * scale;
        const startY = sp.y + 24 * scale + bob;
        const ctrlX = sp.x + 48 * scale;
        const ctrlY = sp.y + 22 * scale + bob;
        const endX = sp.x + 21 * scale;
        const endY = sp.y + 4 * scale + bob * 0.4;

        ctx.save();
        ctx.strokeStyle = this.hoveredTopStar
          ? "rgba(255, 240, 195, 0.95)"
          : "rgba(244, 236, 218, 0.72)";
        ctx.lineWidth = 1.45;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowColor = "rgba(255, 214, 130, 0.55)";
        ctx.shadowBlur = 8;

        ctx.setLineDash([120]);
        ctx.lineDashOffset = (1 - drawT) * 120;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        if (drawT > 0.72) {
          const headAlpha = smoothstep(0.72, 1.0, drawT);
          ctx.setLineDash([]);
          ctx.globalAlpha = headAlpha;
          ctx.beginPath();
          ctx.moveTo(endX + 8 * scale, endY - 2 * scale);
          ctx.lineTo(endX, endY);
          ctx.lineTo(endX + 4 * scale, endY + 8 * scale);
          ctx.stroke();

          // 轻巧提示字（可配置，克制微光）
          const hint = CONFIG.topStarEasterEgg && CONFIG.topStarEasterEgg.hintText;
          if (hint) {
            ctx.font = `${this.isMobile ? 10.5 : 11.5}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
            ctx.fillStyle = "rgba(255, 236, 196, 0.66)";
            ctx.fillText(hint, startX + 6, startY + 4);
          }
        }
        ctx.restore();
      }

      // 3. 绘制金色星尘花体书写 "Merry Christmas"（复刻原视频 00:15 - 00:18 星尘飞笔写字！）
      if (this.progress.calligraphy > 0.002) {
        this.renderCalligraphy(ctx, w, h, timeSec);
      }

      ctx.restore();
    }

    renderCalligraphy(ctx, w, h, timeSec) {
      const prog = this.progress.calligraphy;
      const easterFade = 1 - this.morphOrbit * 0.55;

      // 电脑横屏居右（还原原视频三栏构图），手机竖屏优雅悬于树冠上方夜空
      let anchorCenterX, anchorCenterY, targetWidth;
      if (this.isMobile) {
        anchorCenterX = w * 0.5;
        anchorCenterY = Math.max(70, h * 0.098);
        targetWidth = Math.min(w * 0.74, 276);
      } else {
        anchorCenterX = w - clamp(w * 0.18, 175, 275);
        anchorCenterY = h * 0.495;
        targetWidth = clamp(w * 0.22, 220, 325);
      }

      if (this.useVectorMerry && this.calligraphyPath2DList) {
        const [minX, minY, boxW, boxH] = MERRY_CALLIGRAPHY_DATA.bbox;
        const scale = targetWidth / boxW;
        const drawLeft = anchorCenterX - targetWidth * 0.5;
        const drawBaseY = anchorCenterY - (minY + boxH * 0.5) * scale;
        const revealX = drawLeft + targetWidth * prog;

        // 写字进行中：笔尖不断迸发流金星尘火花粒子
        if (prog > 0.01 && prog < 0.995 && prog > this.lastCalligraphyProg) {
          const penX = revealX;
          const penY = anchorCenterY + Math.sin(prog * 36.0) * (12 * scale * 5);
          for (let k = 0; k < 4; k++) {
            this.calligraphySparks.push({
              x: penX + (Math.random() - 0.5) * 10,
              y: penY + (Math.random() - 0.5) * 18,
              vx: (Math.random() - 0.65) * 28,
              vy: (Math.random() - 0.5) * 26 - 8,
              life: 1.0,
              size: 1.2 + Math.random() * 2.2
            });
          }
        }
        this.lastCalligraphyProg = prog;

        // 从树顶星飞向首个字母的引导星尘弧光（0.0 ~ 0.18）
        if (prog < 0.22 && this.projectedTopStar) {
          const flyT = clamp(prog / 0.18, 0, 1);
          const sx = this.projectedTopStar.x;
          const sy = this.projectedTopStar.y;
          const tx = drawLeft + 8;
          const ty = anchorCenterY;
          const cx = lerp(sx, tx, 0.5) + 20;
          const cy = Math.min(sy, ty) - 45;

          const curX = (1 - flyT) * (1 - flyT) * sx + 2 * (1 - flyT) * flyT * cx + flyT * flyT * tx;
          const curY = (1 - flyT) * (1 - flyT) * sy + 2 * (1 - flyT) * flyT * cy + flyT * flyT * ty;

          ctx.save();
          const grad = ctx.createRadialGradient(curX, curY, 0, curX, curY, 16);
          grad.addColorStop(0, "rgba(255, 248, 220, 0.95)");
          grad.addColorStop(0.4, "rgba(255, 212, 122, 0.55)");
          grad.addColorStop(1, "rgba(255, 212, 122, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(curX, curY, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 裁剪左到右逐笔显影的金色花体字
        ctx.save();
        ctx.globalAlpha = easterFade;
        ctx.beginPath();
        ctx.rect(drawLeft - 24, anchorCenterY - 90, targetWidth * prog + 48, 180);
        ctx.clip();

        ctx.translate(drawLeft - minX * scale, drawBaseY);
        ctx.scale(scale, scale);

        const gradFill = ctx.createLinearGradient(minX, minY, minX + boxW, minY + boxH);
        gradFill.addColorStop(0, "#fff4d4");
        gradFill.addColorStop(0.48, "#ffd98c");
        gradFill.addColorStop(1, "#fff8e6");

        ctx.fillStyle = gradFill;
        ctx.shadowColor = "rgba(255, 204, 108, 0.62)";
        ctx.shadowBlur = 14;

        for (let i = 0; i < this.calligraphyPath2DList.length; i++) {
          ctx.fill(this.calligraphyPath2DList[i].path);
        }
        ctx.restore();

        // 正在书写处的闪亮笔锋光点
        if (prog > 0.04 && prog < 0.99) {
          ctx.save();
          const nibY = anchorCenterY + Math.sin(prog * 28.0) * 6;
          const nibGlow = ctx.createRadialGradient(revealX, nibY, 0, revealX, nibY, 20);
          nibGlow.addColorStop(0, "rgba(255, 252, 235, 0.95)");
          nibGlow.addColorStop(0.35, "rgba(255, 215, 130, 0.5)");
          nibGlow.addColorStop(1, "rgba(255, 215, 130, 0)");
          ctx.fillStyle = nibGlow;
          ctx.beginPath();
          ctx.arc(revealX, nibY, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        // 自定义英文/中文祝福语优雅回退渲染
        const customText = (CONFIG.greeting && CONFIG.greeting.mainText) || "Merry Christmas";
        const revealW = targetWidth * prog;
        ctx.save();
        ctx.globalAlpha = easterFade;
        ctx.beginPath();
        ctx.rect(anchorCenterX - targetWidth * 0.6, anchorCenterY - 60, revealW * 1.2, 120);
        ctx.clip();
        ctx.font = `italic ${this.isMobile ? 30 : 38}px "Snell Roundhand", "Apple Chancery", Georgia, "Songti SC", serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffe4a8";
        ctx.shadowColor = "rgba(255, 204, 108, 0.6)";
        ctx.shadowBlur = 14;
        ctx.fillText(customText, anchorCenterX, anchorCenterY);
        ctx.restore();
      }

      // 更新并绘制飞散的星尘火花微粒
      if (this.calligraphySparks.length > 0) {
        ctx.save();
        for (let i = this.calligraphySparks.length - 1; i >= 0; i--) {
          const sp = this.calligraphySparks[i];
          sp.x += sp.vx * 0.016;
          sp.y += sp.vy * 0.016;
          sp.vy += 18 * 0.016;
          sp.life -= 0.024;
          if (sp.life <= 0) {
            this.calligraphySparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(255, 232, 168, ${sp.life * 0.85})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 花体字周围常驻几颗轻微闪烁的金色细星尘
      if (prog > 0.5) {
        const ambientAlpha = smoothstep(0.5, 1.0, prog) * easterFade;
        ctx.save();
        for (let s = 0; s < 12; s++) {
          const ang = s * 1.7 + timeSec * 0.25;
          const sx = anchorCenterX + Math.cos(ang * 1.3) * (targetWidth * 0.48);
          const sy = anchorCenterY + Math.sin(ang * 2.1) * 26;
          const tw = 0.3 + 0.7 * Math.abs(Math.sin(timeSec * 1.9 + s * 2.3));
          ctx.fillStyle = `rgba(255, 234, 178, ${tw * 0.55 * ambientAlpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.3 + (s % 2) * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // ==================== 主渲染循环 ====================
    animate(now) {
      const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
      this.lastFrameTime = now;
      const timeSec = now / 1000;

      this.updateGrowthTimeline(now);
      this.updateEasterMorph(dt);

      // 阻尼平滑相机控制与缓慢自动旋转
      if (this.autoRotate && !this.isDragging && this.hasStarted) {
        this.targetYaw += dt * 0.11;
      }
      this.yaw = lerp(this.yaw, this.targetYaw, Math.min(1, dt * 6.5));
      this.pitch = lerp(this.pitch, this.targetPitch, Math.min(1, dt * 6.5));
      this.camDist = lerp(this.camDist, this.targetCamDist, Math.min(1, dt * 7.0));

      const targetCenterY = this.isMobile ? 0.78 : 0.38;
      const cosP = Math.cos(this.pitch);
      const eye = [
        Math.sin(this.yaw) * cosP * this.camDist,
        targetCenterY + Math.sin(this.pitch) * this.camDist,
        Math.cos(this.yaw) * cosP * this.camDist
      ];
      const center = [0, targetCenterY, 0];

      const aspect = Math.max(0.3, this.width / Math.max(1, this.height));
      const fov = this.isMobile ? (52 * Math.PI) / 180 : (48 * Math.PI) / 180;
      const proj = mat4Perspective(fov, aspect, 0.2, 60.0);
      const view = mat4LookAt(eye, center, [0, 1, 0]);
      const vpMat = mat4Multiply(proj, view);

      this.renderAuroraBackdrop(timeSec, dt);
      this.renderWebGL(timeSec, vpMat);
      this.renderOverlay2D(timeSec, vpMat);

      requestAnimationFrame((t) => this.animate(t));
    }

    renderWebGL(timeSec, vpMat) {
      const gl = this.gl;
      if (!gl) return;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(this.program);

      gl.uniformMatrix4fv(this.uniforms.uViewProj, false, vpMat);
      gl.uniform1f(this.uniforms.uTime, timeSec);
      gl.uniform1f(this.uniforms.uDpr, this.dpr);
      gl.uniform1f(this.uniforms.uCamDist, this.camDist);

      gl.uniform1f(this.uniforms.uWindProgress, this.progress.wind);
      gl.uniform1f(this.uniforms.uPineProgress, this.progress.pine);
      gl.uniform1f(this.uniforms.uGarlandProgress, this.progress.garland);
      gl.uniform1f(this.uniforms.uBulbProgress, this.progress.bulb);
      gl.uniform1f(this.uniforms.uOrnamentProgress, this.progress.ornament);
      gl.uniform1f(this.uniforms.uTrunkProgress, this.progress.trunk);
      gl.uniform1f(this.uniforms.uStarProgress, this.progress.star);
      gl.uniform1f(this.uniforms.uRingProgress, this.progress.ring);
      gl.uniform1f(this.uniforms.uSnowProgress, this.progress.snow);

      gl.uniform1f(this.uniforms.uMorphScatter, this.morphScatter);
      gl.uniform1f(this.uniforms.uMorphOrbit, this.morphOrbit);
      gl.uniform1f(this.uniforms.uMorphAlt, this.morphAlt);

      this.bindAttrib(this.bufTree, this.attribs.aTreePos, 3);
      this.bindAttrib(this.bufOrbit, this.attribs.aOrbitPos, 3);
      this.bindAttrib(this.bufAlt, this.attribs.aAltPos, 3);
      this.bindAttrib(this.bufColor, this.attribs.aColor, 3);
      this.bindAttrib(this.bufMeta, this.attribs.aMeta, 4);

      gl.drawArrays(gl.POINTS, 0, this.particleCount);
    }

    bindAttrib(buffer, loc, size) {
      if (loc < 0) return;
      const gl = this.gl;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    window.christmasTreeApp = new ChristmasTreeApp();
  });
})();
