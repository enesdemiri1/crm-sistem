<template>
  <section class="py-4">
    <div class="row align-items-center g-4">
      <div class="col-lg-7">
        <h1 class="display-5 fw-bold mb-3">Dobrodošao u CRM sistem</h1>
        <p class="lead text-muted mb-4">
          Frontend je sada povezan sa backendom i proverava da li API radi.
        </p>

        <div class="d-flex gap-2 flex-wrap">
          <RouterLink to="/about" class="btn btn-dark btn-lg">
            Saznaj više
          </RouterLink>

          <button class="btn btn-outline-primary btn-lg" @click="loadHealth">
            Proveri backend ponovo
          </button>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h2 class="h4 mb-3">Status backend-a</h2>

            <div v-if="status === 'loading'" class="alert alert-warning mb-0">
              Učitavanje...
            </div>

            <div v-else-if="status === 'success'" class="alert alert-success mb-0">
              Backend radi: {{ message }}
            </div>

            <div v-else-if="status === 'error'" class="alert alert-danger mb-0">
              Greška: {{ errorMessage }}
            </div>

            <div v-else class="alert alert-secondary mb-0">
              Status još nije učitan.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useHealthCheck } from '@/composables/useHealthCheck'

const { status, message, errorMessage, loadHealth } = useHealthCheck()
</script>