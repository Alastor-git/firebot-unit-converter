import firebot from "@crowbartools/firebot-types";

test("tests mocks of the logger", () => {
    const expectedMessage: string = "test";
    firebot.logger.debug(expectedMessage);

    expect(firebot.logger.debug).toHaveBeenCalledTimes(1);
    expect(firebot.logger.debug).toHaveBeenCalledWith(expectedMessage);

    firebot.logger.info(expectedMessage);

    expect(firebot.logger.info).toHaveBeenCalledTimes(1);
    expect(firebot.logger.info).toHaveBeenCalledWith(expectedMessage);

    firebot.logger.warn(expectedMessage);

    expect(firebot.logger.warn).toHaveBeenCalledTimes(1);
    expect(firebot.logger.warn).toHaveBeenCalledWith(expectedMessage);

    firebot.logger.error(expectedMessage);

    expect(firebot.logger.error).toHaveBeenCalledTimes(1);
    expect(firebot.logger.error).toHaveBeenCalledWith(expectedMessage);
});

test("tests mocks reset properly", () => {
    const expectedMessage: string = "test";
    firebot.logger.debug(expectedMessage);

    expect(firebot.logger.debug).toHaveBeenCalledTimes(1);
    expect(firebot.logger.debug).toHaveBeenCalledWith(expectedMessage);

    firebot.logger.info(expectedMessage);

    expect(firebot.logger.info).toHaveBeenCalledTimes(1);
    expect(firebot.logger.info).toHaveBeenCalledWith(expectedMessage);

    firebot.logger.warn(expectedMessage);

    expect(firebot.logger.warn).toHaveBeenCalledTimes(1);
    expect(firebot.logger.warn).toHaveBeenCalledWith(expectedMessage);

    firebot.logger.error(expectedMessage);

    expect(firebot.logger.error).toHaveBeenCalledTimes(1);
    expect(firebot.logger.error).toHaveBeenCalledWith(expectedMessage);
});