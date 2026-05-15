"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGuard = void 0;
const common_1 = require("@nestjs/common");
class AuthGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = request.headers['authorization'];
        if (!token || !token.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Invalid Authorization Token');
        }
        return true;
    }
}
exports.AuthGuard = AuthGuard;
//# sourceMappingURL=auth.guard.js.map