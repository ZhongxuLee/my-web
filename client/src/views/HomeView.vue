<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { request } from '@/api'

interface Post {
  id: number
  title: string
  summary: string
  created_at: string
}

const posts = ref<Post[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const data = await request<Post[]>('/posts')
    posts.value = data
  } catch (e: any) {
    // 后端未启动时静默处理，展示空状态
    error.value = e.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <h1>你好，我是 <span class="highlight">李中旭</span></h1>
      <p class="subtitle">前端开发工程师 · 专注 Vue / TypeScript / 可视化</p>
      <p class="desc">
        欢迎来到我的个人网站，这里记录我的技术文章和项目作品。
      </p>
    </section>

    <section class="latest">
      <h2>最新文章</h2>
      <p v-if="loading" class="tip">加载中...</p>
      <p v-else-if="error && posts.length === 0" class="tip">
        暂无文章，稍后在后台添加内容后即可展示
      </p>
      <div v-else class="post-list">
        <router-link
          v-for="post in posts"
          :key="post.id"
          :to="`/blog/${post.id}`"
          class="post-item"
        >
          <h3>{{ post.title }}</h3>
          <p>{{ post.summary }}</p>
          <span class="date">{{ post.created_at.slice(0, 10) }}</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 4rem 0 3rem;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.highlight {
  color: var(--primary);
}

.subtitle {
  font-size: 1.1rem;
  color: var(--text-light);
  margin: 0.5rem 0;
}

.desc {
  color: var(--text-light);
}

.latest {
  margin-top: 2rem;
}

.latest h2 {
  margin-bottom: 1rem;
}

.tip {
  color: var(--text-light);
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-item {
  display: block;
  padding: 1rem 1.25rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: inherit;
  transition: box-shadow 0.2s;
}

.post-item:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.post-item h3 {
  margin: 0 0 0.25rem;
}

.post-item p {
  margin: 0 0 0.5rem;
  color: var(--text-light);
}

.date {
  font-size: 0.85rem;
  color: #999;
}
</style>
