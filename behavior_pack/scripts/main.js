import {
  world,
  system,
  WeatherType,
  GameMode,
  EquipmentSlot,
  EntityDamageCause,
  CommandPermissionLevel,
  CustomCommandStatus
} from "@minecraft/server";
import { ModalFormData, FormCancelationReason } from "@minecraft/server-ui";

const PROP_ACTIVE = "x1_ar_active";
const PROP_CHANCE = "x1_ar_chance";
const PROP_LANG = "x1_ar_lang";

let suppressNextWeatherRoll = false;

const CHEM_SLOTS = [
  { slot: EquipmentSlot.Head, id: "x1miya:chem_helmet", code: "H", max: 165 },
  { slot: EquipmentSlot.Chest, id: "x1miya:chem_chestplate", code: "C", max: 240 },
  { slot: EquipmentSlot.Legs, id: "x1miya:chem_leggings", code: "L", max: 225 },
  { slot: EquipmentSlot.Feet, id: "x1miya:chem_boots", code: "B", max: 195 }
];

const MSG = {
  en: {
    title: "§2§lAcid Rain",
    subtitle: "§aFind shelter or equip a full chemical protection set.",
    ended: "§bThe acid rain has ended.",
    normalRain: "§bNormal rain has started. No acid detected.",
    corroding: "§2The acid rain is corroding you!",
    underCover: "§2Acid rain is falling, but you are under cover.",
    corrosionPrefix: "§aChem suit ",
    uiTitle: "Acid Rain Settings",
    uiChance: "Acid Rain Chance (%)",
    uiLang: "Language",
    uiAction: "Weather Control",
    uiActions: ["Keep current weather", "Force Start Acid Rain", "Force Stop Rain"],
    saved: "§a[Acid Rain] Settings updated.",
    cmdPlayerOnly: "This command can only be run by a player."
  },
  ru: {
    title: "§2§lКислотный дождь",
    subtitle: "§aНайди укрытие или надень полный комплект химзащиты.",
    ended: "§bКислотный дождь закончился.",
    normalRain: "§bНачался обычный дождь. Кислоты не обнаружено.",
    corroding: "§2Кислотный дождь разъедает тебя!",
    underCover: "§2Идёт кислотный дождь, но ты под укрытием.",
    corrosionPrefix: "§aХимзащита ",
    uiTitle: "Настройки Acid Rain",
    uiChance: "Шанс кислотного дождя (%)",
    uiLang: "Язык",
    uiAction: "Управление погодой",
    uiActions: ["Не менять погоду", "Запустить кислотный дождь", "Остановить дождь"],
    saved: "§a[Acid Rain] Настройки сохранены.",
    cmdPlayerOnly: "Эту команду может выполнять только игрок."
  }
};

function getLang() {
  return world.getDynamicProperty(PROP_LANG) === "ru" ? "ru" : "en";
}

function getChance() {
  const val = world.getDynamicProperty(PROP_CHANCE);
  return typeof val === "number" ? val : 25;
}

function isAcidActive() {
  return world.getDynamicProperty(PROP_ACTIVE) === true;
}

function setAcidActive(flag) {
  world.setDynamicProperty(PROP_ACTIVE, flag);
}

function getOverworldPlayers() {
  return world.getAllPlayers().filter((p) => p.dimension.id === "minecraft:overworld");
}

function startAcidRain() {
  setAcidActive(true);
  const t = MSG[getLang()];
  for (const player of getOverworldPlayers()) {
    player.onScreenDisplay.setTitle(t.title, {
      stayDuration: 60,
      fadeInDuration: 10,
      fadeOutDuration: 20,
      subtitle: t.subtitle
    });
    player.playSound("mob.witch.throw", { volume: 0.7, pitch: 0.8 });
  }
}

function stopAcidRain() {
  if (!isAcidActive()) return;
  setAcidActive(false);
  const t = MSG[getLang()];
  for (const player of getOverworldPlayers()) {
    player.onScreenDisplay.setActionBar(t.ended);
    player.playSound("ambient.weather.rain", { volume: 0.35, pitch: 1.5 });
  }
}

function showSettingsMenu(player, retriesLeft = 20) {
  const t = MSG[getLang()];
  const form = new ModalFormData()
    .title(t.uiTitle)
    .slider(t.uiChance, 0, 100, {
      valueStep: 5,
      defaultValue: getChance()
    })
    .dropdown(t.uiLang, ["English", "Русский"], {
      defaultValueIndex: getLang() === "ru" ? 1 : 0
    })
    .dropdown(t.uiAction, t.uiActions, {
      defaultValueIndex: 0
    });

  form.show(player).then((res) => {
    if (res.canceled) {
      if (res.cancelationReason === FormCancelationReason.UserBusy && retriesLeft > 0) {
        system.runTimeout(() => showSettingsMenu(player, retriesLeft - 1), 5);
      }
      return;
    }
    if (!res.formValues) return;

    const [chance, langIdx, actionIdx] = res.formValues;
    world.setDynamicProperty(PROP_CHANCE, Number(chance));
    world.setDynamicProperty(PROP_LANG, langIdx === 1 ? "ru" : "en");

    const ow = world.getDimension("minecraft:overworld");
    if (actionIdx === 1) {
      suppressNextWeatherRoll = true;
      ow.setWeather(WeatherType.Rain, 6000);
      startAcidRain();
      system.runTimeout(() => {
        suppressNextWeatherRoll = false;
      }, 20);
    } else if (actionIdx === 2) {
      ow.setWeather(WeatherType.Clear, 6000);
      stopAcidRain();
    }
    player.sendMessage(MSG[getLang()].saved);
  }).catch(() => {});
}

// Native Bedrock Slash Command: /x1miya:acidrain (zero experiments, works without cheats for ops)
system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {
  customCommandRegistry.registerCommand(
    {
      name: "x1miya:acidrain",
      description: "Open Acid Rain settings menu (chance, language, start/stop acid rain)",
      permissionLevel: CommandPermissionLevel.GameDirectors,
      cheatsRequired: false
    },
    (origin) => {
      const player = origin.sourceEntity;
      if (!player || player.typeId !== "minecraft:player") {
        return {
          status: CustomCommandStatus.Failure,
          message: MSG[getLang()].cmdPlayerOnly
        };
      }
      system.runTimeout(() => {
        showSettingsMenu(player);
      }, 4);
      return {
        status: CustomCommandStatus.Success
      };
    }
  );
});

// Optional fallback: /scriptevent x1miya:acidrain
system.afterEvents.scriptEventReceive.subscribe((ev) => {
  if (ev.id !== "x1miya:acidrain") return;
  const player = ev.sourceEntity;
  if (!player || player.typeId !== "minecraft:player") return;
  system.runTimeout(() => showSettingsMenu(player), 4);
});

world.afterEvents.weatherChange.subscribe((ev) => {
  if (ev.dimension !== "minecraft:overworld") return;
  const rainingNow = ev.newWeather === WeatherType.Rain || ev.newWeather === WeatherType.Thunder;
  const wasRaining = ev.previousWeather === WeatherType.Rain || ev.previousWeather === WeatherType.Thunder;

  if (rainingNow && !wasRaining) {
    if (suppressNextWeatherRoll) {
      suppressNextWeatherRoll = false;
      return;
    }
    const roll = Math.random() * 100;
    if (roll < getChance()) {
      startAcidRain();
    } else {
      setAcidActive(false);
      const t = MSG[getLang()];
      for (const player of getOverworldPlayers()) {
        player.onScreenDisplay.setActionBar(t.normalRain);
      }
    }
  } else if (!rainingNow && wasRaining) {
    stopAcidRain();
  }
});

function isExposedToSky(player) {
  const loc = player.location;
  const dim = player.dimension;
  const top = dim.getTopmostBlock({ x: Math.floor(loc.x), z: Math.floor(loc.z) });
  if (!top) return true;
  return top.y <= Math.floor(loc.y) + 1;
}

function corrodeFullChemSet(player, equippable) {
  const partsSummary = [];
  for (const spec of CHEM_SLOTS) {
    const item = equippable.getEquipment(spec.slot);
    if (!item || item.typeId !== spec.id) continue;

    let unbreaking = 0;
    const ench = item.getComponent("minecraft:enchantable");
    if (ench) {
      const ub = ench.getEnchantment("unbreaking");
      if (ub) unbreaking = ub.level;
    }

    const shouldDamage = unbreaking <= 0 || Math.random() < 1 / (unbreaking + 1);
    const dur = item.getComponent("minecraft:durability");
    if (dur) {
      if (shouldDamage) {
        if (dur.damage + 1 >= dur.maxDurability) {
          equippable.setEquipment(spec.slot, undefined);
          player.playSound("random.break", { volume: 0.8, pitch: 0.8 });
          partsSummary.push(`§c${spec.code} 0/${spec.max}`);
          continue;
        }
        dur.damage += 1;
        equippable.setEquipment(spec.slot, item);
      }
      const left = Math.max(0, dur.maxDurability - dur.damage);
      partsSummary.push(`§2${spec.code} ${left}/${dur.maxDurability}`);
    }
  }
  const t = MSG[getLang()];
  player.playSound("random.fizz", { volume: 0.2, pitch: 2.0 });
  try {
    player.dimension.spawnParticle("minecraft:water_splash_particle", {
      x: player.location.x,
      y: player.location.y + 1.1,
      z: player.location.z
    });
  } catch {}
  player.onScreenDisplay.setActionBar(t.corrosionPrefix + partsSummary.join(" "));
}

// Acid rain pulse every 40 ticks (2 seconds)
system.runInterval(() => {
  if (!isAcidActive()) return;
  const t = MSG[getLang()];

  for (const player of getOverworldPlayers()) {
    const gm = player.getGameMode();
    if (gm === GameMode.Creative || gm === GameMode.Spectator) continue;

    if (!isExposedToSky(player)) {
      player.onScreenDisplay.setActionBar(t.underCover);
      continue;
    }

    const equippable = player.getComponent("minecraft:equippable");
    let pieces = 0;
    if (equippable) {
      for (const spec of CHEM_SLOTS) {
        const it = equippable.getEquipment(spec.slot);
        if (it && it.typeId === spec.id) pieces++;
      }
    }

    if (pieces === 4 && equippable) {
      corrodeFullChemSet(player, equippable);
    } else {
      player.applyDamage(1, { cause: EntityDamageCause.magic });
      player.playSound("random.fizz", { volume: 0.35, pitch: 1.8 });
      try {
        player.dimension.spawnParticle("minecraft:water_splash_particle", {
          x: player.location.x,
          y: player.location.y + 1.2,
          z: player.location.z
        });
      } catch {}
      player.onScreenDisplay.setActionBar(t.corroding);
    }
  }
}, 40);
