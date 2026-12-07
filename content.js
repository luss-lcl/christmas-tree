/**
 * ============================================================================
 * 🎄 专属圣诞树配置文件 (content.js)
 * 只需要修改这个文件里的文字或把照片/音乐放进 media 文件夹，保存刷新即可生效！
 * ============================================================================
 */

window.CHRISTMAS_CONFIG = {
  // 1. 默认称呼与落款设置（当开启开场输入名字时，{name} 会自动替换为访客输入的名字）
  recipientName: "朋友",               // 若关闭开场输入名字时的默认称呼
  senderName: "留白",                  // 信笺末尾你的落款名字
  yearLabel: "2026 · Winter",         // 年份或冬日标记
  pageTitle: "给你的冬日来信 · Merry Christmas",

  // 2. 第一屏开场：输入访客名字 + 可选暗语锁
  opening: {
    subtitle: "A Winter Pine Compiled From Stardust",
    nameInput: {
      enabled: true,                   // 所有人打开时先输入自己的名字
      label: "在星尘亮起之前，请问该怎么称呼你？",
      placeholder: "写下你的名字或昵称",
      emptyTip: "请先写下你的名字，让这封冬日来信找到你"
    },
    promptText: "点亮属于你的平安夜",
    // 如果还想额外设一道统一暗号，把 enabled 改为 true 即可
    passcodeLock: {
      enabled: false,
      question: "输入冬日暗号",
      placeholder: "例如：1225",
      passcode: "1225",
      errorTip: "暗号还差一点点，再试一次吧"
    }
  },

  // 3. 右侧（手机端为树冠上方）星尘手写祝福语（支持 {name} 自动替换为输入的名字）
  greeting: {
    mainText: "Merry Christmas",
    subText: "For {name} · 岁末平安，万事胜意"
  },

  // 4. 左侧 noel.js 诗意代码里的专属变量彩蛋
  codeEasterEgg: {
    comment: "// Christmas Eve · 2026",
    specialConstName: "keeper",       // 代码第 02 行变量名：const keeper = "阿禾";
    memoryNote: "winter_wish"         // 代码注释或小标记
  },

  // 5. 夜空极光与圣诞老人驯鹿彩蛋设置
  skyMagic: {
    auroraEnabled: true,               // 梦幻多彩极光（青绿交织星云紫粉）
    santaEnabled: true,                // 隐隐约约有圣诞老人驾着驯鹿掠过极光夜空
    santaIntervalSeconds: 22           // 首次在极光亮起时掠过，之后每隔约 22 秒再次隐约经过
  },

  // 6. 配乐设置
  music: {
    enabledByDefault: true,
    // 默认使用内置零延迟的《Silent Night 平安夜》柔音八音盒钢琴曲；
    // 如果你想换成自己的歌，把 mp3 文件放进 media 文件夹，改成如 "media/bgm.mp3" 即可自动切换！
    customMp3Url: "media/背景音乐.mp3"
  },

  // 7. 树上的发光互动挂件（建议 5 ~ 8 个，会自动均匀悬挂在圣诞树不同高度与角度的枝头）
  // - image 填路径（如 "media/memory-1.svg" 或 "media/photo1.jpg"）会显示「配图 + 文字」卡片
  // - image 留空 "" 则自动显示纯粹精致的「纯文字」卡片
  ornaments: [
    {
      date: "First Snow · 初冬",
      title: "关于今年冬天的第一份惦记",
      text: "路过街角看到橱窗亮起暖黄串灯的时候，忽然觉得今年过得很快，但好在有些很珍贵的瞬间都被好好留住了。",
      image: "media/memory-1.svg",
      color: "ruby" // 可选 "ruby"（圣诞红宝石）或 "gold"（流金暖珀）
    },
    {
      date: "Evening Walk · 晚风",
      title: "那些聊着天就走完的路",
      text: "其实后来回想起来，让人觉得放松的从来不是去了哪里，而是并肩走路时不用刻意找话题也很自在的安静。",
      image: "",
      color: "gold"
    },
    {
      date: "Warm Cup · 热饮",
      title: "愿你手边常有温热",
      text: "天冷下来之后，总想提醒你按时吃饭、早点休息。希望不管是忙碌的下午还是深夜，你都能照顾好自己的情绪。",
      image: "media/memory-2.svg",
      color: "ruby"
    },
    {
      date: "Starlight · 微光",
      title: "你身上很闪亮的地方",
      text: "你可能自己很少察觉，但你认真对待生活、温柔回应别人的样子，其实在很多时候都给人带来了很大的力量。",
      image: "",
      color: "gold"
    },
    {
      date: "Shared Song · 旋律",
      title: "耳机分你一半的时刻",
      text: "把这首安静的平安夜旋律藏在树叶间。如果哪天觉得世界太吵，随时打开这棵树，听一会儿下雪的声音。",
      image: "media/memory-3.svg",
      color: "ruby"
    },
    {
      date: "New Chapter · 岁末",
      title: "给即将到来的新一年",
      text: "愿新的一年里，你想去的地方都有好天气，想做的事都有回响。不必事事完美，开心和自在最重要。",
      image: "",
      color: "gold"
    }
  ],

  // 8. 树顶五角星点击彩蛋：星尘变幻形态 + 冬日长信
  topStarEasterEgg: {
    hintText: "点一下树顶星",
    // 星尘散开后的变幻模式：
    // "orbit-and-trees"（推荐：还原原视频璀璨星环星轨 + 迷你圣诞树阵，克制高级）
    // "orbit-only"（纯粹星环星轨）
    // "heart"（3D 发光星尘爱心，适合恋人表白）
    morphShape: "orbit-and-trees",

    letter: {
      tag: "WINTER LETTER · 冬日来信",
      // 抬头和正文段落中只要写 {name}，都会自动显示对方刚刚输入的名字！
      salutation: "展信佳，{name}：",
      paragraphs: [
        "今年冬天好像比往常冷得早一些，所以想用几行小小代码和漫天星尘，在屏幕里为你种下一棵不会落叶的圣诞树。",
        "过去这一年里，很庆幸能与你拥有那么多值得珍藏的交集。无论是随口聊起的趣事，还是各自忙碌时一句简单的问候，都让原本平淡的日子多出了许多值得回味的温度。",
        "不知道此刻的{name}是在回家的路上，还是已经窝在温暖的房间里。不管这一年有过多少疲惫与匆忙，都希望在今晚的暖光与飘雪里，你能卸下所有紧绷，安安心心地做一个好梦。",
        "圣诞快乐，不止今夜。愿你岁岁常欢愉，年年皆胜意，我们都在各自热爱的轨道上闪闪发光，也常在好天气里相见。"
      ],
      closing: "祝 冬安与顺遂",
      signature: "留白 · 于 2026 平安夜"
    }
  }
};
