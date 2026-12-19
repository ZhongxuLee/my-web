<script setup lang="ts">
</script>

<template>
  <div class="about">
    <h1>关于我</h1>
    <p class="intro">
      你好，我是李中旭，一名前端开发工程师，拥有约 7 年大厂研发经验，
      技术栈覆盖 TypeScript、Vue3、微信小程序、H5、PC 后台及 Node.js 全栈开发。
    </p>
    <section>
      <h2>技术栈</h2>
      <ul>
        <li>前端：Vue3、TypeScript、Vite、Pinia、Vue Router</li>
        <li>跨端：微信小程序、H5</li>
        <li>后端：Node.js、Express</li>
        <li>其他：可视化（Canvas/SVG）、低代码 / 可视化编辑器</li>
      </ul>
    </section>
    <section>
      <h2>联系方式</h2>
      <p>欢迎通过邮件或 GitHub 与我联系。</p>
    </section>
  </div>
</template>

<style scoped>
.about h1 {
  margin-bottom: 1rem;
}

.intro {
  font-size: 1.05rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.about h2 {
  margin: 1.5rem 0 0.5rem;
}

.about ul {
  padding-left: 1.5rem;
  color: var(--text-light);
}

.about li {
  margin-bottom: 0.35rem;
}
</style>
