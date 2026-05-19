<template>
  <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    <div
      v-for="index in 8"
      :key="index"
      class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <el-skeleton animated>
        <template #template>
          <el-skeleton-item variant="image" class="!h-52 !w-full !rounded-lg" />
          <div class="mt-4 space-y-3">
            <el-skeleton-item variant="h3" class="!w-4/5" />
            <el-skeleton-item variant="text" class="!w-2/3" />
            <el-skeleton-item variant="button" class="!h-10 !w-full !rounded-lg" />
          </div>
        </template>
      </el-skeleton>
    </div>
  </div>
</template>
