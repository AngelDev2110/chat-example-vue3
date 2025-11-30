<template>
  <div class="flex">
    <div class="bg-gray-300 text-gray-600 rounded-lg max-w-xs p-2 h-9">
      <div class="w-5 flex justify-between h-full items-center">
        <span class="loading-dot" />
        <span class="loading-dot" />
        <span class="loading-dot" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.loading-dot {
  display: inline-block;
  width: 4px;
  height: 4px;
  background-color: #000;
  border-radius: 50%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.loading-dot:nth-child(1) {
  animation-delay: 0s;
}

.loading-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dot:nth-child(3) {
  animation-delay: 0.4s;
}
</style>
