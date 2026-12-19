<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { request } from '@/api'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()

// 登录表单
const loginForm = reactive({ username: '', password: '' })
const loginError = ref('')

// 数据
interface Post {
  id: number
  title: string
  summary: string
  content: string
}
interface Work {
  id: number
  title: string
  description: string
  url: string
}

const posts = ref<Post[]>([])
const works = ref<Work[]>([])

const activeTab = ref<'posts' | 'works'>('posts')

// 编辑状态
const editingPost = ref<Post | null>(null)
const editingWork = ref<Work | null>(null)
const postForm = reactive({ title: '', summary: '', content: '' })
const workForm = reactive({ title: '', description: '', url: '' })

async function loadData() {
  if (!auth.isLoggedIn) return
  const [p, w] = await Promise.all([
    request<Post[]>('/posts'),
    request<Work[]>('/works'),
  ])
  posts.value = p
  works.value = w
}

async function handleLogin() {
  loginError.value = ''
  try {
    await auth.login(loginForm.username, loginForm.password)
    await loadData()
  } catch (e: any) {
    loginError.value = e.message
  }
}

function logout() {
  auth.logout()
  posts.value = []
  works.value = []
}

// 文章操作
function newPost() {
  editingPost.value = { id: 0, title: '', summary: '', content: '' }
  Object.assign(postForm, { title: '', summary: '', content: '' })
}

function editPost(p: Post) {
  editingPost.value = p
  Object.assign(postForm, { title: p.title, summary: p.summary, content: p.content })
}

async function savePost() {
  if (editingPost.value!.id === 0) {
    await request('/posts', { method: 'POST', body: JSON.stringify(postForm) })
  } else {
    await request(`/posts/${editingPost.value!.id}`, {
      method: 'PUT',
      body: JSON.stringify(postForm),
    })
  }
  editingPost.value = null
  await loadData()
}

async function deletePost(id: number) {
  if (!confirm('确定删除这篇文章？')) return
  await request(`/posts/${id}`, { method: 'DELETE' })
  await loadData()
}

// 作品操作
function newWork() {
  editingWork.value = { id: 0, title: '', description: '', url: '' }
  Object.assign(workForm, { title: '', description: '', url: '' })
}

function editWork(w: Work) {
  editingWork.value = w
  Object.assign(workForm, { title: w.title, description: w.description, url: w.url })
}

async function saveWork() {
  if (editingWork.value!.id === 0) {
    await request('/works', { method: 'POST', body: JSON.stringify(workForm) })
  } else {
    await request(`/works/${editingWork.value!.id}`, {
      method: 'PUT',
      body: JSON.stringify(workForm),
    })
  }
  editingWork.value = null
  await loadData()
}

async function deleteWork(id: number) {
  if (!confirm('确定删除这个作品？')) return
  await request(`/works/${id}`, { method: 'DELETE' })
  await loadData()
}

onMounted(() => {
  if (auth.isLoggedIn) loadData()
})
</script>

<template>
  <div class="admin">
    <h1>后台管理</h1>

    <!-- 登录界面 -->
    <div v-if="!auth.isLoggedIn" class="login-box">
      <h2>登录</h2>
      <form @submit.prevent="handleLogin">
        <input v-model="loginForm.username" placeholder="用户名" required />
        <input
          v-model="loginForm.password"
          type="password"
          placeholder="密码"
          required
        />
        <p v-if="loginError" class="error">{{ loginError }}</p>
        <button type="submit" class="btn btn-primary">登录</button>
      </form>
    </div>

    <!-- 管理界面 -->
    <template v-else>
      <div class="toolbar">
        <div class="tabs">
          <button
            :class="{ active: activeTab === 'posts' }"
            @click="activeTab = 'posts'"
          >
            文章管理
          </button>
          <button
            :class="{ active: activeTab === 'works' }"
            @click="activeTab = 'works'"
          >
            作品管理
          </button>
        </div>
        <button class="btn btn-logout" @click="logout">退出登录</button>
      </div>

      <!-- 文章管理 -->
      <div v-if="activeTab === 'posts'" class="section">
        <button class="btn btn-primary" @click="newPost">+ 新建文章</button>

        <div v-if="editingPost" class="form-box">
          <h3>{{ editingPost.id === 0 ? '新建文章' : '编辑文章' }}</h3>
          <input v-model="postForm.title" placeholder="标题" />
          <input v-model="postForm.summary" placeholder="摘要" />
          <textarea
            v-model="postForm.content"
            placeholder="正文内容"
            rows="8"
          ></textarea>
          <div class="form-actions">
            <button class="btn btn-primary" @click="savePost">保存</button>
            <button class="btn" @click="editingPost = null">取消</button>
          </div>
        </div>

        <ul class="list">
          <li v-for="p in posts" :key="p.id">
            <div class="item-info">
              <strong>{{ p.title }}</strong>
              <span>{{ p.summary }}</span>
            </div>
            <div class="item-actions">
              <button @click="editPost(p)">编辑</button>
              <button class="danger" @click="deletePost(p.id)">删除</button>
            </div>
          </li>
        </ul>
      </div>

      <!-- 作品管理 -->
      <div v-if="activeTab === 'works'" class="section">
        <button class="btn btn-primary" @click="newWork">+ 新建作品</button>

        <div v-if="editingWork" class="form-box">
          <h3>{{ editingWork.id === 0 ? '新建作品' : '编辑作品' }}</h3>
          <input v-model="workForm.title" placeholder="标题" />
          <input v-model="workForm.url" placeholder="链接地址（http://...）" />
          <textarea
            v-model="workForm.description"
            placeholder="项目描述"
            rows="5"
          ></textarea>
          <div class="form-actions">
            <button class="btn btn-primary" @click="saveWork">保存</button>
            <button class="btn" @click="editingWork = null">取消</button>
          </div>
        </div>

        <ul class="list">
          <li v-for="w in works" :key="w.id">
            <div class="item-info">
              <strong>{{ w.title }}</strong>
              <span>{{ w.description }}</span>
            </div>
            <div class="item-actions">
              <button @click="editWork(w)">编辑</button>
              <button class="danger" @click="deleteWork(w.id)">删除</button>
            </div>
          </li>
        </ul>
      </div>
    </template>
  </div>
</template>

<style scoped>
.login-box {
  max-width: 360px;
  margin: 2rem auto;
  padding: 2rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
}

.login-box form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

input,
textarea {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 0.95rem;
  font-family: inherit;
}

.error {
  color: #dc2626;
  font-size: 0.9rem;
  margin: 0;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.tabs {
  display: flex;
  gap: 0.5rem;
}

.tabs button {
  padding: 0.5rem 1rem;
  border: 1px solid var(--border);
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
}

.tabs button.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.btn-logout {
  background: #fff;
  border: 1px solid var(--border);
}

.section {
  margin-top: 1rem;
}

.form-box {
  margin: 1rem 0;
  padding: 1rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
}

.list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 6px;
}

.item-info {
  display: flex;
  flex-direction: column;
}

.item-info span {
  color: var(--text-light);
  font-size: 0.85rem;
}

.item-actions {
  display: flex;
  gap: 0.5rem;
}

.item-actions button {
  padding: 0.3rem 0.75rem;
  border: 1px solid var(--border);
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
}

.item-actions button.danger {
  color: #dc2626;
}
</style>
