<script setup lang="ts">
  import { computed, ref } from 'vue';

  type TabKey = 'home' | 'discover' | 'profile';

  const activeTab = ref<TabKey>('home');
  const title = computed(() => {
    switch (activeTab.value) {
      case 'discover':
        return '发现';
      case 'profile':
        return '我的';
      default:
        return '首页';
    }
  });
</script>

<template>
  <div class="shell">
    <header class="header safe-top">
      <div class="header__bar">
        <div class="header__title">{{ title }}</div>
        <button class="header__action" type="button">操作</button>
      </div>
    </header>

    <main class="content">
      <section class="card">
        <h1 class="card__title">移动端布局壳子已就绪</h1>
        <p class="card__desc">
          这是一个只按移动端思路设计的页面结构：顶部栏 + 内容区 + 底部
          TabBar，并且适配刘海屏安全区。
        </p>
      </section>

      <section class="card">
        <div class="grid">
          <div class="tile">
            <div class="tile__k">宽度</div>
            <div class="tile__v">100%（桌面会居中限制最大宽度）</div>
          </div>
          <div class="tile">
            <div class="tile__k">高度</div>
            <div class="tile__v">使用 CSS 变量 --vh 修正 100vh</div>
          </div>
          <div class="tile">
            <div class="tile__k">安全区</div>
            <div class="tile__v">env(safe-area-inset-*)</div>
          </div>
          <div class="tile">
            <div class="tile__k">交互</div>
            <div class="tile__v">底部 TabBar 切换</div>
          </div>
        </div>
      </section>
    </main>

    <nav class="tabbar safe-bottom" aria-label="底部导航">
      <button
        class="tab"
        :class="{ 'tab--active': activeTab === 'home' }"
        type="button"
        @click="activeTab = 'home'"
      >
        <span class="tab__label">首页</span>
      </button>
      <button
        class="tab"
        :class="{ 'tab--active': activeTab === 'discover' }"
        type="button"
        @click="activeTab = 'discover'"
      >
        <span class="tab__label">发现</span>
      </button>
      <button
        class="tab"
        :class="{ 'tab--active': activeTab === 'profile' }"
        type="button"
        @click="activeTab = 'profile'"
      >
        <span class="tab__label">我的</span>
      </button>
    </nav>
  </div>
</template>

<style scoped>
  .shell {
    min-height: calc(var(--vh, 1vh) * 100);
    display: flex;
    flex-direction: column;
  }

  .header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(17, 24, 39, 0.06);
  }

  .header__bar {
    height: var(--header-h);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
  }

  .header__title {
    font-size: 16px;
    font-weight: 700;
  }

  .header__action {
    height: 32px;
    padding: 0 12px;
    border-radius: 10px;
    border: 1px solid rgba(17, 24, 39, 0.1);
    background: #fff;
    color: var(--text);
  }

  .content {
    flex: 1;
    padding: 12px;
    padding-bottom: calc(12px + var(--tabbar-h) + var(--safe-bottom));
  }

  .card {
    background: var(--card);
    border-radius: var(--radius);
    padding: 14px;
    box-shadow: 0 1px 0 rgba(17, 24, 39, 0.04);
  }

  .card + .card {
    margin-top: 12px;
  }

  .card__title {
    margin: 0 0 8px;
    font-size: 18px;
  }

  .card__desc {
    margin: 0;
    color: var(--muted);
    font-size: 14px;
    line-height: 1.6;
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .tile {
    border: 1px solid rgba(17, 24, 39, 0.08);
    border-radius: 12px;
    padding: 12px;
  }

  .tile__k {
    font-size: 12px;
    color: var(--muted);
  }

  .tile__v {
    margin-top: 6px;
    font-size: 14px;
    font-weight: 600;
  }

  .tabbar {
    position: sticky;
    bottom: 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    align-items: center;
    height: calc(var(--tabbar-h) + var(--safe-bottom));
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(12px);
    border-top: 1px solid rgba(17, 24, 39, 0.06);
  }

  .tab {
    height: var(--tabbar-h);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 0;
    background: transparent;
    color: var(--muted);
  }

  .tab--active {
    color: var(--primary);
    font-weight: 700;
  }

  .tab__label {
    font-size: 13px;
  }
</style>
