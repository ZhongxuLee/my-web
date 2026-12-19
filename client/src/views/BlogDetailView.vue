<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { request } from '@/api'

interface Post {
  id: number
  title: string
  content: string
  created_at: string
}

const route = useRoute()
const post = ref<Post | null>(null)
const loading = ref(true)

onMounted(async () => {
  try {
    post.value = await request<Post>(`/posts/${route.params.id}`)
  } catch {
    post.value = null
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="detail">
    <p v-if="loading" class="tip">加载中...</p>
    <p v-else-if="!post" class="tip">文章不存在</p>
    <template v-else>
      <h1>{{ post.title }}</h1>
      <p class="date">发布于 {{ post.created_at.slice(0, 10) }}</p>
      <div class="content">{{ post.content }}</div>
      <router-link to="/blog" class="back">← 返回文章列表</router-link>
    </template>
  </div>
</template>

<style scoped>
.detail h1 {
  margin-bottom: 0.25rem;
}

.date {
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.content {
  white-space: pre-wrap;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.back {
  display: inline-block;
}

.tip {
  color: var(--text-light);
}
</style>
