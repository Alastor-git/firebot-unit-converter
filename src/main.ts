import firebot, { Plugin } from "@crowbartools/firebot-types";

import * as packageInfo from "../package.json";
import { PREFIXES, UNITS } from "@shared/data";
import { UnitParser } from "@/unit-parser";
import { unitMathVariable, unitConvertVariable } from "@/variables";

type Params = {
};

const plugin: Plugin<Params> = {
  manifest: {
    name: "Unit Converter Plugin",
    description: packageInfo.description,
    icon: {
      type: "font-awesome",
      name: "fa-calculator",
      color: "#a106de",
    },
    version: packageInfo.version,
    author: packageInfo.author,
    tags: [
      "math",
      "unit",
      "units",
      "conversion",
      "convert",
      "chat",
      "temperature"
    ], 
    repo: "https://github.com/Alastor-git/firebot-unit-converter",
    minimumFirebotVersion: {major: 5, minor: 67},
  },
  registers: {
    variables: [unitMathVariable, unitConvertVariable],
  },
  onLoad: (context) => {
    firebot.logger.info("Loading Unit Converter Plugin...");

    // Register units
    firebot.logger.info("Loading units");
    UNITS.forEach((unit) => {
        UnitParser.registerUnit(unit);
    });

    // Register prefixes
    firebot.logger.info("Loading prefixes");
    PREFIXES.forEach((prefix) => {
        UnitParser.registerPrefix(prefix);
    });

    firebot.logger.info("Unit Converter Plugin loaded");
  },
  onUnload: (context) => {
    firebot.logger.info("Unloading Unit Plugin Converter...");

    firebot.logger.info("Unloading units");
    UnitParser.unregisterUnits();
    firebot.logger.info("Unloading prefixes");
    UnitParser.unregisterPrefixes();

    firebot.logger.info("Unit Converter Plugin unloaded");
  }
};

export default plugin;
