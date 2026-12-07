<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import StackSection from '@/components/StackSection.vue'
import ClientWork from '@/components/ClientWork.vue'
import PersonalProjects from '@/components/PersonalProjects.vue'
import AboutSection from '@/components/AboutSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<template>
  <AppHeader />
  <main>
    <HeroSection />
    <StackSection />
    <ClientWork />
    <PersonalProjects />
    <AboutSection />
    <ContactSection />
  </main>
  <AppFooter />
</template>
