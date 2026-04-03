export type ItemCategory = "kimono" | "obi" | "obiage" | "obijime";

export type KimonoType =
  | "houmongi"
  | "komon"
  | "tsumugi"
  | "momen"
  | "yukata"
  | "iromuji";

export type SeasonType = "awase" | "hitoe" | "usumono";

export type Material = "silk" | "polyester" | "cotton" | "linen" | "blend";

export type ColorTone = "warm" | "cool" | "fresh" | "neutral";

export type Purpose = "tea_ceremony" | "lesson" | "dinner" | "casual";

export type Mood = "gorgeous" | "calm" | "fresh" | "any";

export type Weather = "sunny" | "cloudy" | "rainy" | "snowy";

export interface KimonoItem {
  id: string;
  name: string;
  category: ItemCategory;
  kimonoType?: KimonoType;
  season: SeasonType[];
  material: Material;
  colorTone: ColorTone;
  color: string;
}

export interface Suggestion {
  kimono?: KimonoItem;
  obi?: KimonoItem;
  obiage?: KimonoItem;
  obijime?: KimonoItem;
  reasons: string[];
  advice: string;
  isPartial: boolean;
}

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  kimono: "着物",
  obi: "帯",
  obiage: "帯揚げ",
  obijime: "帯締め",
};

export const KIMONO_TYPE_LABELS: Record<KimonoType, string> = {
  houmongi: "訪問着",
  komon: "小紋",
  tsumugi: "紬",
  momen: "木綿",
  yukata: "浴衣",
  iromuji: "色無地",
};

export const SEASON_LABELS: Record<SeasonType, string> = {
  awase: "袷",
  hitoe: "単衣",
  usumono: "薄物",
};

export const MATERIAL_LABELS: Record<Material, string> = {
  silk: "絹",
  polyester: "ポリエステル",
  cotton: "木綿",
  linen: "麻",
  blend: "混紡",
};

export const COLOR_TONE_LABELS: Record<ColorTone, string> = {
  warm: "暖色系",
  cool: "寒色系",
  fresh: "さわやか系",
  neutral: "中間色",
};

export const PURPOSE_LABELS: Record<Purpose, string> = {
  tea_ceremony: "お茶会",
  lesson: "お稽古",
  dinner: "食事会",
  casual: "普段着",
};

export const MOOD_LABELS: Record<Mood, string> = {
  gorgeous: "華やか",
  calm: "落ち着いた",
  fresh: "さわやか",
  any: "おまかせ",
};

export const WEATHER_LABELS: Record<Weather, string> = {
  sunny: "晴れ",
  cloudy: "曇り",
  rainy: "雨",
  snowy: "雪",
};
