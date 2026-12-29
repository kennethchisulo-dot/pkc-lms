"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const app_module_1 = require("./app.module");
const all_exceptions_filter_1 = require("./common/filters/all-exceptions.filter");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const transform_interceptor_1 = require("./common/interceptors/transform.interceptor");
async function bootstrap() {
    const logger = new common_1.Logger('Bootstrap');
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api/v1');
    app.use((0, helmet_1.default)());
    app.use((0, compression_1.default)());
    app.enableCors({
        origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
        credentials: true,
        methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
        exceptionFactory: (errors) => {
            const formatted = errors.map((error) => ({
                field: error.property,
                messages: Object.values(error.constraints || {}),
            }));
            return new common_1.BadRequestException({
                statusCode: 400,
                message: 'Validation failed',
                errors: formatted,
            });
        },
    }));
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter(logger), new http_exception_filter_1.HttpExceptionFilter(logger));
    app.useGlobalInterceptors(new transform_interceptor_1.TransformInterceptor());
    if (process.env.SHOW_SWAGGER_UI !== 'false') {
        const config = new swagger_1.DocumentBuilder()
            .setTitle('PKC Legal Management System API')
            .setDescription('RESTful API for PKC Legal Management System')
            .setVersion('1.0.0')
            .addServer(process.env.BACKEND_URL || 'http://localhost:3001', 'Development')
            .addBearerAuth({
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            name: 'JWT',
            description: 'Enter JWT token',
            in: 'header',
        }, 'bearer')
            .addBasicAuth()
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api/docs', app, document, {
            swaggerOptions: {
                persistAuthorization: true,
                docExpansion: 'list',
            },
        });
    }
    const port = process.env.BACKEND_PORT || 3001;
    const host = process.env.BACKEND_HOST || '0.0.0.0';
    await app.listen(port, host, () => {
        logger.log(`Application is running on ${host}:${port}`);
        if (process.env.SHOW_SWAGGER_UI !== 'false') {
            logger.log(`API documentation available at http://localhost:${port}/api/docs`);
        }
    });
}
bootstrap().catch((error) => {
    console.error('Failed to start application:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map