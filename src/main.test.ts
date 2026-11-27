import plugin from "@/main";
import firebot from "@crowbartools/firebot-types";

test("Validate the plugin definition", () => {
  expect(plugin).not.toBeUndefined();
  expect(plugin.manifest).not.toBeUndefined();
  expect(plugin.onLoad).not.toBeUndefined();
  expect(plugin.onUnload).not.toBeUndefined();
});

test("registers exposes the message parameter", () => {
  expect(plugin.registers).not.toBeUndefined();
  expect(plugin.registers?.variables).not.toBeUndefined();
  expect(plugin.registers?.variables?.length).toBe(2);
});

test("Validate manifest structure", () => {
    const scriptManifest = plugin.manifest;
    expect(scriptManifest).not.toBeUndefined();
    expect(scriptManifest).toHaveProperty('name', 'Unit Converter Plugin');
    expect(scriptManifest).toHaveProperty('icon');
    expect(scriptManifest).toHaveProperty('description');
    expect(scriptManifest).toHaveProperty('author');
    expect(scriptManifest).toHaveProperty('version');
    expect(scriptManifest).toHaveProperty('tags');
    expect(scriptManifest).toHaveProperty('repo', 'https://github.com/Alastor-git/firebot-unit-converter');
});

test("onLoad logs the configured messages", () => {
  plugin.onLoad?.({
    parameters: { },
  } as Parameters<NonNullable<typeof plugin.onLoad>>[0]);

  expect(firebot.logger.info).toHaveBeenCalledTimes(94);
  expect(firebot.logger.info).toHaveBeenCalledWith("Loading Unit Converter Plugin...");
  expect(firebot.logger.info).toHaveBeenCalledWith("Loading units");
  expect(firebot.logger.info).toHaveBeenCalledWith("Loading prefixes");
  expect(firebot.logger.info).toHaveBeenCalledWith("Unit Converter Plugin loaded");
  expect(firebot.logger.warn).not.toHaveBeenCalled();
  expect(firebot.logger.error).not.toHaveBeenCalled();
});

test("onUnload logs the configured messages", () => {
  plugin.onUnload?.({
    parameters: { },
  } as Parameters<NonNullable<typeof plugin.onUnload>>[0]);

  expect(firebot.logger.info).toHaveBeenCalledTimes(4);
  expect(firebot.logger.info).toHaveBeenCalledWith("Unloading Unit Plugin Converter...");
  expect(firebot.logger.info).toHaveBeenCalledWith("Unloading units");
  expect(firebot.logger.info).toHaveBeenCalledWith("Unloading prefixes");
  expect(firebot.logger.info).toHaveBeenCalledWith("Unit Converter Plugin unloaded");
  expect(firebot.logger.warn).not.toHaveBeenCalled();
  expect(firebot.logger.error).not.toHaveBeenCalled();
});