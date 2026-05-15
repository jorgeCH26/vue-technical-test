<template>
  <div class="card bg-base-100 border">
    <div class="card-body">
      <div class="flex items-center justify-between gap-2">
        <h3 class="card-title">Tarifa #{{ tarifa.idTarifa }}</h3>
        <span class="badge" :class="tarifa.__source === 'api' ? 'badge-primary' : 'badge-secondary'">
          {{ tarifa.__source === 'api' ? 'API' : 'Local' }}
        </span>
      </div>

      <div class="grid md:grid-cols-2 gap-3">
        <div><span class="font-semibold">Tarifa:</span> {{ tarifa.tarifa }}</div>
        <div><span class="font-semibold">Concepto:</span> {{ tarifa.concepto }}</div>

        <div>
          <span class="font-semibold">Estatus:</span>
          {{ tarifa.estatus.descripcion }} ({{ tarifa.estatus.id }})
        </div>
        <div>
          <span class="font-semibold">Tipo Documento:</span>
          {{ tarifa.tipoDocumento.descripcion }} ({{ tarifa.tipoDocumento.id }})
        </div>

        <div><span class="font-semibold">Tipo Producto:</span> {{ tarifa.tipoProducto ?? '—' }}</div>
        <div><span class="font-semibold">Importe:</span> {{ tarifa.importe }}</div>

        <div><span class="font-semibold">Día Inicio:</span> {{ tarifa.diaInicio }}</div>
        <div><span class="font-semibold">Día Fin:</span> {{ tarifa.diaFin }}</div>

        <div class="md:col-span-2">
          <span class="font-semibold">Última modificación:</span>
          {{ tarifa.fh_ultima_modificacion }}
        </div>

        <div class="md:col-span-2">
          <div class="font-semibold mb-1">Aplicativos</div>
          <div v-if="tarifa.aplicativos.length === 0" class="opacity-80">Sin aplicativos</div>
          <div v-else class="overflow-x-auto">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Aplicativo</th>
                  <th>Cuota</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(a, idx) in tarifa.aplicativos" :key="`${a.idAplicativo}-${idx}`">
                  <td>{{ a.idAplicativo }}</td>
                  <td>{{ a.aplicativo }}</td>
                  <td>{{ a.cuotaAplicativo ?? '—' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TarifaWithSource } from '../types/tarifas'

const props = defineProps<{ tarifa: TarifaWithSource }>()
</script>
