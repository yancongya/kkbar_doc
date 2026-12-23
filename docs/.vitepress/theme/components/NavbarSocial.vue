<template>
  <div class="navbar-social">
    <a v-for="link in links" :key="link.label"
       :href="link.href"
       :aria-label="link.label"
       class="navbar-social__link"
       :class="{ 'navbar-social__link--icon': link.icon }"
       target="_blank"
       rel="noopener noreferrer"
       @click="link.action ? link.action($event) : null">
      <img v-if="link.icon" :src="link.icon" class="navbar-social__icon" :class="link.iconClass" :alt="link.label" />
      <i v-else class="bi" :class="link.biIcon"></i>
    </a>

    <!-- Toast -->
    <Transition name="toast">
      <div v-if="showToast" class="navbar-social__toast">
        {{ t('toast.emailCopied') }}
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { withBase } from 'vitepress'
import { ref } from 'vue'
import { useI18n } from '../i18n'

const { t } = useI18n()
const showToast = ref(false)

const copyEmail = async (e, email) => {
  e.preventDefault()
  try {
    await navigator.clipboard.writeText(email)
    showToast.value = true
    setTimeout(() => { showToast.value = false }, 2000)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = email
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    showToast.value = true
    setTimeout(() => { showToast.value = false }, 2000)
  }
}

const copyOldEmail = (e) => copyEmail(e, '2655283737@qq.com')
const copyNewEmail = (e) => copyEmail(e, 'admin@itycon.cn')

const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/yancongya',
    icon: withBase('/assets/icons/github.svg'),
    iconClass: 'icon-invert'
  },
  {
    label: 'Bilibili',
    href: 'https://space.bilibili.com/100881808/',
    icon: withBase('/assets/icons/bilibili.svg'),
    iconClass: 'icon-no-invert'
  },
  {
    label: '小红书',
    href: 'https://xhslink.com/m/9v4RK5HQzsc',
    icon: withBase('/assets/icons/xiaohongshu.svg'),
    iconClass: 'icon-no-invert'
  },
  {
    label: 'QQ Email',
    href: '#',
    biIcon: 'bi-envelope',
    action: copyOldEmail
  },
  {
    label: 'Admin Email',
    href: '#',
    biIcon: 'bi-envelope-fill',
    action: copyNewEmail
  }
]
</script>

<style scoped>
.navbar-social {
  display: flex;
  align-items: center;
  gap: 6px;
  position: relative;
}

.navbar-social__link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  transition: all 0.25s ease;
  text-decoration: none;
}

.navbar-social__link:hover {
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
}

.navbar-social__icon {
  width: 20px;
  height: 20px;
}

/* 纯白色图标（如 GitHub）在亮色模式下反相为深色 */
.icon-invert {
  filter: invert(1);
}

/* 带背景色的图标（如 Bilibili、小红书）不反相 */
.icon-no-invert {
  filter: none;
}

/* 暗色模式：白色图标不需要反相，保持白色 */
:root.dark .icon-invert {
  filter: none;
}

/* Toast */
.navbar-social__toast {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  padding: 8px 16px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  font-size: 13px;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.toast-enter-active {
  transition: all 0.3s ease;
}

.toast-leave-active {
  transition: all 0.2s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateY(-4px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
