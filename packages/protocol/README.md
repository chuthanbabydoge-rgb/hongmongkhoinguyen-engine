# @universe/protocol

Thư viện định nghĩa các endpoint và contract API chung cho UNIVERSE.

Exports:
- `AUTH_LOGIN`, `USER_INFO`, `WORLD_INFO`, `ANALYTICS_EVENT`, `ANALYTICS_METRICS`
- `resolvePath(template, params)` - helper to replace `:param` placeholders in route templates.

Usage example:

```js
const { USER_INFO, resolvePath } = require('@universe/protocol');
const path = resolvePath(USER_INFO, { id: 'user-1' }); // '/users/user-1'
```
