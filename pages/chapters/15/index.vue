<script setup lang="ts">
import { CH15_CONCEPT_MAP } from '~/data/chapterConcepts/ch15'

useHead({
  title: 'Chapter 15：熱力學 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH15_CONCEPT_MAP" />
</template>
