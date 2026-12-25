<script setup lang="ts">
import { CH20_CONCEPT_MAP } from '~/data/chapterConcepts/ch20'

useHead({
  title: 'Chapter 20：電路學 | 互動式普通物理'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH20_CONCEPT_MAP" />
</template>
