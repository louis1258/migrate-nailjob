<template>
  <div class="simple-markdown" v-html="renderedContent"></div>
</template>

<script>
import { defineComponent, computed } from 'vue'
import { marked } from 'marked'

export default defineComponent({
  name: 'SimpleMarkdown',
  props: {
    content: {
      type: String,
      default: ''
    }
  },
  setup(props) {
    // Cấu hình marked cơ bản
    marked.setOptions({
      breaks: true,
      gfm: true
    })

    const renderedContent = computed(() => {
      if (!props.content) return ''
      return marked(props.content)
    })

    return {
      renderedContent
    }
  }
})
</script>

<style scoped>
.simple-markdown {
  line-height: 1.6;
  color: #333;
}

.simple-markdown h1,
.simple-markdown h2,
.simple-markdown h3,
.simple-markdown h4,
.simple-markdown h5,
.simple-markdown h6 {
  margin: 1em 0 0.5em 0;
  font-weight: bold;
  color: #2c3e50;
}

.simple-markdown h1 { font-size: 1.8em; }
.simple-markdown h2 { font-size: 1.5em; }
.simple-markdown h3 { font-size: 1.3em; }

.simple-markdown p {
  margin: 0.8em 0;
}

.simple-markdown ul,
.simple-markdown ol {
  margin: 0.8em 0;
  padding-left: 2em;
}

.simple-markdown li {
  margin: 0.3em 0;
}

.simple-markdown strong {
  font-weight: bold;
}

.simple-markdown em {
  font-style: italic;
}

.simple-markdown code {
  background-color: #f8f9fa;
  padding: 0.2em 0.4em;
  border-radius: 3px;
  font-family: monospace;
  font-size: 0.9em;
}

.simple-markdown blockquote {
  border-left: 4px solid #42b883;
  margin: 1em 0;
  padding: 0.5em 1em;
  background-color: #f8f9fa;
  color: #6c757d;
}
</style> 