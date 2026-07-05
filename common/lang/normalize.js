import zhCommon from "./lang.json";
import commonKeyFallbacks from "./common-key-fallbacks";
import commonKeypathAliases from "./common-keypath-aliases";
import commonThFallbacks from "./common-th-fallbacks";
import commonEnFallbacks from "./common-en-fallbacks";

function isPlainObject(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function getByKeypath(source, keypath) {
  if (!keypath) {
    return undefined;
  }
  return keypath.split(".").reduce((value, key) => {
    if (!isPlainObject(value) && typeof value !== "string") {
      return undefined;
    }
    return value && value[key];
  }, source);
}

function getAliasValue(source, keypath) {
  const directValue = getByKeypath(source, keypath);
  if (directValue !== undefined && directValue !== null && directValue !== "") {
    return directValue;
  }

  return getByKeypath(source, `common.${keypath}`);
}

export function normalizeLangData(data, locale = "zhHans") {
  const source = isPlainObject(data) ? data : {};
  const normalized = {
    ...source,
  };
  const common = {
    ...(isPlainObject(source.common) ? source.common : {}),
  };

  const fallbackCommon = {
    ...zhCommon,
    ...commonKeyFallbacks,
  };
  const localeFallbackCommon =
    locale === "th"
      ? { ...fallbackCommon, ...commonThFallbacks }
      : locale === "en"
        ? { ...fallbackCommon, ...commonEnFallbacks }
        : fallbackCommon;
  const keys = Array.from(
    new Set([
      ...Object.keys(fallbackCommon),
      ...Object.keys(commonThFallbacks),
      ...Object.keys(commonEnFallbacks),
      ...Object.keys(commonKeypathAliases),
    ])
  );

  keys.forEach((key) => {
    if (common[key] !== undefined && common[key] !== null && common[key] !== "") {
      return;
    }

    const aliasValue = getAliasValue(source, commonKeypathAliases[key]);
    const fallbackValue = localeFallbackCommon[key];
    if (aliasValue !== undefined && aliasValue !== null && aliasValue !== "") {
      common[key] = aliasValue;
    } else if (fallbackValue !== undefined && fallbackValue !== null && fallbackValue !== "") {
      common[key] = fallbackValue;
    }
  });

  normalized.common = common;
  return normalized;
}
