"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
var chalk_1 = require("chalk");
exports.logger = {
    info: function (message) {
        console.log(chalk_1.default.cyan(message));
    },
    success: function (message) {
        console.log(chalk_1.default.green(message));
    },
    warn: function (message) {
        console.log(chalk_1.default.yellow(message));
    },
    error: function (message) {
        console.log(chalk_1.default.red(message));
    }
};
