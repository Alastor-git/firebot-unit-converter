import firebot from "@crowbartools/firebot-types";
jest.mock("@crowbartools/firebot-types", () => ({
__esModule: true,
default: {
    logger: {
        debug: jest.fn((str: string) => console.debug(`DEBUG: ${str}`)),
        info: jest.fn((str: string) => console.info(`INFO: ${str}`)),
        warn: jest.fn((str: string) => console.warn(`WARNING: ${str}`)),
        error: jest.fn((str: string) => console.error(`ERROR: ${str}`))
    },
},
}));


const mockedFirebot = firebot as unknown as {
    logger: { 
        debug: jest.Mock,
        info: jest.Mock,
        warn: jest.Mock,
        error: jest.Mock
    };
};

beforeEach(() => {
    mockedFirebot.logger.debug.mockClear();
    mockedFirebot.logger.info.mockClear();
    mockedFirebot.logger.warn.mockClear();
    mockedFirebot.logger.error.mockClear();
});