const games = [
  {
    "name": "魔岩山传说 2",
    "en": "Legend of Grimrock 2",
    "aliases": [
      "LoG2",
      "魔岩山传奇2",
      "魔岩山传说2",
      "588981"
    ],
    "test": true,
    "status": "0.9.0 测试版",
    "desc": "菜单、剧情对白、物品与技能说明、谜题线索和地图标记。",
    "platform": "Steam · Windows · 2.2.4",
    "images": [
      [
        "log2-08.png",
        "物品提示 · 隔离测试"
      ],
      [
        "log2-01.png",
        "主菜单 · 成品安装版"
      ],
      [
        "log2-10.png",
        "地图短码输入 · 隔离测试"
      ]
    ],
    "versions": [
      {
        "file": "LoG2ZH-0.9.0-beta.zip",
        "sha": "d3bed65db568acaf4752cb301d2517752d63d5208f6b75124c4511124efd2efa",
        "size": "3.29",
        "updated": "2026-12-26",
        "target": "Steam · Windows · 2.2.4 · Build 588981",
        "kind": "0.9.0 测试版",
        "note": "独立副本需要约 1.1 GB。可用短码输入中文地图标记。设置和存档与原版共用，请保留多个存档。开发期间曾遇保存异常，复测成功，原因尚未确定。已实测开局，未全程通关。",
        "steps": [
          "备份存档，关闭游戏和地牢编辑器。完整解压后运行 LoG2ZH.exe，选择含 grimrock2.exe 的原版文件夹。",
          "点击“校验原版”，选择 Steam 库和存档目录外尚不存在的新目录，点击“安装汉化”。",
          "保持 Steam 登录，从工具点击“启动汉化”。回退时在同版本工具中选择中文副本，点击“卸载副本”。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/LoG2ZH-0.9.0-beta.zip"
      }
    ],
    "save": "与英文版共用存档。英文版可能无法显示中文地图标记。"
  },
  {
    "name": "Brush Burial",
    "en": "Brush Burial",
    "aliases": [
      "2676540",
      "17616275",
      "BB"
    ],
    "status": "RC6a",
    "test": true,
    "desc": "菜单、操作提示、角色对白、物品说明和剧情字幕。",
    "platform": "Steam · Windows",
    "images": [
      [
        "2676540-0.png",
        "主菜单 · RC6a 安装版"
      ],
      [
        "2676540-1.png",
        "暂停选项 · RC6a 窄屏复测"
      ],
      [
        "2676540-2.png",
        "开锁教学 · RC6a 字幕复测"
      ]
    ],
    "versions": [
      {
        "file": "BB-zh-CN-17616275-RC6a.zip",
        "sha": "0b64562db67ad6d9985f87d806b05dd4478d069a383ed40e045091023c5135e9",
        "size": "0.39",
        "updated": "2026-12-26",
        "kind": "RC6a 汉化包",
        "target": "Steam · Windows · Build 17616275",
        "note": "中文版与英文版共用进度。请备份 Save 和注册表中的解锁、通关及计时数据。自由游玩选章会改写关卡和检查点。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 Brush Burial.exe。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/BB-zh-CN-17616275-RC6a.zip"
      }
    ],
    "save": "与英文版共用存档。自由游玩选章会覆盖关卡和检查点。"
  },
  {
    "name": "Brush Burial: Gutter World",
    "en": "Brush Burial: Gutter World",
    "aliases": [
      "3594120",
      "23025325",
      "Gutter World",
      "BBGW"
    ],
    "status": "RC7.2",
    "test": true,
    "desc": "菜单、操作提示、角色对白、物品说明和关卡结算。",
    "platform": "Steam · Windows",
    "images": [
      [
        "3594120-0.png",
        "主菜单 · RC7.2 主菜单"
      ],
      [
        "3594120-1.png",
        "窄屏改键 · RC7.1 窄屏复测"
      ],
      [
        "3594120-2.png",
        "结算说明 · RC7.2 受控结算"
      ]
    ],
    "versions": [
      {
        "file": "GutterWorld-zh-Hans-rc7.2.zip",
        "sha": "838f9e0237bf1127f3840c092192fb44439f3e72aa30577559f29c21b12e2407",
        "size": "3.26",
        "updated": "2026-12-26",
        "kind": "RC7.2 汉化包",
        "target": "Steam · Windows · Build 23025325",
        "note": "中文版与英文版共用进度。请备份 Save 目录和注册表偏好。切换背包模式会清空背包，勿同时运行两份游戏。手动安装建议预留 4 GB。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 Brush Burial Gutter World.exe。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/GutterWorld-zh-Hans-rc7.2.zip"
      }
    ],
    "save": "与英文版共用存档。切换背包模式会清空背包。"
  },
  {
    "name": "PARKSIDE",
    "en": "PARKSIDE: DECAYED SOUL MANIPULATION",
    "aliases": [
      "2530250",
      "27333062"
    ],
    "status": "RC8a",
    "test": true,
    "desc": "菜单、角色对白、交涉选项和 119 幅场景图文。",
    "platform": "Steam · Windows",
    "images": [
      [
        "2530250-0.png",
        "主菜单 · RC8 安装版"
      ],
      [
        "2530250-1.png",
        "安妮的对白 · RC8 序章复测"
      ],
      [
        "2530250-2.png",
        "第七关 · RC8 受控路线"
      ]
    ],
    "versions": [
      {
        "file": "PARKSIDE-zh-1.0.0-rc8a.zip",
        "sha": "83a106b6056692b5e479462694ec23e8f6b42d23aa6299e4dfa8a12b1140ec54",
        "size": "2.31",
        "updated": "2026-12-26",
        "kind": "RC8a 汉化包",
        "target": "Steam · Windows · Build 27333062",
        "note": "中文版与英文版共用进度。请同时备份存档和注册表。原作过场可能写入 1 号槽，结局前建议另存。结局处可能没有保存提示，无法单凭提示判断是否保存成功。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 PARKSIDE.exe。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/PARKSIDE-zh-1.0.0-rc8a.zip"
      }
    ],
    "save": "与英文版共用存档。过场可能改写 1 号存档槽。"
  },
  {
    "name": "Geneforge 1",
    "en": "Geneforge 1",
    "aliases": [
      "200960",
      "25955",
      "基因锻造1",
      "基因熔炉1",
      "GF1"
    ],
    "status": "RC 7",
    "test": true,
    "desc": "界面、剧情对话、任务文本、角色属性和区域说明。",
    "platform": "Steam · Windows",
    "images": [
      [
        "200960-0.png",
        "序章 · RC7a 窗口版"
      ],
      [
        "200960-1.png",
        "创建角色 · RC7a 窗口版"
      ],
      [
        "200960-2.png",
        "码头对话 · RC7a 窗口版"
      ]
    ],
    "versions": [
      {
        "file": "Geneforge1-zh-Hans-25955-rc7a.zip",
        "sha": "227d14738f5201cad6dc51148ed23b4f724b10ed56cefd1ba8d5288abd356757",
        "size": "1.40",
        "updated": "2026-12-26",
        "kind": "RC7a 汉化包",
        "target": "Steam · Windows · Build 25955",
        "note": "新开游戏推荐窗口版，存档位于中文副本的 Profile 文件夹。全屏版与英文版共用存档，可能切换显示模式。两版请勿混装，卸载时使用安装时所选目录中的 Uninstall.cmd。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "窗口版运行 Windowed 里的 Install.cmd，全屏版运行根目录的 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 Start-zh.cmd。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/Geneforge1-zh-Hans-25955-rc7a.zip"
      }
    ],
    "save": "窗口版单独存档，全屏版与英文版共用存档。"
  },
  {
    "name": "Geneforge 2",
    "en": "Geneforge 2",
    "aliases": [
      "200980",
      "25956",
      "基因锻造2",
      "基因熔炉2",
      "GF2"
    ],
    "status": "RC 6",
    "test": true,
    "desc": "界面、剧情对话、任务文本、冒险日志和战斗指令。",
    "platform": "Steam · Windows",
    "images": [
      [
        "200980-0.png",
        "标题菜单 · RC06B 离屏实测"
      ],
      [
        "200980-1.png",
        "冒险日志 · RC06B 离屏实测"
      ],
      [
        "200980-2.png",
        "战斗指令 · RC06B 离屏实测"
      ]
    ],
    "versions": [
      {
        "file": "Geneforge2-zh-Hans-RC06B.zip",
        "sha": "3d7f81bdf4faea7d391c67de37fa4b205b4ebc1c97dd77d0b2bc48767aacb46b",
        "size": "7.79",
        "updated": "2026-12-26",
        "kind": "RC06B 汉化包",
        "target": "Steam · Windows · Build 25956",
        "note": "存档位于中文副本的 Profile 文件夹。请勿只复制单个存档文件。拾取栏的“私”表示物品归他人所有。本包适用于原版，不适用于重制版 Infestation。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 Play-ZH.cmd。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/Geneforge2-zh-Hans-RC06B.zip"
      }
    ],
    "save": "与英文版分开存档。迁移时请复制完整的存档槽。"
  },
  {
    "name": "Geneforge 3",
    "en": "Geneforge 3",
    "aliases": [
      "200990",
      "25957",
      "基因锻造3",
      "基因熔炉3",
      "GF3"
    ],
    "status": "RC 5",
    "test": true,
    "desc": "界面、剧情对话、任务文本、角色属性和生物图鉴。",
    "platform": "Steam · Windows",
    "images": [
      [
        "200990-0.png",
        "创建角色 · RC5 正式窗口"
      ],
      [
        "200990-1.png",
        "载入图鉴 · RC5 正式窗口"
      ],
      [
        "200990-2.png",
        "角色属性 · RC5 正式窗口"
      ]
    ],
    "versions": [
      {
        "file": "Geneforge3-zh-Hans-25957-RC5.zip",
        "sha": "1cf10b9ca64da3fd987ceed0345a9413f8ad5c033aff97a59991394cd2d3a5df",
        "size": "1.21",
        "updated": "2026-12-26",
        "kind": "RC5 汉化包",
        "target": "Steam · Windows · Build 25957",
        "note": "存档位于中文副本的 GF3-ZH-Profile 文件夹。回到英文版时请用原来的英文存档，避免中文姓名、日志和地名乱码。窗口可等比缩放。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 Play-ZH.cmd。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/Geneforge3-zh-Hans-25957-RC5.zip"
      }
    ],
    "save": "与英文版分开存档。英文版读取中文存档可能出现乱码。"
  },
  {
    "name": "Geneforge 4",
    "en": "Geneforge 4",
    "aliases": [
      "201000",
      "25958",
      "基因锻造4",
      "基因熔炉4",
      "GF4"
    ],
    "status": "RC 4",
    "test": true,
    "desc": "界面、剧情对话、任务文本、物品说明和教学图文。",
    "platform": "Steam · Windows",
    "images": [
      [
        "201000-0.png",
        "角色属性 · RC4 启动器 · 离屏"
      ],
      [
        "201000-1.png",
        "入门指南 · RC4 启动器 · 离屏"
      ],
      [
        "201000-2.png",
        "物品栏 · RC4 启动器 · 离屏"
      ]
    ],
    "versions": [
      {
        "file": "Geneforge4-zh-Hans-RC4.zip",
        "sha": "41494167f176fb7ba44a64acc832a6e0288d76f4186ddee67f689152a4d017df",
        "size": "2.63",
        "updated": "2026-12-26",
        "kind": "RC4 汉化包",
        "target": "Steam · Windows · Build 25958",
        "note": "存档通常位于 Geneforge 4 zh-CN Saves 文件夹。多个中文副本可能共用进度，试用新版前请先备份。启动器支持输入中文角色名。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 StartZH.exe。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/Geneforge4-zh-Hans-RC4.zip"
      }
    ],
    "save": "与英文版分开存档。同一用户的中文副本通常共用存档。"
  },
  {
    "name": "Geneforge 5",
    "en": "Geneforge 5",
    "aliases": [
      "201010",
      "25959",
      "基因锻造5",
      "基因熔炉5",
      "GF5"
    ],
    "status": "RC 6",
    "test": true,
    "desc": "界面、剧情对话、任务文本、技能说明和区域地图。",
    "platform": "Steam · Windows",
    "images": [
      [
        "201010-0.png",
        "主菜单 · 154913 安装版"
      ],
      [
        "201010-1.png",
        "费奥拉图鉴 · 144608 图鉴实测"
      ],
      [
        "201010-2.png",
        "西北部地图 · 144608 地图实测"
      ]
    ],
    "versions": [
      {
        "file": "GF5-zh-Hans-RC-20261226-154913.zip",
        "sha": "3c4500a997e195be5b89d58cb2b7dffb12f02929f6111a5bd2c96d3327b66ae3",
        "size": "1.73",
        "updated": "2026-12-26",
        "kind": "RC 154913 汉化包",
        "target": "Steam · Windows · Build 25959",
        "note": "存档位于中文副本的 Geneforge 5 Files 文件夹。副本路径限 ASCII 字符，含末尾反斜杠最多 160 个字符。请从中文启动器进入，以正确生成地图。",
        "steps": [
          "退出游戏，备份存档和设置。完整解压，保留补丁文件夹。需要 .NET Framework 4.8 和运行中的 Steam。",
          "运行 Install.cmd。选择未改动的英文原版，再选本机固定盘上尚不存在的短英文目录。避开 Steam 库、同步盘和加号。",
          "从中文副本运行 Play-zh.exe。卸载前备份进度，再运行同一补丁目录中的 Uninstall.cmd，选择对应副本。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/GF5-zh-Hans-RC-20261226-154913.zip"
      }
    ],
    "save": "与英文版分开存档。每个中文副本单独保存进度。"
  },
  {
    "name": "半人马座阿尔发星",
    "en": "Sid Meier’s Alpha Centauri",
    "aliases": [
      "SMAC",
      "SMAX",
      "Alpha Centauri",
      "Alien Crossfire",
      "半人马座阿尔法星",
      "异星人交叉火力"
    ],
    "test": true,
    "status": "RC2 测试版",
    "desc": "本篇和资料片的界面、剧情、科技百科，另有 40 段影片字幕和 252 页中英对照手册。",
    "platform": "Steam · Windows · 行星组合包",
    "images": [
      [
        "smac.png",
        "中文启动器"
      ],
      [
        "base.png",
        "基地管理"
      ]
    ],
    "versions": [
      {
        "target": "Steam · Windows · 行星组合包 · Build 12965079",
        "note": "RC2 离线安装测试版，支持原版及 Alien Crossfire。需要 64 位 Windows 10 / 11、.NET Framework 4.8 和 1.5 GB 可用空间。安装器未签名，请先核对来源和校验值。",
        "steps": [
          "退出游戏，保留存档备份。将整个 ZIP 解压到 Steam 游戏目录以外，保留 data 文件夹。",
          "运行“安装汉化.exe”，选中含 terran.exe 和 terranx.exe 的英文版目录，再指定一个尚不存在的目标目录。",
          "点击“创建中文版”，完成后从新目录运行“开始游戏.exe”。原版文件保留，旧存档不会自动导入。"
        ],
        "updated": "2026-12-21",
        "kind": "测试包",
        "size": "23.0",
        "file": "SMAC-zh-Hans-1.0-RC2-Steam-12965079.zip",
        "sha": "53ca8493d6a8b69578777e775e034b4f8ee1b20721c8830dfb865e865ccde8ca",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/SMAC-zh-Hans-1.0-RC2-Steam-12965079.zip"
      }
    ],
    "save": "与英文版分开存档。本篇与资料片各自保留自动存档。"
  },
  {
    "name": "圣杯骑士团 2",
    "en": "Knights of the Chalice 2",
    "aliases": [
      "KotC2",
      "KotC 2",
      "混沌预兆",
      "Augury of Chaos"
    ],
    "status": "2.02 整合包",
    "desc": "2.02 整合包涵盖界面、战斗日志、百科、教程及战役。2.03 兼容包仅汉化部分对话字幕和图片。",
    "platform": "Windows · 2.02 主版 / 2.03 兼容版",
    "images": [
      [
        "kotc202-2.jpg",
        "2.02 早期汉化版 · 角色属性"
      ],
      [
        "kotc202-1.jpg",
        "2.02 早期汉化版 · 帮助百科"
      ],
      [
        "kotc202-3.jpg",
        "2.02 早期汉化版 · 场景提示"
      ]
    ],
    "imageLabel": "2.02 早期实机",
    "versions": [
      {
        "label": "2.02 整合包（主下载）",
        "keywords": [
          "Steam",
          "previous"
        ],
        "target": "Windows · 英文原版 2.02",
        "note": "已整合基础汉化和资源更新，安装一次即可。覆盖界面、战斗日志、帮助百科、教程、战役对话和物品说明。部分人名及解谜线索保留英文。Steam 2.03 玩家请先核对版本，两个包不能叠加。",
        "steps": [
          "备份游戏目录和存档，退出游戏。准备干净的英文 2.02。若 Steam 游戏属性中提供 previous 旧版分支，可切换后等待下载完成，以安装器检查为准。",
          "把整包解压到游戏目录外。双击 Check.cmd，选择 KotC2.exe。显示 Compatible 后，双击 Install.cmd，再选择同一文件。",
          "显示 Installed 后正常启动游戏。请保留补丁目录与 .kotc2-zh-CN 备份，卸载时运行 Uninstall.cmd。"
        ],
        "updated": "2026-12-22",
        "kind": "2.02 汉化整合包",
        "size": "105.4",
        "file": "KotC2-zh-CN-2.02-Integrated.zip",
        "sha": "3ce79d02b230883617d419d203c097ecee7109b723221e3f237d7bba03927553",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/KotC2-zh-CN-2.02-Integrated.zip"
      },
      {
        "label": "2.03 兼容包",
        "target": "Steam · Windows · 2.03 · Build 26686430",
        "note": "独立的部分汉化包，提供 2,135 处中文对话字幕、帮助图表和其他中文图片。原生界面、战斗日志及部分动态对话仍为英文。主页截图展示的是 2.02 中文界面。请勿叠加安装两个版本。",
        "steps": [
          "备份游戏目录和存档，准备干净的 Steam 2.03 英文版副本。",
          "仅将本兼容包解压到 KotC2.exe 所在目录，保留文件夹结构。",
          "运行原有的 KotC2.exe。回退时恢复备份。"
        ],
        "updated": "2026-11-27",
        "kind": "2.03 字幕与图片包",
        "size": "236.4",
        "file": "KotC2-zh-CN-Steam-2.03-Dialogue-and-Art.zip",
        "sha": "d807a4aa1c7696cb604317e71dc488f57dde712ae7af5af68c5876c8c98a2df2",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/patches-2026-12-26/KotC2-zh-CN-Steam-2.03-Dialogue-and-Art.zip"
      }
    ],
    "save": "两个版本都需自行备份存档。切换版本前请另存进度。"
  },
  {
    "name": "无冬之夜：加强版",
    "en": "Neverwinter Nights: Enhanced Edition",
    "aliases": [
      "无冬之夜",
      "无冬之夜增强版",
      "无冬之夜纯净版",
      "NWN",
      "NWN1",
      "NWN:EE",
      "704450",
      "古城阴影",
      "幽城魔影"
    ],
    "status": "纯净版",
    "desc": "界面、规则说明、原版战役、《古城阴影》《幽城魔影》及部分官方模组。保留原版规则。",
    "save": "沿用原版存档目录。安装前请备份存档和已有模组。",
    "platform": "Steam · Windows",
    "images": [
      [
        "nwn-original.jpg",
        "无冬之夜 · 哀泣之死"
      ],
      [
        "nwn-sou.jpg",
        "无冬之夜 · 古城阴影"
      ],
      [
        "nwn-hotu.jpg",
        "无冬之夜 · 幽城魔影"
      ]
    ],
    "versions": [
      {
        "target": "Steam · Windows · Neverwinter Nights: Enhanced Edition",
        "updated": "2026-12-19",
        "kind": "纯净版汉化包",
        "size": "536.3",
        "file": "NWN-EE-zh-CN-Vanilla-20261219.zip",
        "sha": "b81f9adda5d715ac3ee45b0048cfa67ae67d2d79d25f7a81235db7e499300716",
        "note": "基于 PRC8 1.7 的汉化文本整理，保留原版规则，不含 PRC8 玩法改动及《先知》模组。已同步简中与英文回退语言表。部分官方模组的专用文本仍为英文，需自备游戏和相应扩展内容。",
        "steps": [
          "退出游戏，备份存档、模组及将被替换的文件。请使用干净的英文原版。若装过 PRC8，先按包内《安装说明.txt》B 节清理，勿直接覆盖。清理脚本会移动用户目录下的文件，请先确认备份。",
          "完整解压，把 release → 安装包 → 根目录 内的全部内容复制到游戏安装目录，保留目录结构。无需复制到“文档”目录。",
          "在“参数设置 → 游戏 → 语言”中选择“简体中文”，保存设置并重启。英文模式下部分菜单可能仍为英文。",
          "回退时按包内说明 D 节核对新增文件，恢复备份并验证游戏完整性。请保留个人存档和其他模组。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/nwn-ee-vanilla-20261219/NWN-EE-zh-CN-Vanilla-20261219.zip"
      }
    ]
  },
  {
    "name": "先知",
    "en": "Prophet",
    "parent": "无冬之夜：加强版",
    "aliases": [
      "无冬之夜",
      "NWN",
      "NWN:EE",
      "Neverwinter Nights",
      "Baldecaran",
      "模组",
      "MOD",
      "先知系列汉化",
      "不可违逆",
      "凭君王与凡人之志",
      "哀恸世纪",
      "命定之事"
    ],
    "status": "无冬之夜模组",
    "desc": "序章及第一至第三章的剧情对话、任务日志、书籍、物品说明与谜题提示。需另装基础汉化和模组资源。",
    "save": "沿用模组存档。部分修正需读取进入相关区域前的存档。",
    "platform": "NWN:EE · Windows",
    "images": [
      [
        "prophet-road.jpg",
        "先知 · 路标提示（早期实测）"
      ],
      [
        "prophet-prologue.jpg",
        "先知 · 序章《不可违逆》"
      ],
      [
        "prophet-sign.jpg",
        "先知 · 路标详情（早期实测）"
      ]
    ],
    "versions": [
      {
        "target": "无冬之夜：加强版 · 剧情模组",
        "updated": "2026-12-19",
        "kind": "《先知》四章汉化包",
        "size": "24.1",
        "file": "NWN-EE-Prophet-zh-CN-20261219.zip",
        "sha": "c8c21d93903702e9ade4d6b6bedddcdd71c1c35ecf932bca6c8b5ddc73455e8a",
        "note": "原作 Baldecaran，中文翻译 Elesh Norn。含《不可违逆》《凭君王与凡人之志》《哀恸世纪》《命定之事》四个中文模组及专用对话表。需另装基础汉化、CEP、系列 HAK 和音乐包。",
        "links": [
          [
            "纯净版基础汉化",
            "?q=NWN1"
          ],
          [
            "CEP 资源",
            "https://neverwintervault.org/cep"
          ],
          [
            "先知 HAK 与音乐",
            "https://neverwintervault.org/project/nwn1/hakpak/haks-and-music-prophet-series"
          ]
        ],
        "steps": [
          "先装纯净版基础汉化，选择“简体中文”并重启。退出游戏后备份存档与旧版模组。旧 GBK 汉化不适用。",
          "在“文档 → Neverwinter Nights”下，将 CEP 1、CEP 2 和 Prophet0 至 Prophet3 的 HAK 文件放入 hak，音乐放入 music。序章与第一章使用 CEP 1，后两章使用 CEP 2。",
          "解压汉化包，把 prophet_cn_new 内的 modules 和 tlk 文件夹合并到同一用户目录。保留四个模组的原文件名，切勿用 prophet_zh.tlk 覆盖本体的 dialog.tlk。",
          "进入“创建新档 → 本地”，选择 Prophet - Prologue 开始。需要亲自念咒时，只输入括号内的英文，保留空格和连字符。",
          "回退时退出游戏，恢复备份的模组与专用对话表。"
        ],
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/nwn-ee-prophet-20261219/NWN-EE-Prophet-zh-CN-20261219.zip"
      }
    ],
    "test": false
  },
  {
    "name": "哥特王朝2",
    "en": "Gothic 2",
    "aliases": [
      "G2",
      "哥特2",
      "哥特王朝 II",
      "哥特 II",
      "Gothic II",
      "Gothic II Gold",
      "Night of the Raven",
      "NotR",
      "乌鸦之夜",
      "社区补丁",
      "SP33",
      "10042765"
    ],
    "status": "1.0",
    "test": false,
    "platform": "Steam · Windows",
    "imageLabel": "UI3 实机",
    "desc": "本体与《乌鸦之夜》合并战役。含原版轻修、原版纯汉化、社区补丁 SP33 汉化和 SP33 加修版（另含 8 项修复）。",
    "save": "四个中文版和英文版分别存档。续玩时请选择原编号，存档不会自动迁移。",
    "images": [
      [
        "g2-112.jpg",
        "哥特王朝 2 · 主菜单（UI3 实机）"
      ],
      [
        "g2-116.jpg",
        "哥特王朝 2 · 对白字幕（UI3 实机）"
      ],
      [
        "g2-114.jpg",
        "哥特王朝 2 · 对话选项（UI3 实机）"
      ],
      [
        "g2-119.jpg",
        "哥特王朝 2 · 任务日志（UI3 实机）"
      ],
      [
        "g2-120.jpg",
        "哥特王朝 2 · 人物属性（UI3 实机）"
      ]
    ],
    "versions": [
      {
        "label": "UI4 四版完整包",
        "kind": "UI4 完整包",
        "target": "Steam 英文黄金版 · Windows 10/11 x64 · Build 10042765",
        "note": "新装或没有 UI3 原始 ZIP 时选此包。保留英语配音，不含独立 Classic 战役。图形启动器需要 .NET Framework 4.8，每个副本约需 4 GB。UI4 已通过离线检查，实机截图来自 UI3。",
        "steps": [
          "备份存档，退出游戏并保持 Steam 运行。解压到游戏安装目录以外的空文件夹，保留全部子目录。",
          "打开 Gothic2ZH.exe，核对包含 Data 和 system 的英文版 Gothic II 目录。也可用 Start.cmd 启动。",
          "初玩推荐 1 号原版轻修，2 号保留原版脚本，3 号使用 SP33，4 号在 SP33 上另加 8 项修复。四版不能叠装。",
          "点击“准备并启动”。已有副本请选择原编号，再点“仅准备副本”。首次启动若卡在 First start!，请等待启动器提示后重试。"
        ],
        "updated": "2026-12-26",
        "file": "Gothic-II-NotR-zh-CN-All-4-UI4.zip",
        "size": "143.7",
        "sha": "e42032dd8743c3c1f4d7cc75bfa739df6d1fbf593de050364b614ad6613d772b",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/gothic-ii-archolos-20261226/Gothic-II-NotR-zh-CN-All-4-UI4.zip"
      },
      {
        "label": "UI3 → UI4 升级包",
        "kind": "UI3 升级包",
        "target": "仅限保留了 12 月 20 日 UI3 原始 ZIP 的玩家",
        "note": "升级工具读取旧 ZIP，生成与 UI4 完整包校验值相同的新 ZIP。仅保留了解压目录或游戏副本时，请直接下载 UI4 完整包。",
        "steps": [
          "确认已保留 Gothic-II-NotR-zh-CN-All-4-UI3.zip 原始文件，在同一磁盘预留至少 160 MB。",
          "解压本升级包，运行 UpgradeUI3.exe，选择旧 ZIP。生成的 UI4 完整 ZIP 位于旧文件旁，原文件不变。",
          "将新 ZIP 解压到独立空目录，运行 Gothic2ZH.exe，选择原版本编号并点击“仅准备副本”。请先备份存档。"
        ],
        "updated": "2026-12-26",
        "file": "Gothic-II-NotR-zh-CN-UI3-to-UI4.zip",
        "size": "13.8",
        "sha": "2cde691dc9d4c14fa3e6de99aa186b2fa72d26ad5f016f9d6cf222efab701637",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/gothic-ii-archolos-20261226/Gothic-II-NotR-zh-CN-UI3-to-UI4.zip"
      }
    ]
  },
  {
    "name": "米尔塔纳编年史：阿克洛斯",
    "en": "The Chronicles of Myrtana: Archolos",
    "parent": "哥特王朝2",
    "aliases": [
      "Archolos",
      "阿克洛斯编年史",
      "米尔塔纳编年史",
      "阿克洛斯",
      "Myrtana",
      "Gothic II",
      "Gothic 2",
      "哥特2",
      "G2",
      "模组",
      "MOD",
      "27583160",
      "1467450"
    ],
    "status": "2.0.1 Fix1",
    "test": false,
    "platform": "Steam · Windows · 2.0.1",
    "desc": "独立剧情模组。汉化界面、剧情对白、任务日志、物品说明、地图图例与牌名，保留波兰语配音。",
    "save": "与哥特王朝2、英文版及旧版 2.0 分开存档。可沿用 2.0.1 中文副本，不自动迁移旧存档。",
    "images": [
      [
        "archolos-main.png",
        "阿克洛斯 · 主菜单（2.0.1 实机）"
      ],
      [
        "archolos-intro2.png",
        "阿克洛斯 · 片头字幕（2.0.1 实机）"
      ],
      [
        "archolos-ship.png",
        "阿克洛斯 · 船舱对白（2.0.1 实机）"
      ],
      [
        "archolos-status.png",
        "阿克洛斯 · 人物属性（2.0.1 实机）"
      ],
      [
        "archolos-controls2.png",
        "阿克洛斯 · 操作设置（2.0.1 实机）"
      ]
    ],
    "versions": [
      {
        "kind": "2.0.1 Fix1 整合包",
        "target": "Steam 英文版 Archolos 2.0.1 · Windows · Build 27583160",
        "note": "请单独安装 Steam 版 Archolos，无需安装哥特王朝2的汉化包。Fix1 修复首次准备时误报缓存文件缺失的问题。少量按键名和引擎提示保留英文。非官方免费汉化，限非商业使用。",
        "links": [
          [
            "Steam 游戏页",
            "https://store.steampowered.com/app/1467450/"
          ],
          [
            "zFont 1.0.4 离线下载",
            "https://github.com/hedin77/zFont/releases/tag/1.0.4"
          ]
        ],
        "steps": [
          "在 Steam 中将 Archolos 语言设为 English。退出游戏并保持 Steam 运行，系统盘预留 7 GB。需要 Windows 10/11 x64 与 .NET Framework 4.8。",
          "完整解压，打开 ArcholosZH.exe。核对英文版目录，选择显示方式，点击“准备并启动”。不要叠加旧版文本或界面补丁。",
          "首次准备会下载并校验 zFont。离线时请先将 zFont-1.0.4_G2A_base.7z 放到启动器旁，保留原文件名。",
          "已安装 2.0.1 的玩家可点击“仅准备副本”。以后从同一启动器进入游戏。备份时点击“查看存档”，退出游戏后复制整个存档文件夹。"
        ],
        "updated": "2026-12-22",
        "file": "Archolos-2.0.1-zh-CN-27583160-Fix1.zip",
        "size": "18.9",
        "sha": "a9d4f8853fc13afef4d22848f914249d176c936ae4cfdea01bb076786e2116b9",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/gothic-ii-archolos-20261226/Archolos-2.0.1-zh-CN-27583160-Fix1.zip"
      }
    ]
  },
  {
    "name": "神偷 II：金属时代",
    "en": "Thief II: The Metal Age",
    "platform": "Steam · Windows",
    "status": "1.0.5",
    "desc": "任务目标、书信、游戏对白和播片字幕。",
    "save": "中文版和英文版分别存档。",
    "test": false,
    "aliases": [
      "TMA",
      "T2",
      "Thief 2",
      "211740"
    ],
    "images": [
      [
        "shot-bf39232c1c56c8b48ac601d5.png",
        "主界面"
      ]
    ],
    "versions": [
      {
        "target": "Steam · Windows · Thief II: The Metal Age",
        "kind": "简体中文补丁",
        "note": "本版重排原版战役的任务目标、书信、游戏对白和播片字幕。只有确认有翻页界面的书信才会增加页数，货签等屏幕提示完整保留在原页。屏幕提示使用较紧凑的字号，以便完整显示长文本。播片保留全部台词和字幕入点，5 条字幕在相邻空档内延长尾点。游戏对白保留声音标识和原有时间参数。",
        "steps": [
          "安装要求：已安装《神偷 2》及 T2Fix / T2Fix Lite，NewDark 为 1.29。",
          "退出游戏，将 ZIP 完整解压到游戏目录以外的文件夹。双击安装汉化.cmd，输入包含 Thief2.exe 的游戏目录并按回车（Steam 默认使用 steamapps\\common\\thief_2）。",
          "卸载时，从补丁解压目录双击卸载汉化.cmd，输入同一游戏目录。"
        ],
        "updated": "2026-12-11",
        "file": "Thief2_CN_v1.0.5.zip",
        "sha": "831df1e0d9d1b3385ecc80d084d26667acc8a0174e2ba7b89bad2c2ed9c3441b",
        "size": "12.5",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/library-20261226-947502459a9c/Thief2_CN_v1.0.5.zip"
      }
    ]
  },
  {
    "name": "阿兹拉尔之泪",
    "en": "Azrael's Tear",
    "platform": "Steam · Windows",
    "status": "1.0",
    "desc": "菜单、操作提示、角色对白、物品说明和剧情字幕。",
    "save": "中文版和英文版分别存档。",
    "test": false,
    "aliases": [],
    "images": [
      [
        "shot-72441d654d3bc87b280449bd.png",
        "游戏内截图"
      ]
    ],
    "versions": [
      {
        "target": "Steam · Windows · Azrael's Tear",
        "kind": "简体中文补丁",
        "note": "包含菜单、操作提示、角色对白、物品说明和剧情字幕汉化以及可选的现代操控补丁。",
        "steps": [
          "1. 在 Windows 10 或 11 上安装 Steam 版《Azrael's Tear》。中文显示需要“Microsoft YaHei UI”（微软雅黑 UI）字体。",
          "2. 将整个压缩包解压到 Steam 游戏目录以外的可写文件夹，双击 00 Install.cmd。如果程序找不到游戏，把 Steam 中 Azrael's Tear 的安装文件夹拖到 00 Install.cmd 上。",
          "3. 双击 01 Play Original Controls.cmd 使用原版操作，或双击 02 Play Modern Controls.cmd 使用现代操作。两个版本都保留原版界面和英语配音，共用简体中文翻译。",
          "安装程序从你的 Steam 版读取游戏数据，在解压目录的 Play 文件夹中生成两个可独立存档的版本。请保留这个文件夹。再次运行同一版本的安装程序会保留已有存档和设置。",
          "如需沿用旧版存档，先退出游戏，再从旧版对应操作版本的 GAME\\AZRAEL 中复制存档索引 SGDNAME.DAT 和带数字编号的 SAVE*.DAT、RANIM*.ANM、DEDCHA*.SAV、NPC*.DAT 到新版对应目录。"
        ],
        "updated": "2026-11-20",
        "file": "Azraels-Tear-Chinese.zip",
        "sha": "f291ec7f3d497fdcf8eaab3c62a7c10c765b94742d9c2dc2edfcb611fc88472a",
        "size": "11.4",
        "url": "https://github.com/eleshnorn86/eleshnorn86.github.io/releases/download/library-20261226-f8530fd53539/Azraels-Tear-Chinese.zip"
      }
    ]
  }
];
