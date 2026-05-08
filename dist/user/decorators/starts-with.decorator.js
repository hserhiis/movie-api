"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StartsWith = StartsWith;
const class_validator_1 = require("class-validator");
function StartsWith(prefix, validationOptions) {
    return (object, propertyName) => {
        (0, class_validator_1.registerDecorator)({
            name: 'startsWith',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            validator: {
                validate(value, args) {
                    return typeof value === 'string' && value.startsWith(prefix);
                },
                defaultMessage(args) {
                    return `Property ${args?.property} must start with ${prefix}. (Current value: ${args?.value})`;
                }
            }
        });
    };
}
//# sourceMappingURL=starts-with.decorator.js.map