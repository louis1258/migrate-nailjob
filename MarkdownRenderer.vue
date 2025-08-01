<template>
  <div class="markdown-renderer">
    <!-- Sử dụng v-html để render markdown đã được parse -->
    <div v-html="renderedContent" class="markdown-content"></div>
  </div>
</template>

<script>
import { defineComponent, computed } from 'vue'
import { marked } from 'marked' // Cần cài đặt: npm install marked

export default defineComponent({
  name: 'MarkdownRenderer',
  props: {
    content: {
      type: String,
      default: ''
    },
    // Tùy chọn để bật/sử dụng highlight syntax
    highlight: {
      type: Boolean,
      default: false
    }
  },
  setup(props) {
    const renderedContent = computed(() => {
      if (!props.content) return ''
      
      // Cấu hình marked options
      marked.setOptions({
        breaks: true, // Cho phép line breaks
        gfm: true, // GitHub Flavored Markdown
        sanitize: false // Cho phép HTML tags
      })
      
      return marked(props.content)
    })

    return {
      renderedContent
    }
  }
})
</script>

<style scoped>
.markdown-renderer {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  color: #333;
}

.markdown-content {
  /* Styles cho các elements markdown */
}

.markdown-content h1 {
  font-size: 2em;
  font-weight: bold;
  margin: 1em 0 0.5em 0;
  color: #2c3e50;
  border-bottom: 2px solid #eee;
  padding-bottom: 0.3em;
}

.markdown-content h2 {
  font-size: 1.5em;
  font-weight: bold;
  margin: 1em 0 0.5em 0;
  color: #34495e;
}

.markdown-content h3 {
  font-size: 1.25em;
  font-weight: bold;
  margin: 0.8em 0 0.4em 0;
  color: #34495e;
}

.markdown-content p {
  margin: 0.8em 0;
  line-height: 1.7;
}

.markdown-content ul, .markdown-content ol {
  margin: 0.8em 0;
  padding-left: 2em;
}

.markdown-content li {
  margin: 0.3em 0;
}

.markdown-content strong {
  font-weight: bold;
  color: #2c3e50;
}

.markdown-content em {
  font-style: italic;
}

.markdown-content code {
  background-color: #f8f9fa;
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
  font-size: 0.9em;
  color: #e83e8c;
}

.markdown-content pre {
  background-color: #f8f9fa;
  padding: 1em;
  border-radius: 6px;
  overflow-x: auto;
  margin: 1em 0;
  border: 1px solid #e9ecef;
}

.markdown-content pre code {
  background: none;
  padding: 0;
  color: #333;
}

.markdown-content blockquote {
  border-left: 4px solid #42b883;
  margin: 1em 0;
  padding: 0.5em 1em;
  background-color: #f8f9fa;
  color: #6c757d;
}

.markdown-content a {
  color: #42b883;
  text-decoration: none;
}

.markdown-content a:hover {
  text-decoration: underline;
}

/* Dark mode support */
.body--dark .markdown-content {
  color: #e0e0e0;
}

.body--dark .markdown-content h1,
.body--dark .markdown-content h2,
.body--dark .markdown-content h3 {
  color: #ffffff;
}

.body--dark .markdown-content code {
  background-color: #2d3748;
  color: #f56565;
}

.body--dark .markdown-content pre {
  background-color: #2d3748;
  border-color: #4a5568;
}

.body--dark .markdown-content blockquote {
  background-color: #2d3748;
  color: #a0aec0;
}
</style> 