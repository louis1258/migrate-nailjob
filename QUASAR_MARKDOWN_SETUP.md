# Hướng dẫn hiển thị Markdown trong Quasar

## 1. Cài đặt dependencies

```bash
# Cài đặt thư viện markdown parser
npm install marked

# Hoặc sử dụng yarn
yarn add marked
```

## 2. Cấu trúc files

```
src/
├── components/
│   └── MarkdownRenderer.vue      # Component render markdown
├── pages/
│   └── StoreDetailPage.vue       # Page demo sử dụng markdown
└── ...
```

## 3. Cách sử dụng

### Cách 1: Sử dụng component MarkdownRenderer

```vue
<template>
  <div>
    <MarkdownRenderer :content="markdownContent" />
  </div>
</template>

<script>
import MarkdownRenderer from '@/components/MarkdownRenderer.vue'

export default {
  components: {
    MarkdownRenderer
  },
  data() {
    return {
      markdownContent: `
# Tiêu đề chính

Đây là **đoạn văn** với *định dạng* markdown.

## Danh sách
- Item 1
- Item 2
- Item 3

## Code
\`\`\`javascript
console.log('Hello World');
\`\`\`
      `
    }
  }
}
</script>
```

### Cách 2: Sử dụng trực tiếp trong template

```vue
<template>
  <div v-html="renderedMarkdown"></div>
</template>

<script>
import { marked } from 'marked'

export default {
  computed: {
    renderedMarkdown() {
      return marked(this.markdownContent)
    }
  }
}
</script>
```

## 4. Tích hợp với Quasar components

### Sử dụng trong q-card

```vue
<q-card>
  <q-card-section>
    <div class="text-h6">Store Description</div>
    <MarkdownRenderer :content="store.description" />
  </q-card-section>
</q-card>
```

### Sử dụng với q-tabs

```vue
<q-tabs v-model="tab" class="text-grey" active-color="primary">
  <q-tab name="en" label="English" />
  <q-tab name="vi" label="Tiếng Việt" />
  <q-tab name="es" label="Español" />
</q-tabs>

<q-tab-panels v-model="tab" animated>
  <q-tab-panel name="en">
    <MarkdownRenderer :content="store.description.en" />
  </q-tab-panel>
  <q-tab-panel name="vi">
    <MarkdownRenderer :content="store.description.vi" />
  </q-tab-panel>
  <q-tab-panel name="es">
    <MarkdownRenderer :content="store.description.es" />
  </q-tab-panel>
</q-tab-panels>
```

## 5. Tùy chỉnh styles

### Dark mode support

```css
/* Light mode */
.markdown-content {
  color: #333;
}

/* Dark mode */
.body--dark .markdown-content {
  color: #e0e0e0;
}
```

### Responsive design

```css
.markdown-content {
  font-size: 14px;
}

@media (min-width: 768px) {
  .markdown-content {
    font-size: 16px;
  }
}
```

## 6. Advanced features

### Syntax highlighting

```bash
npm install highlight.js
```

```vue
<script>
import { marked } from 'marked'
import hljs from 'highlight.js'

// Cấu hình syntax highlighting
marked.setOptions({
  highlight: function(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value
    }
    return hljs.highlightAuto(code).value
  }
})
</script>
```

### Custom renderer

```javascript
const renderer = new marked.Renderer()

renderer.heading = function(text, level) {
  const escapedText = text.toLowerCase().replace(/[^\w]+/g, '-')
  return `
    <h${level} id="${escapedText}">
      <a name="${escapedText}" class="anchor" href="#${escapedText}">
        <span class="header-link"></span>
      </a>
      ${text}
    </h${level}>
  `
}

marked.setOptions({ renderer })
```

## 7. Security considerations

### Sanitize HTML (recommended)

```bash
npm install dompurify
```

```vue
<script>
import { marked } from 'marked'
import DOMPurify from 'dompurify'

export default {
  computed: {
    safeMarkdown() {
      const rawHtml = marked(this.markdownContent)
      return DOMPurify.sanitize(rawHtml)
    }
  }
}
</script>
```

## 8. Performance optimization

### Lazy loading

```vue
<script>
export default {
  data() {
    return {
      markdownRenderer: null
    }
  },
  async mounted() {
    // Lazy load markdown renderer
    const { MarkdownRenderer } = await import('@/components/MarkdownRenderer.vue')
    this.markdownRenderer = MarkdownRenderer
  }
}
</script>
```

### Caching

```javascript
import { computed } from 'vue'
import { marked } from 'marked'

const markdownCache = new Map()

export function renderMarkdown(content) {
  if (markdownCache.has(content)) {
    return markdownCache.get(content)
  }
  
  const rendered = marked(content)
  markdownCache.set(content, rendered)
  return rendered
}
```

## 9. Troubleshooting

### Common issues

1. **Markdown không render**: Kiểm tra xem đã import `marked` chưa
2. **Styles không apply**: Đảm bảo CSS classes đúng
3. **XSS vulnerability**: Sử dụng DOMPurify để sanitize
4. **Performance issues**: Implement caching và lazy loading

### Debug

```vue
<template>
  <div>
    <!-- Raw markdown -->
    <pre>{{ markdownContent }}</pre>
    
    <!-- Rendered HTML -->
    <pre>{{ renderedHtml }}</pre>
    
    <!-- Final output -->
    <div v-html="renderedHtml"></div>
  </div>
</template>
``` 