<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { request } from '@/api'

interface Work {
  id: number
  title: string
  description: string
  url: string
  created_at: string
}

const works = ref<Work[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    works.value = await request<Work[]>('/works')
  } catch {
    works.value = []
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="works">
    <h1>作品集</h1>
    <p v-if="loading" class="tip">加载中...</p>
    <p v-else-if="works.length === 0" class="tip">暂无作品</p>
    <div v-else class="grid">
      <a
        v-for="work in works"
        :key="work.id"
        :href="work.url"
        target="_blank"
        rel="noopener"
        class="card"
      >
        <h2>{{ work.title }}</h2>
        <p>{{ work.description }}</p>
        <span class="date">{{ work.created_at.slice(0, 10) }}</span>
      </a>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.card {
  display: block;
  padding: 1.25rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: inherit;
  transition: box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.card h2 {
  margin: 0 0 0.25rem;
  font-size: 1.15rem;
}

.card p {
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
