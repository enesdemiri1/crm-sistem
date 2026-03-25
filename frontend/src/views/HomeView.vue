<template>
  <section class="py-4">
    <div class="row align-items-center g-4">
      <div class="col-lg-7">
        <h1 class="display-5 fw-bold mb-3">Dobrodošao u CRM sistem</h1>
        <p class="lead text-muted mb-4">
          Ovo je početna verzija projekta u kome ćemo odvojiti frontend i backend,
          raditi modularno i učiti Git grananje kroz pravi workflow.
        </p>

        <div class="d-flex gap-2 flex-wrap">
          <RouterLink to="/about" class="btn btn-dark btn-lg">
            Saznaj više
          </RouterLink>
          <button class="btn btn-outline-secondary btn-lg" type="button">
            Klijenti uskoro
          </button>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h2 class="h4 mb-3">Plan projekta</h2>
            <ul class="list-group list-group-flush">
              <li class="list-group-item px-0">Frontend: Vue 3 + Bootstrap</li>
              <li class="list-group-item px-0">Backend: Node.js + Express</li>
              <li class="list-group-item px-0">Arhitektura: routes / controllers / services / repositories</li>
              <li class="list-group-item px-0">Git workflow: main / develop / feature grane</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>