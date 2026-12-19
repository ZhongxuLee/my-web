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

onMounted(async () => {
  try {
    posts.value = await request<Post[]>('/posts')
  } catch {
    posts.value = []
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="blog">
    <h1>文章</h1>
    <p v-if="loading" class="tip">加载中...</p>
    <p v-else-if="posts.length === 0" class="tip">暂无文章</p>
    <div v-else class="list">
      <router-link
        v-for="post in posts"
        :key="post.id"
        :to="`/blog/${post.id}`"
        class="item"
      >
        <h2>{{ post.title }}</h2>
        <p>{{ post.summary }}</p>
        <span class="date">{{ post.created_at.slice(0, 10) }}</span>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.item {
  display: block;
  padding: 1.25rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: inherit;
}

.item h2 {
  margin: 0 0 0.25rem;
  font-size: 1.25rem;
}

.item p {
  color: var(--text-light);
  margin: 0 0 0.5rem;
}

.date {
  font-size: 0.85rem;
  color: #999;
}

.tip {
  color: var(--text-light);
}
</style>
