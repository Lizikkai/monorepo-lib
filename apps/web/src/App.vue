<script setup lang="ts">
  import HelloWorld from './components/HelloWorld.vue';
  import { Button } from '@repo/ui';

  const handleClick = () => {
    alert('按钮被点击了！');
  };
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />

  <div class="button-demo">
    <h2>UI 组件库按钮演示</h2>
    <div class="button-group">
      <Button @click="handleClick">默认按钮</Button>
      <Button type="primary" @click="handleClick">主要按钮</Button>
      <Button type="success" @click="handleClick">成功按钮</Button>
      <Button type="warning" @click="handleClick">警告按钮</Button>
      <Button type="danger" @click="handleClick">危险按钮</Button>
    </div>
    <div class="button-group">
      <Button size="small" type="primary">小型按钮</Button>
      <Button size="medium" type="primary">中等按钮</Button>
      <Button size="large" type="primary">大型按钮</Button>
    </div>
    <div class="button-group">
      <Button type="primary" disabled>禁用按钮</Button>
    </div>
  </div>
</template>

<style scoped>
  .logo {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
    transition: filter 300ms;
  }
  .logo:hover {
    filter: drop-shadow(0 0 2em #646cffaa);
  }
  .logo.vue:hover {
    filter: drop-shadow(0 0 2em #42b883aa);
  }

  .button-demo {
    margin-top: 2em;
    padding: 2em;
  }

  .button-demo h2 {
    margin-bottom: 1.5em;
    color: #333;
  }

  .button-group {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
    flex-wrap: wrap;
  }
</style>
