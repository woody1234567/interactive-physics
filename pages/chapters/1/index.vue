<script setup lang="ts">
import { CH01_CONCEPT_MAP } from '~/data/chapterConcepts/ch01'

useHead({
  title: 'Chapter 1：緒論與數學概念 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH01_CONCEPT_MAP" />
</template>
