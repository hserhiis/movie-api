"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Host = void 0;
const common_1 = require("@nestjs/common");
exports.Host = (0, common_1.createParamDecorator)((_, context) => {
    const request = context.switchToHttp().getRequest();
    return request.headers['host'];
});
//# sourceMappingURL=host.decorator.js.map