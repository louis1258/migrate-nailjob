# Hướng dẫn cài đặt Gemini API

## 1. Lấy API Key miễn phí

1. Truy cập [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Đăng nhập bằng tài khoản Google của bạn
3. Click "Create API Key"
4. Copy API key được tạo ra

## 2. Cập nhật API Key trong code

Thay thế `YOUR_GEMINI_API_KEY_HERE` trong file `updateDescription.js` bằng API key thật của bạn:

```javascript
const genAI = new GoogleGenerativeAI('AIzaSyB...'); // API key thật của bạn
```

## 3. Chạy script

```bash
node updateDescription.js
```

## 4. Giới hạn miễn phí của Gemini API

- **15 requests per minute** (rate limit)
- **1,500 requests per day** (quota)
- **Không cần thẻ tín dụng** để bắt đầu

## 5. So sánh với OpenAI

| Tính năng | Gemini (Miễn phí) | OpenAI (Miễn phí) |
|-----------|-------------------|-------------------|
| Rate limit | 15 req/min | 3 req/min |
| Daily quota | 1,500 req/day | $5 credit |
| Cần thẻ tín dụng | Không | Có |
| Model chất lượng | Gemini Pro | GPT-3.5-turbo |

## 6. Lưu ý bảo mật

- Không commit API key lên Git
- Sử dụng environment variables trong production
- API key có thể được reset nếu cần 