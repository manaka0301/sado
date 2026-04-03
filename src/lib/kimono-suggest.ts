import type {
  KimonoItem,
  SeasonType,
  Weather,
  Purpose,
  Mood,
  Suggestion,
  KimonoType,
  ColorTone,
} from "./kimono-types";
import { SEASON_LABELS } from "./kimono-types";

export function getSeason(month: number): SeasonType {
  if (month === 6 || month === 9) return "hitoe";
  if (month === 7 || month === 8) return "usumono";
  return "awase";
}

const PURPOSE_TYPES: Record<Purpose, KimonoType[]> = {
  tea_ceremony: ["houmongi", "iromuji"],
  lesson: ["komon", "tsumugi"],
  dinner: ["houmongi", "komon"],
  casual: ["tsumugi", "momen", "yukata"],
};

const MOOD_TONES: Record<Mood, ColorTone[]> = {
  gorgeous: ["warm"],
  calm: ["cool"],
  fresh: ["fresh"],
  any: ["warm", "cool", "fresh", "neutral"],
};

function filterBySeason(items: KimonoItem[], season: SeasonType) {
  return items.filter((item) => item.season.includes(season));
}

function filterByPurpose(items: KimonoItem[], purpose: Purpose) {
  const types = PURPOSE_TYPES[purpose];
  return items.filter(
    (item) => !item.kimonoType || types.includes(item.kimonoType)
  );
}

function filterByMood(items: KimonoItem[], mood: Mood) {
  if (mood === "any") return items;
  const tones = MOOD_TONES[mood];
  return items.filter((item) => tones.includes(item.colorTone));
}

function sortByMaterial(items: KimonoItem[], weather: Weather) {
  if (weather !== "rainy" && weather !== "snowy") return items;
  return [...items].sort((a, b) => {
    const aScore = a.material === "polyester" ? 0 : 1;
    const bScore = b.material === "polyester" ? 0 : 1;
    return aScore - bScore;
  });
}

function pickBest(items: KimonoItem[]): KimonoItem | undefined {
  return items[0];
}

function buildReasons(
  season: SeasonType,
  weather: Weather,
  purpose: Purpose,
  mood: Mood,
  month: number
): string[] {
  const reasons: string[] = [];

  reasons.push(`${month}月は${SEASON_LABELS[season]}の季節です。`);

  if (weather === "rainy") {
    reasons.push("雨の日はポリエステル素材が安心です。");
  } else if (weather === "snowy") {
    reasons.push("雪の日はポリエステル素材がおすすめです。");
  }

  const purposeMap: Record<Purpose, string> = {
    tea_ceremony: "お茶会には訪問着や色無地が適しています。",
    lesson: "お稽古には小紋や紬が動きやすく便利です。",
    dinner: "食事会には訪問着や小紋で華やかに。",
    casual: "普段着には紬や木綿でリラックスして。",
  };
  reasons.push(purposeMap[purpose]);

  return reasons;
}

function getAdvice(purpose: Purpose, weather: Weather): string {
  if (weather === "rainy" || weather === "snowy") {
    return "雨・雪の日は草履カバーや雨用の草履を用意しましょう。絹の着物は水に弱いのでご注意ください。";
  }
  if (purpose === "tea_ceremony") {
    return "お茶会では白い足袋を忘れずに。アクセサリーは控えめにし、爪は短く整えておきましょう。";
  }
  if (purpose === "lesson") {
    return "お稽古では動きやすさも大切です。帯は半幅帯でもOKな場合があります。";
  }
  return "季節感を大切に、小物で遊び心を加えるとコーディネートが楽しくなります。";
}

export function suggest(
  allItems: KimonoItem[],
  month: number,
  weather: Weather,
  purpose: Purpose,
  mood: Mood
): Suggestion[] {
  const season = getSeason(month);

  const kimonos = allItems.filter((i) => i.category === "kimono");
  const obis = allItems.filter((i) => i.category === "obi");
  const obiages = allItems.filter((i) => i.category === "obiage");
  const obijimes = allItems.filter((i) => i.category === "obijime");

  const reasons = buildReasons(season, weather, purpose, mood, month);
  const advice = getAdvice(purpose, weather);

  function findItems(
    items: KimonoItem[],
    strict: boolean
  ): KimonoItem | undefined {
    let filtered = filterBySeason(items, season);
    if (strict) {
      filtered = filterByPurpose(filtered, purpose);
      filtered = filterByMood(filtered, mood);
    }
    filtered = sortByMaterial(filtered, weather);
    return pickBest(filtered) || (strict ? undefined : pickBest(items));
  }

  // Pattern 1: strict
  const s1: Suggestion = {
    kimono: findItems(kimonos, true),
    obi: findItems(obis, true),
    obiage: findItems(obiages, true),
    obijime: findItems(obijimes, true),
    reasons,
    advice,
    isPartial: false,
  };

  // If strict result has no kimono, try relaxed
  if (!s1.kimono) {
    s1.kimono = findItems(kimonos, false);
    s1.obi = findItems(obis, false);
    s1.obiage = findItems(obiages, false);
    s1.obijime = findItems(obijimes, false);
    s1.isPartial = true;
    if (s1.isPartial && s1.kimono) {
      s1.reasons.push("条件に完全一致するアイテムが少ないため、近い条件で提案しています。");
    }
  }

  const results: Suggestion[] = [s1];

  // Pattern 2: try different mood or relaxed
  const altMoodItems = kimonos.filter((i) => {
    const inSeason = i.season.includes(season);
    const differentFromS1 = !s1.kimono || i.id !== s1.kimono.id;
    return inSeason && differentFromS1;
  });

  if (altMoodItems.length > 0) {
    const sorted = sortByMaterial(altMoodItems, weather);
    const altKimono = sorted[0];

    const altObis = obis.filter((i) => !s1.obi || i.id !== s1.obi.id);
    const altObiages = obiages.filter(
      (i) => !s1.obiage || i.id !== s1.obiage.id
    );
    const altObijimes = obijimes.filter(
      (i) => !s1.obijime || i.id !== s1.obijime.id
    );

    const s2: Suggestion = {
      kimono: altKimono,
      obi: pickBest(sortByMaterial(filterBySeason(altObis, season), weather)) ||
        pickBest(altObis),
      obiage:
        pickBest(
          sortByMaterial(filterBySeason(altObiages, season), weather)
        ) || pickBest(altObiages),
      obijime:
        pickBest(
          sortByMaterial(filterBySeason(altObijimes, season), weather)
        ) || pickBest(altObijimes),
      reasons: [...reasons, "別の組み合わせもご提案します。"],
      advice,
      isPartial: false,
    };

    if (s2.kimono) {
      results.push(s2);
    }
  }

  return results;
}

export async function fetchWeather(
  lat: number,
  lon: number
): Promise<Weather> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code&timezone=Asia%2FTokyo`;
  const res = await fetch(url);
  if (!res.ok) return "sunny";
  const data = await res.json();
  const code: number = data.current?.weather_code ?? 0;

  // WMO weather codes
  if (code >= 71) return "snowy"; // snow
  if (code >= 51) return "rainy"; // drizzle/rain
  if (code >= 3) return "cloudy"; // overcast/cloudy
  return "sunny";
}
