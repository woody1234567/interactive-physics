<script setup lang="ts">
import { CH11_CONCEPT_MAP } from '~/data/chapterConcepts/ch11'

useHead({
  title: 'Chapter 11：流體力學 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH11_CONCEPT_MAP" />
</template>
