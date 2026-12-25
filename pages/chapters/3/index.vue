<script setup lang="ts">
import { CH03_CONCEPT_MAP } from '~/data/chapterConcepts/ch03'

useHead({
  title: 'Chapter 3：二維運動學 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH03_CONCEPT_MAP" />
</template>
