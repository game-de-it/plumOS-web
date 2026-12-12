const projectGroups = {
  handhelds: [
    {
      repo: "plumOS-RGDS", device: "Anbernic RG DS", chip: "RK3568", install: "sdImage", image: "rgds",
      romStorage: { card: "sdCardFat", volume: "PLUMOS" }
    },
    {
      repo: "plumOS-V90S_V2", device: "POWKIDDY V90S", chip: "A133 P", install: "sdImage", image: "v90s",
      romStorage: { card: "sd1Fat", volume: "PLUMOS", secondary: "sd2Preferred" },
      fact: ["network", ["Supported USB Wi-Fi adapter", "対応するUSB Wi-Fiアダプターを使用"]]
    },
    {
      repo: "plumOS-XU20V32", device: "MagicX XU20 V32", chip: "A133 P", install: "sdImage", image: "v32",
      romStorage: { card: "sd1Fat", volume: "PLUMOS", secondary: "sd2Preferred" },
      fact: ["display", "1024 × 768"]
    },
    {
      repo: "plumOS-MF", device: "Miyoo Flip", chip: "RK3566", install: "sdArchive", image: "catalog-miyoo-flip",
      romStorage: { card: "sdCardFat" },
      fact: ["cardUse", ["One card for system and user data", "システムとデータは同じSDカード"]]
    },
    {
      repo: "plumOS-mini-PLUS", device: "GKD mini PLUS", chip: "RK3566", install: "sdImage", image: "mini", branch: "mini-plus-port",
      romStorage: { card: "sd1Fat", volume: "PLUMOS", secondary: "sd2Preferred" },
      fact: ["controls", ["Four function keys", "4つの機能キー"]]
    },
    {
      repo: "plumOS-Bubble", device: "GKD Bubble", chip: "RK3566", install: "sdImage", image: "catalog-gkd-bubble-ggfe",
      romStorage: { card: "sd1Fat", volume: "PLUMOS", secondary: "sd2Preferred" },
      fact: ["frontend", ["Dedicated Game Gear frontend", "Game Gear専用フロントエンド"]]
    },
    {
      repo: "plumOS-RK2020", device: "RK2020", chip: "RK3326", install: "sdImage", image: "rk2020",
      romStorage: { card: "sd1Fat", volume: "PLUMOS_USER" },
      fact: ["files", ["SFTP file transfer", "SFTPファイル転送"]]
    },
    {
      repo: "plumOS-pixel2_v2", device: "GKD Pixel2", chip: "RK3326S", install: "sdImage", image: "catalog-gkd-pixel2",
      romStorage: { card: "sd1Fat", volume: "PLUMOS_USER" },
      fact: ["sdCard", ["16 GB or larger", "16 GB以上"]]
    },
    {
      repo: "plumOS-A30", device: "Miyoo A30", chip: "A33", install: "sdArchive", image: "a30",
      romStorage: { card: "sdCardFat" },
      fact: ["apps", ["Pyxel and file manager", "Pyxelとファイルマネージャー"]]
    },
    {
      repo: "plumOS-MMF", device: "Miyoo Mini Flip", chip: "SSD202D", install: "sdArchive", branch: "master", image: "catalog-miyoo-mini-flip",
      romStorage: { card: "sdCardFat" },
      fact: ["power", ["Standby with timed shutdown", "待機とタイマーによる電源オフ"]]
    },
    {
      repo: "plumOS-RK3566", device: ["Anbernic / Powkiddy handhelds", "Anbernic / Powkiddyの携帯ゲーム機"],
      chip: "RK3566", install: "sharedImage", image: "handhelds",
      romStorage: { card: "sd1Fat", volume: "PLUMOS", secondary: "sd2FolderPriority" },
      fact: ["deviceTests", "RG353M · RG353V · RG503 · RGB30 (r1/r2) · RK2023"],
      guides: ["docs/user/devices.md", "docs/user/devices.ja.md"], guideLabel: "deviceGuide"
    },
    {
      repo: "plumOS-jz47xx_v2", device: "Anbernic RG280V / RG300X / RG350 / RG350M",
      chip: "jz47xx", install: "sharedImage", image: "jz",
      romStorage: { card: "sd1Fat", volume: "PLUMOS", secondary: "sd2Ext4FolderPriority" },
      fact: ["firstBoot", ["Model selection with the D-pad", "方向キーで使用機種を選択"]]
    },
    {
      repo: "plumOS-TRIMUI-S", device: "TRIMUI Model S / PowKiddy A66",
      chip: "F1C200S", install: "sdArchive", image: "trimui", showcaseName: "TRIMUI Model S",
      romStorage: { card: "sdCardFat" },
      fact: ["requires", ["Stock firmware v0.108", "純正ファームウェア v0.108"]],
      guides: ["docs/user/install.md", "docs/user/install.ja.md"]
    }
  ],
  music: [
    {
      repo: "plumOS-Y1", device: "Innioasis Y1 Type A", image: "y1",
      fact: ["controls", ["Scroll wheel", "スクロールホイール"]],
      guides: ["docs/en/user-guide.md", "docs/ja/user-guide.md"]
    },
    {
      repo: "plumOS-Y2", device: "Innioasis Y2", image: "y2",
      fact: ["requires", ["Stock firmware 3.2.8 layout", "純正ファームウェア 3.2.8の構成"]],
      guides: ["README.md", "README_JA.md"], guideLabel: "overview"
    },
    {
      repo: "plumOS-AP30", device: "HIDIZS AP30 Music Boy", image: "ap30",
      fact: ["format", ["Local music playback · GB, GBC, Game Gear and NES emulation", "ローカル音楽再生・GB／GBC／ゲームギア／ファミコン（NES）エミュレーション"]],
      guides: ["docs/user-guide.md", "docs/user-guide.ja.md"]
    }
  ],
  related: [
    {
      repo: "RetroS3-Watch", name: "RetroS3 Watch", device: "Waveshare ESP32-S3-Touch-AMOLED-1.8 V2", chip: "ESP32-S3", image: "watch",
      fact: ["emulation", "MSX1 · MSX2 · MSX2+"],
      guides: ["README.md", "README.ja.md"], guideLabel: "overview"
    },
    {
      repo: "playload-handheld", name: "Playload Handheld", device: "GKD Bubble / GKD Pixel2 / POWKIDDY V90S", image: "playload",
      fact: ["format", ["Offline Playload runner for plumOS", "plumOS向けのPlayloadオフライン実行環境"]],
      guides: ["README.md", "README.ja.md"]
    },
    {
      repo: "GAFE", name: "GAFE", device: "ANBERNIC RGSP", image: "gafe",
      fact: ["frontend", ["GBA frontend for StockOS v1.0.1", "StockOS v1.0.1向けGBAフロントエンド"]],
      guides: ["README.md", "README.ja.md"]
    },
    {
      repo: "mgb-native-lcd", name: "MGB Native LCD", device: "KONKR Pocket Block / GKD Pixel2", image: "mgb-lcd",
      fact: ["displayModel", ["Game Boy Pocket LCD shader for RetroArch", "Game Boy Pocketの液晶を再現するRetroArchシェーダー"]],
      guides: ["README.md", "README_JA.md"]
    },
    {
      repo: "gba-native-lcd", name: "GBA Native LCD", device: "KONKR Pocket ADVANCE (GT78-VN)", image: "gba-lcd",
      fact: ["displayModel", ["Reflective GBA LCD shader · device-specific APK", "反射型GBA液晶のシェーダー・機種専用APK"]],
      guides: ["README.md", "README_JA.md"]
    },
    {
      repo: "Pyxel-WASM-Frontend", name: "Pyxel WASM Frontend", device: "Android 8.0+", image: "pwf",
      fact: ["format", ["Offline Pyxel player with gamepad support", "ゲームパッド対応のオフラインPyxelプレイヤー"]],
      guides: ["docs/usage.md", "docs/usage.ja.md"]
    },
    {
      repo: "last-emulator-web", name: "Last Emulator", device: "MustardOS / plumOS-RN", image: "last-emulator-screenshot",
      fact: ["format", ["Science-fiction visual novel · Pyxel build", "SFビジュアルノベル・Pyxel版"]],
      website: "https://game-de-it.github.io/last-emulator-web/en/"
    },
    {
      repo: "Bit-Rate-Rush", name: "Bit-Rate-Rush", device: "plumOS-Bubble / Pyxel 2.9.3", image: "bit-rate-rush-screenshot",
      fact: ["format", ["Survival action RPG · .pyxapp", "サバイバルアクションRPG・.pyxapp"]],
      website: "https://game-de-it.github.io/bit-rate-rush-web/index.html"
    },
    {
      repo: "pfe", name: "PFE", device: "ROCKNIX / plumOS", image: "catalog-pfe",
      fact: ["frontend", ["Pyxel-based emulator launcher", "Pyxel製のエミュレーターランチャー"]],
      guides: ["README.md", "docs/ROCKNIX_JP.md"]
    },
    {
      repo: "PAI", name: "PAI", device: "ROCKNIX", chip: "RK3566", image: "voxel-pai",
      fact: ["format", ["Gamepad-operated frontend for local LLMs", "ゲームパッドで操作するローカルLLMフロントエンド"]]
    },
    {
      repo: "FunKey-OS", name: "FunKey-OS builds", device: "ANBERNIC RG Nano / miniGBA", image: "catalog-funkey-os",
      fact: ["base", ["DrUm78’s FunKey-OS", "DrUm78版 FunKey-OS"]],
      reference: "releases", guideLabel: "releases"
    },
    {
      repo: "GKDpixel_StockOS_v2", name: ["GKD Pixel StockOS v2 customization", "GKD Pixel 純正OSのカスタム版 v2"], device: "GKD Pixel",
      install: "sdImage", image: "catalog-gkd-pixel-stockos", fact: ["base", ["GKD Pixel stock OS", "GKD Pixel 純正OS"]],
      guides: ["README_EN.md", "README.md"]
    },
    {
      repo: "GPD-Pocket-POS", name: "GPD Pocket POS", device: ["Original GPD Pocket", "初代GPD Pocket"], image: "catalog-gpd-pocket-pos",
      fact: ["format", ["Pocket computer shell prototype", "小型PC向けの操作シェルの試作版"]]
    }
  ],
  resources: [
    { repo: "rg35xx", device: "ANBERNIC RG35XX (H700)", fact: ["format", ["Pyxel packages and StockOS tools", "Pyxelパッケージと純正OS向けツール"]] },
    { repo: "GameMT", device: "GameMT E5 Plus", fact: ["format", ["64-bit Android 11 notes", "64bit Android 11の資料"]] },
    { repo: "MiyooFlip", device: "Miyoo Flip", fact: ["format", ["StockOS SD2 tools and QuickNES core", "純正OSのSD2用ツールとQuickNESコア"]] },
    { repo: "trimui", device: "TRIMUI Brick / Smart Pro", fact: ["format", ["Pyxel packages and device scripts", "Pyxelパッケージと機種別スクリプト"]] },
    { repo: "mini_zero_28", device: "Mini Zero 28", fact: ["format", ["Linux SDK build notes", "Linux SDKのビルド資料"]] },
    { repo: "sf3000", device: "SF3000", fact: ["format", ["MIPS cross-compilation toolchain", "MIPS向けクロスコンパイル環境"]] },
    { repo: "MiyooA30", device: "Miyoo A30", fact: ["format", ["Stock SD image (240501)", "純正SDイメージ (240501)"]] },
    { repo: "GKD_pixel", device: "GKD Pixel", fact: ["format", ["RetroArch, GMenu2X and toolchain files", "RetroArch・GMenu2X・ツールチェーン"]] },
    { repo: "miyoomini", device: "Miyoo Mini / Mini Plus", fact: ["format", ["QuickNES core for Onion", "Onion用QuickNESコア"]] },
    { repo: "steamosEQ", device: "Steam Deck", fact: ["format", ["PipeWire EQ for the built-in speakers", "内蔵スピーカー向けのPipeWire EQ"]] },
    { repo: "rpf", device: "Retroid Pocket Flip", fact: ["format", ["Sleep-mode script for system 1.0.0.183", "システム1.0.0.183向けスリープ設定スクリプト"]] },
    { repo: "RGnano", device: "ANBERNIC RG Nano", fact: ["format", ["Device scripts and FunKey-OS releases", "機種別スクリプトとFunKey-OSの配布先"]] },
    { repo: "FunKeyOS-game_de_it", device: "ANBERNIC RG Nano", fact: ["format", ["Discontinued FunKey-OS custom build", "開発終了済みのFunKey-OSカスタム版"]] },
    { repo: "FunKey-2.3.0_GameGearPicoVer", device: "ANBERNIC RG Nano (FunKey-OS)", fact: ["format", ["FunKey-OS 2.3.0 image with Game Gear pico", "Game Gear pico入りFunKey-OS 2.3.0イメージ"]] },
    { repo: "MiyooCFW_buildroot", device: "MiyooCFW", fact: ["format", ["Buildroot toolchain source fork", "Buildrootツールチェーンのソースフォーク"]] },
    { repo: "MiyooCFW_logo", device: "MiyooCFW", fact: ["format", ["Boot logo source fork", "起動ロゴのソースフォーク"]] },
    { repo: "funkeyos-linux", device: "FunKey-OS", fact: ["format", ["Linux kernel source fork", "Linuxカーネルのソースフォーク"]] },
    { repo: "opendingux", device: "OpenDingux", fact: ["format", ["Buildroot source fork", "Buildrootのソースフォーク"]] },
    { repo: "RetroArch", device: "KONKR Pocket ADVANCE (GT78-VN)", fact: ["format", ["Source fork with a device-specific GBA LCD branch", "KONKR Pocket ADVANCE向けGBA液晶の専用ブランチを含むフォーク"]] },
    { repo: "device-quirks", device: "ChimeraOS / AYANEO / ROG Ally / GPD WIN", fact: ["format", ["Device-specific configuration fork", "機種別設定のフォーク"]] }
  ],
  archive: [
    { repo: "plumOS", device: ["Original Linux distribution", "初期のLinuxディストリビューション"] },
    { repo: "plumOS-Desktop", device: "Powkiddy RGB30", base: "dArkOS" },
    { repo: "plumOS-E5P", device: "GameMT E5 Plus", base: "JELOS" },
    { repo: "plumOS-GKD", device: "GKD Bubble / GKD mini PLUS", base: ["GKD Bubble stock OS", "GKD Bubble 純正OS"] },
    { repo: "plumOS-jz47xx", base: "OpenDingux", chip: "jz47xx" },
    { repo: "plumOS-pixel2", device: "GKD Pixel2" },
    { repo: "plumOS-R36Plus", device: "R36Plus", base: "JELOS" },
    { repo: "plumOS-RN", base: "ROCKNIX" },
    { repo: "plumOS-V90S", device: "POWKIDDY V90S", base: "Batocera" },
    { repo: "XU_MINI_M", device: "MagicX XU MINI M", fact: ["finalRelease", "plumOS XU MINI M v1.0"] },
    { repo: "MiyooCFW", device: "POWKIDDY V90", fact: ["format", ["Legacy plumOS release based on MiyooCFW 2.0.0", "MiyooCFW 2.0.0をベースにした旧plumOS"]] },
    { repo: "emulationstation_plumOS", device: ["EmulationStation fork", "EmulationStationのフォーク"] },
    { repo: "picoarch_plumOS", device: "PicoArch" }
  ]
};
