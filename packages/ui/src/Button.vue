<script setup lang="ts">
  import { computed } from 'vue';

  interface ButtonProps {
    type?: 'primary' | 'success' | 'warning' | 'danger' | 'default';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
  }

  const props = withDefaults(defineProps<ButtonProps>(), {
    type: 'default',
    size: 'medium',
    disabled: false,
  });

  const buttonClass = computed(() => {
    return ['btn', `btn-${props.type}`, `btn-${props.size}`, { 'btn-disabled': props.disabled }];
  });
</script>

<template>
  <button :class="buttonClass" :disabled="disabled">
    <slot>按钮</slot>
  </button>
</template>

<style scoped>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s;
    outline: none;
  }

  .btn:hover:not(.btn-disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  .btn:active:not(.btn-disabled) {
    transform: translateY(0);
  }

  .btn-disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* 尺寸 */
  .btn-small {
    padding: 6px 12px;
    font-size: 12px;
  }

  .btn-medium {
    padding: 10px 20px;
    font-size: 14px;
  }

  .btn-large {
    padding: 14px 28px;
    font-size: 16px;
  }

  /* 类型 */
  .btn-default {
    background-color: #f5f5f5;
    color: #333;
  }

  .btn-default:hover:not(.btn-disabled) {
    background-color: #e0e0e0;
  }

  .btn-primary {
    background-color: #1890ff;
    color: white;
  }

  .btn-primary:hover:not(.btn-disabled) {
    background-color: #40a9ff;
  }

  .btn-success {
    background-color: #52c41a;
    color: white;
  }

  .btn-success:hover:not(.btn-disabled) {
    background-color: #73d13d;
  }

  .btn-warning {
    background-color: #faad14;
    color: white;
  }

  .btn-warning:hover:not(.btn-disabled) {
    background-color: #ffc53d;
  }

  .btn-danger {
    background-color: #ff4d4f;
    color: white;
  }

  .btn-danger:hover:not(.btn-disabled) {
    background-color: #ff7875;
  }
</style>
