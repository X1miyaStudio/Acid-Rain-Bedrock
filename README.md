# 🇬🇧 Acid Rain — Minecraft Bedrock Edition

<p align="left">
  <img src="https://img.shields.io/badge/Language-English-00FF88?style=flat-square" alt="English" />
  <a href="README_RU.md"><img src="https://img.shields.io/badge/%D0%AF%D0%B7%D1%8B%D0%BA-%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9-0D1117?style=flat-square&logo=googletranslate&logoColor=white" alt="Русская версия" /></a>
</p>

![Cover](cover_en.png)

**Acid Rain (Bedrock)** transforms routine Overworld rainstorms into an authentic, high-stakes survival challenge for **Minecraft Bedrock Edition `1.21.60+ / 26.x`**. Built natively on the stable **Bedrock Script API** (`@minecraft/server 1.17.0` + `@minecraft/server-ui 1.3.0`), it runs cleanly in singleplayer, multiplayer, and Realms with **zero experimental toggles required**.

[![RealisticNode — 10% Off with code X1MIYA](https://x1miyastudio.github.io/assets/partners/realisticnode_837x80.png)](https://realisticnode.com/x1miya)

*Hosting partner (Affiliate link): Get **10% off** your Minecraft server with **[RealisticNode](https://realisticnode.com/x1miya)** — use promo code **X1MIYA** after clicking the link!*

---

## Key Features

- **Dynamic Acid Storms:** Whenever rain or thunder starts in the Overworld, there is a configurable chance (default **25%**) for it to turn into hazardous **Acid Rain** with audio-visual warnings and title alerts.
- **Sky Exposure & Shelter Detection:** Taking cover under any solid roof or building protects you automatically using native topmost-block checks — Creative and Spectator players are always ignored.
- **4-Piece Craftable Chemical Protection Suit:** Craft a full set of custom wearable Hazmat armor (**Helmet, Chestplate, Leggings, Boots**) from **Iron Ingots + Slimeballs** — featuring handcrafted **16×16 pixel-art item icons**, custom **3D armor layers** visible on your character, iron/slime repairability, and full **Unbreaking** enchantment support.
- **Live Armor Corrosion HUD:** While standing under acid rain in a complete suit, you take zero health damage while your armor gradually corrodes (`1 / (Unbreaking + 1)` chance per pulse), showing live durability telemetry right in the actionbar (`H / C / L / B`).
- **Native Bedrock Settings Menu (`!acidrain`):** Type `!acidrain` in chat to open a native `ModalFormData` settings panel where you can tune Acid Rain chance (`0% – 100%`), switch in-game language (**English / Русский**), or force start/stop acid storms for testing.
- **Zero Experimental Toggles:** One-click `.mcaddon` import automatically installs both Behavior Pack and Resource Pack.

## Chemical Protection Crafting Recipes

Craft each piece at a standard Crafting Table using **Iron Ingots (`I`)** and **Slimeballs (`S`)**:

| Armor Piece | Pattern | Protection | Durability |
| :--- | :--- | :-: | :-: |
| **Chemical Protection Helmet** | `S I S` / `I _ I` | 2 | 165 |
| **Chemical Protection Chestplate** | `S _ S` / `I S I` / `I I I` | 6 | 240 |
| **Chemical Protection Leggings** | `S I S` / `I _ I` / `I _ I` | 5 | 225 |
| **Chemical Protection Boots** | `I _ I` / `S _ S` | 2 | 195 |

## Commands & Settings

- Type **`!acidrain`** in chat to open the native Bedrock Settings UI (`Storm Chance 0–100%`, `EN / RU language`, `Force Start Acid Rain`, `Force Stop Rain`).

## Installation

1. Download **`Acid_Rain_Bedrock_v1.0.0.mcaddon`**.
2. Double-click / open the file with **Minecraft Bedrock Edition** — both the **Behavior Pack** and **Resource Pack** import automatically.
3. Open your world settings and activate both packs. **No experimental toggles needed.**

## Compatibility & Technical Details

- **Minecraft Bedrock Edition:** `1.21.60+` / `26.x` (Windows, Android, iOS, Consoles, Realms)
- **Script API:** Stable `@minecraft/server 1.17.0` & `@minecraft/server-ui 1.3.0` (no Beta APIs required)
- **License:** All Rights Reserved (free for personal play, servers, Realms, free modpacks, and videos/streams; no re-uploads or redistribution)
- **Source & Releases:** [GitHub — X1miyaStudio/Acid-Rain-Bedrock](https://github.com/X1miyaStudio/Acid-Rain-Bedrock)
- **Official Studio Hub:** [x1miyastudio.github.io](https://x1miyastudio.github.io/)
