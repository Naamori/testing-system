/**
 * @description The system's id
 */
export const SYSTEM = "twilight-sword";
export const sysTitle = "Twilight Sword";

/**
 * @description A constant with MANY definitions used throughout the project
 */
export const TS = {};

/**
 * @description Translates repository paths to Foundry Data paths
 * @param {string} path - A path relative to the root of this repository
 * @returns {string} The path relative to the Foundry data folder
 */
export function systemPath(path) {
  return `systems/${SYSTEM}/${path}`;
}

/**
 * @type {Object<Attribute, string>}
 */
TS.stats = {
  strength: "TS.Stats.Strength",
  agility: "TS.Stats.Agility",
  vitality: "TS.Stats.Vitality",
  perception: "TS.Stats.Perception",
  will: "TS.Stats.Will",
  knowledge: "TS.Stats.Knowledge",
  charisma: "TS.Stats.Charisma",
  stealth: "TS.Stats.Stealth",
  hearts: "TS.Stats.Hearts",
  stamina: "TS.Stats.Stamina",
};