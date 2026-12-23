<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed, onMounted, nextTick, watch } from 'vue'
import { useRoute, useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import LandingPage from './LandingPage.vue'
import NavbarSocial from './components/NavbarSocial.vue'
import LangSwitcher from './components/LangSwitcher.vue'
import { useI18n } from './i18n'

const { t } = useI18n()
const route = useRoute()
const { isDark } = useData()
const isHome = computed(() => ['/', '/index.html', withBase('/'), withBase('/index.html')].includes(route.path))

function replayLogo(e: MouseEvent) {
  const img = e.currentTarget as HTMLImageElement
  const base = img.src.split('?')[0]
  img.src = base + '?v=' + Date.now()
}

// 同步 LandingPage 的主题状态到 VitePress
onMounted(() => {
  // 从 localStorage 读取主题设置
  const kkbarDark = localStorage.getItem('kkbar-dark')
  if (kkbarDark !== null) {
    const dark = kkbarDark === 'true'
    isDark.value = dark
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', dark)
    }
  }
})

// 监听 VitePress 主题变化，同步到 localStorage
watch(isDark, (dark) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('kkbar-dark', String(dark))
    localStorage.setItem('vitepress-theme-appearance', dark ? 'dark' : 'light')
  }
})
</script>

<template>
  <LandingPage v-if="isHome" />
  <DefaultTheme.Layout v-else>
    <template #nav-bar-title-before>
      <img
        class="logo-svg logo-dark"
        :src="withBase('/assets/logo/ock-dark.svg')"
        alt="logo"
        @mouseenter="replayLogo"
      />
      <img
        class="logo-svg logo-light"
        :src="withBase('/assets/logo/ock-light.svg')"
        alt="logo"
        @mouseenter="replayLogo"
      />
    </template>
    <template #nav-bar-content-after>
      <LangSwitcher />
      <NavbarSocial />
    </template>
    <template #doc-bottom>
      <div class="docs-legal-footer">
        <div class="docs-legal-footer__inner">
          <span class="docs-legal-footer__label">{{ t('legal.title') }}</span>
          <a class="docs-legal-footer__link" :href="withBase('/legal/隐私协议')">{{ t('legal.privacy') }}</a>
          <a class="docs-legal-footer__link" :href="withBase('/legal/用户须知许可协议')">{{ t('legal.license') }}</a>
        </div>
      </div>
    </template>
  </DefaultTheme.Layout>
</template>

<style scoped>
.logo-svg {
  width: 24px;
  height: 24px;
  margin-right: 8px;
}
</style>
