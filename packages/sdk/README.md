# @hongmongkhoinguyen/sdk

SDK chung cho client và service dùng kết nối đến các endpoint cơ bản.

Các hàm hiện có:
- `login(baseUrl, credentials)` - đăng nhập `auth-service`.
- `getUser(baseUrl, userId)` - lấy dữ liệu người dùng từ `user-service`.
- `getWorld(baseUrl)` - lấy dữ liệu thế giới từ `world-service`.
- `sendAnalyticsEvent(baseUrl, event)` - gửi sự kiện analytics tới `analytics-service`.
- `getAnalyticsMetrics(baseUrl)` - lấy metrics từ `analytics-service`.

Ví dụ:
```js
const { login, getAnalyticsMetrics, sendAnalyticsEvent } = require('@hongmongkhoinguyen/sdk');

const authBase = 'http://localhost:4000';
const analyticsBase = 'http://localhost:4019';

const auth = await login(authBase, { username: 'demo', password: 'demo' });
const metrics = await getAnalyticsMetrics(analyticsBase);
await sendAnalyticsEvent(analyticsBase, { type: 'user_login', userId: auth.userId });
```
