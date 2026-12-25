<script setup lang="ts">
import { CH02_CONCEPT_MAP } from '~/data/chapterConcepts/ch02'

useHead({
  title: 'Chapter 2：一維運動學 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH02_CONCEPT_MAP" />
</template>
