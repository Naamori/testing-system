// Import Document Classes.
import { TSActor } from "./documents/actors/actor.mjs";
// Import helper/utility classes and constants.
// import { preloadHandlebarsTemplates } from "./helpers/templates.mjs";
import { TS, sysTitle } from "./helpers/config.mjs";
// import { ACTOR_DATA_MODELS } from "./data/actors/index.mjs";

/* -------------------------------------------- */
/*  Init Hook                                   */
/* -------------------------------------------- */

Hooks.once("init", () => {
  console.log(`${sysTitle} | Initializing ${sysTitle} Core`);

	// Place our classes in their own namespace for later reference.
  game.TS = { TSActor };

  CONFIG.TS = TS;

  /**
   * Set an initiative formula for the system
   * @type {String}
   */
  CONFIG.Combat.initiative = {
    formula: "13-1d12",
    decimals: 0,
  };
});

Handlebars.registerHelper("log", function (something) {
  console.log(something);
});
