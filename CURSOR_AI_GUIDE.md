# 🎯 Hướng dẫn sử dụng Cursor AI để format Markdown

## 🚀 Cách sử dụng Cursor AI

### 1. **Manual Formatting (Khuyến nghị)**

#### Bước 1: Mở Cursor IDE
- Cài đặt Cursor từ: https://cursor.sh/
- Mở Cursor IDE

#### Bước 2: Tạo file mới
```bash
# Tạo file tạm để format
touch format-description.md
```

#### Bước 3: Copy description text
```markdown
# Paste description vào file
Looking for experienced workers doing powder, dip, water hands, high income depending on ability, guaranteed salary for powder workers doing everything $1300+ & up/week, more than 7/3 split,
HIGH NAIL SALON PRICE, VERY HIGH TIP, CLASSY, CUTE WHITE AMERICAN CUSTOMERS
Shop next to STARBUCK, behind is Kroger market, opposite Giant Eagle market and many shopping centers
NO SUPPLY CHARGES, SUPPLY GUARANTEE
COMFORTABLE WORKPLACE, HOLIDAY BONUS, TURN SPLIT ON SYSTEM, NO CROWD OF WORKERS, NO PLACE FOR WORKERS FROM FAR AWAY. NEED OHIO CERTIFICATE.
Welcome long-term workers, always ready to train at any time. If you like, just come and try it for 1-2 weeks, it's still ok. Call 614-446-0606 (shop) or 984-789-8571 (Ngan). If I don't answer the phone, please leave a message. Thanks
```

#### Bước 4: Gọi Cursor AI
- **Mac**: `Cmd + K`
- **Windows**: `Ctrl + K`
- **Linux**: `Ctrl + K`

#### Bước 5: Gõ prompt
```
Format this text as markdown without headings, use bullet points for important information, make it professional and easy to read
```

#### Bước 6: Copy kết quả
Cursor AI sẽ trả về:
```markdown
Looking for experienced workers doing powder, dip, water hands, high income depending on ability, guaranteed salary for powder workers doing everything **$1300+** & up/week, more than 7/3 split.

- **HIGH NAIL SALON PRICE, VERY HIGH TIP, CLASSY, CUTE WHITE AMERICAN CUSTOMERS**

Shop next to STARBUCK, behind is Kroger market, opposite Giant Eagle market and many shopping centers.

- **NO SUPPLY CHARGES, SUPPLY GUARANTEE**

- **COMFORTABLE WORKPLACE, HOLIDAY BONUS, TURN SPLIT ON SYSTEM, NO CROWD OF WORKERS, NO PLACE FOR WORKERS FROM FAR AWAY. NEED OHIO CERTIFICATE.**

*Welcome long-term workers, always ready to train at any time. If you like, just come and try it for 1-2 weeks, it's still ok.*

**Call 614-446-0606 (shop) or 984-789-8571 (Ngan). If I don't answer the phone, please leave a message. Thanks**
```

---

### 2. **Batch Processing với Cursor AI**

#### Tạo script để extract descriptions
```javascript
// extract-descriptions.js
const { MongoClient } = require('mongodb');

async function extractDescriptions() {
  const mongoClient = new MongoClient(mongoConfig.url);
  await mongoClient.connect();
  const db = mongoClient.db(mongoConfig.dbName);
  const storesCollection = db.collection('stores');
  
  const stores = await storesCollection.find({}).toArray();
  
  console.log('📝 Descriptions to format:');
  console.log('========================');
  
  stores.forEach((store, index) => {
    if (store.description?.en) {
      console.log(`\n--- Store ${index + 1}: ${store.name} ---`);
      console.log(store.description.en);
      console.log('\n');
    }
  });
  
  await mongoClient.close();
}

extractDescriptions();
```

#### Format từng description
1. Copy từng description vào Cursor
2. Sử dụng `Cmd+K` với prompt
3. Copy kết quả vào file mới
4. Lặp lại cho tất cả descriptions

---

### 3. **Cursor AI Prompts tốt nhất**

#### Prompt cơ bản:
```
Format this text as markdown without headings, use bullet points for important information
```

#### Prompt chi tiết:
```
Format this job description as professional markdown:
- No main headings (#)
- Use bullet points (-) for important features
- Bold (**) salary information and key benefits
- Italic (*) welcome messages
- Keep contact information bold
- Make it easy to read and professional
```

#### Prompt cho đa ngôn ngữ:
```
Format this Vietnamese text as markdown:
- No headings
- Use bullet points for important information
- Bold key benefits and salary
- Keep the same meaning and information
- Make it professional and readable
```

---

### 4. **Automated Integration**

#### Tạo file template
```markdown
# description-template.md

## English
[Paste English description here]

## Vietnamese  
[Paste Vietnamese description here]

## Spanish
[Paste Spanish description here]

## Chinese
[Paste Chinese description here]
```

#### Batch processing workflow
1. Extract descriptions từ database
2. Paste vào template file
3. Format từng section với Cursor AI
4. Copy kết quả vào database

---

## 🎯 Advantages của Cursor AI

### ✅ Pros:
- **Không cần API key** - Tích hợp sẵn
- **Chất lượng cao** - Sử dụng GPT-4
- **Không có rate limit** - Dùng thoải mái
- **Privacy tốt** - Không gửi data ra ngoài
- **IDE integration** - Làm việc trực tiếp trong editor
- **Free** - Không tốn chi phí

### ❌ Cons:
- **Manual process** - Không tự động hoàn toàn
- **IDE only** - Chỉ dùng được trong Cursor
- **No API** - Không có automation API
- **Time consuming** - Cần thời gian format từng cái

---

## 🚀 Workflow tối ưu

### Step 1: Extract data
```bash
node extract-descriptions.js > descriptions.txt
```

### Step 2: Format với Cursor AI
1. Mở `descriptions.txt` trong Cursor
2. Chọn từng description
3. `Cmd+K` + prompt
4. Copy kết quả

### Step 3: Update database
```bash
node update-descriptions.js
```

---

## 💡 Tips & Tricks

### 1. **Keyboard shortcuts**
- `Cmd+K` - Gọi AI
- `Cmd+L` - Chọn line
- `Cmd+D` - Select next occurrence
- `Cmd+Shift+L` - Select all occurrences

### 2. **Efficient prompts**
- Be specific about format
- Mention language if needed
- Specify what to bold/italic
- Ask for professional tone

### 3. **Batch processing**
- Format multiple descriptions at once
- Use consistent prompts
- Keep track of progress
- Save formatted results

---

## 🎯 Kết luận

**Cursor AI là lựa chọn tốt nhất cho:**
- ✅ Format markdown không cần API key
- ✅ Chất lượng cao
- ✅ Privacy tốt
- ✅ Không có rate limit

**Phù hợp cho:**
- Small to medium projects
- One-time formatting tasks
- When you want full control
- Privacy-sensitive data

**Không phù hợp cho:**
- Large-scale automation
- Real-time processing
- High-volume tasks
- When you need API integration 