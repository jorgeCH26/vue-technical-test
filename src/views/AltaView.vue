<template>
  <div class="space-y-4">
    <VCard variant="outlined">
      <VCardTitle>Alta</VCardTitle>
      <VCardText>
        <div class="text-sm opacity-80">
          Captura un registro; se guardará localmente y quedará disponible en Consulta.
        </div>
      </VCardText>

      <VCardText>
        <VForm @submit.prevent="onSubmit">
          <VContainer fluid class="pa-0">
            <VRow dense>
              <VCol cols="12" md="6">
                <Field name="idTarifa" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                  <VTextField
                    label="ID de tarifa"
                    type="number"
                    required
                    :model-value="value"
                    @update:model-value="handleChange"
                    @blur="handleBlur"
                    :error-messages="errorMessage ? [errorMessage] : []"
                  />
                </Field>
              </VCol>

              <VCol cols="12" md="6">
                <Field name="tarifa" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                  <VTextField
                    label="Nombre de tarifa"
                    required
                    :model-value="value"
                    @update:model-value="handleChange"
                    @blur="handleBlur"
                    :error-messages="errorMessage ? [errorMessage] : []"
                  />
                </Field>
              </VCol>

              <VCol cols="12">
                <Field name="concepto" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                  <VTextField
                    label="Concepto"
                    required
                    :model-value="value"
                    @update:model-value="handleChange"
                    @blur="handleBlur"
                    :error-messages="errorMessage ? [errorMessage] : []"
                  />
                </Field>
              </VCol>

              <VCol cols="12" md="6">
                <VCard variant="tonal">
                  <VCardText>
                    <div class="font-semibold mb-2">Estatus</div>
                    <VRow dense>
                      <VCol cols="12" md="6">
                        <Field name="estatusId" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                          <VTextField
                            label="ID"
                            type="number"
                            required
                            :model-value="value"
                            @update:model-value="handleChange"
                            @blur="handleBlur"
                            :error-messages="errorMessage ? [errorMessage] : []"
                          />
                        </Field>
                      </VCol>
                      <VCol cols="12" md="6">
                        <Field
                          name="estatusDescripcion"
                          v-slot="{ value, errorMessage, handleChange, handleBlur }"
                        >
                          <VTextField
                            label="Descripción"
                            required
                            :model-value="value"
                            @update:model-value="handleChange"
                            @blur="handleBlur"
                            :error-messages="errorMessage ? [errorMessage] : []"
                          />
                        </Field>
                      </VCol>
                    </VRow>
                  </VCardText>
                </VCard>
              </VCol>

              <VCol cols="12" md="6">
                <Field name="tipoProducto" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                  <VTextField
                    label="Tipo de producto (opcional)"
                    placeholder="Ej. Producto X"
                    :model-value="value"
                    @update:model-value="handleChange"
                    @blur="handleBlur"
                    :error-messages="errorMessage ? [errorMessage] : []"
                  />
                </Field>
              </VCol>

              <VCol cols="12" md="6">
                <VCard variant="tonal">
                  <VCardText>
                    <div class="font-semibold mb-2">Tipo de documento</div>
                    <VRow dense>
                      <VCol cols="12" md="6">
                        <Field name="tipoDocumentoId" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                          <VTextField
                            label="ID"
                            type="number"
                            required
                            :model-value="value"
                            @update:model-value="handleChange"
                            @blur="handleBlur"
                            :error-messages="errorMessage ? [errorMessage] : []"
                          />
                        </Field>
                      </VCol>
                      <VCol cols="12" md="6">
                        <Field
                          name="tipoDocumentoDescripcion"
                          v-slot="{ value, errorMessage, handleChange, handleBlur }"
                        >
                          <VTextField
                            label="Descripción"
                            required
                            :model-value="value"
                            @update:model-value="handleChange"
                            @blur="handleBlur"
                            :error-messages="errorMessage ? [errorMessage] : []"
                          />
                        </Field>
                      </VCol>
                    </VRow>
                  </VCardText>
                </VCard>
              </VCol>

              <VCol cols="12" md="6">
                <VRow dense>
                  <VCol cols="12" md="6">
                    <Field name="diaInicio" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                      <VTextField
                        label="Día inicio"
                        type="number"
                        required
                        :model-value="value"
                        @update:model-value="handleChange"
                        @blur="handleBlur"
                        :error-messages="errorMessage ? [errorMessage] : []"
                      />
                    </Field>
                  </VCol>
                  <VCol cols="12" md="6">
                    <Field name="diaFin" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                      <VTextField
                        label="Día fin"
                        type="number"
                        required
                        :model-value="value"
                        @update:model-value="handleChange"
                        @blur="handleBlur"
                        :error-messages="errorMessage ? [errorMessage] : []"
                      />
                    </Field>
                  </VCol>
                  <VCol cols="12" md="6">
                    <Field name="importe" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                      <VTextField
                        label="Importe"
                        type="number"
                        required
                        :model-value="value"
                        @update:model-value="handleChange"
                        @blur="handleBlur"
                        :error-messages="errorMessage ? [errorMessage] : []"
                      />
                    </Field>
                  </VCol>
                  <VCol cols="12" md="6">
                    <Field name="fhUltimaModificacion" v-slot="{ value, errorMessage, handleChange, handleBlur }">
                      <VTextField
                        label="Fecha/hora última modificación"
                        type="datetime-local"
                        required
                        :model-value="value"
                        @update:model-value="handleChange"
                        @blur="handleBlur"
                        :error-messages="errorMessage ? [errorMessage] : []"
                      />
                    </Field>
                  </VCol>
                </VRow>
              </VCol>

              <VCol cols="12">
                <VCard variant="tonal">
                  <VCardText>
                    <div class="flex items-center justify-between gap-2">
                      <div class="font-semibold">aplicativos (lista)</div>
                      <VBtn variant="outlined" size="small" @click="addAplicativo">Agregar</VBtn>
                    </div>

                    <div v-if="values.aplicativos.length === 0" class="opacity-80 text-sm mt-2">
                      Sin aplicativos
                    </div>

                    <div v-for="(_a, idx) in values.aplicativos" :key="idx" class="mt-3">
                      <VRow dense align="end">
                        <VCol cols="12" md="3">
                          <Field
                            :name="`aplicativos[${idx}].idAplicativo`"
                            v-slot="{ value, errorMessage, handleChange, handleBlur }"
                          >
                            <VTextField
                              label="ID aplicativo"
                              type="number"
                              required
                              :model-value="value"
                              @update:model-value="handleChange"
                              @blur="handleBlur"
                              :error-messages="errorMessage ? [errorMessage] : []"
                            />
                          </Field>
                        </VCol>

                        <VCol cols="12" md="5">
                          <Field
                            :name="`aplicativos[${idx}].aplicativo`"
                            v-slot="{ value, errorMessage, handleChange, handleBlur }"
                          >
                            <VTextField
                              label="Nombre aplicativo"
                              required
                              :model-value="value"
                              @update:model-value="handleChange"
                              @blur="handleBlur"
                              :error-messages="errorMessage ? [errorMessage] : []"
                            />
                          </Field>
                        </VCol>

                        <VCol cols="12" md="3">
                          <Field
                            :name="`aplicativos[${idx}].cuotaAplicativo`"
                            v-slot="{ value, errorMessage, handleChange, handleBlur }"
                          >
                            <VTextField
                              label="Cuota (opcional)"
                              placeholder="Ej. 510"
                              :model-value="value"
                              @update:model-value="handleChange"
                              @blur="handleBlur"
                              :error-messages="errorMessage ? [errorMessage] : []"
                            />
                          </Field>
                        </VCol>

                        <VCol cols="12" md="1" class="text-right">
                          <VBtn
                            color="error"
                            variant="outlined"
                            size="small"
                            @click="removeAplicativo(idx)"
                          >
                            X
                          </VBtn>
                        </VCol>
                      </VRow>
                    </div>
                  </VCardText>
                </VCard>
              </VCol>

              <VCol cols="12" class="d-flex justify-end" style="gap: 8px">
                <VBtn color="error" variant="flat" :disabled="isSubmitting" @click="reset">Cancelar</VBtn>
                <VBtn color="success" variant="flat" type="submit" :loading="isSubmitting">Guardar</VBtn>
              </VCol>
            </VRow>
          </VContainer>
        </VForm>
      </VCardText>
    </VCard>
  </div>
</template>

<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { Field, useFieldArray, useForm } from 'vee-validate'
import * as yup from 'yup'
import type { Tarifa } from '../types/tarifas'
import { addLocalTarifa } from '../storage/localTarifas'
import { useToasts } from '../composables/useToasts'
import { clearAltaTarifaDraft, loadAltaTarifaDraft, saveAltaTarifaDraft } from '../storage/altaDraft'
import type { AltaTarifaDraft, AplicativoForm, FormState } from '../types/alta'

const { push } = useToasts()

const emptyValues = (): FormState => ({
  idTarifa: null,
  tarifa: '',
  concepto: '',
  estatusId: null,
  estatusDescripcion: '',
  tipoProducto: '',
  tipoDocumentoId: null,
  tipoDocumentoDescripcion: '',
  diaInicio: null,
  diaFin: null,
  importe: null,
  fhUltimaModificacion: '',
  aplicativos: [],
})

const numberOrNull = () =>
  yup
    .number()
    .transform((value, originalValue) => {
      if (originalValue === '' || originalValue === null || originalValue === undefined) return null
      return Number.isNaN(value) ? null : value
    })
    .nullable()

const schema: yup.ObjectSchema<FormState> = yup.object({
  idTarifa: numberOrNull().required('ID de tarifa es requerido').min(1, 'ID de tarifa inválido'),
  tarifa: yup.string().trim().required('Nombre de tarifa es requerido'),
  concepto: yup.string().trim().required('Concepto es requerido'),
  estatusId: numberOrNull().required('Estatus: ID es requerido').min(1, 'Estatus: ID inválido'),
  estatusDescripcion: yup.string().trim().required('Estatus: Descripción es requerida'),
  tipoProducto: yup.string().trim().defined(),
  tipoDocumentoId: numberOrNull().required('Tipo documento: ID es requerido').min(1, 'Tipo documento: ID inválido'),
  tipoDocumentoDescripcion: yup.string().trim().required('Tipo documento: Descripción es requerida'),
  diaInicio: numberOrNull()
    .required('Día inicio es requerido')
    .min(1, 'Día inicio inválido')
    .max(31, 'Día inicio inválido'),
  diaFin: numberOrNull()
    .required('Día fin es requerido')
    .min(1, 'Día fin inválido')
    .max(31, 'Día fin inválido')
    .test('gte-diaInicio', 'Día fin no puede ser menor que Día inicio', function (value) {
      const parent = this.parent as FormState
      if (value === null || value === undefined) return true
      if (parent.diaInicio === null || parent.diaInicio === undefined) return true
      return value >= parent.diaInicio
    }),
  importe: numberOrNull().required('Importe es requerido').min(0, 'Importe inválido'),
  fhUltimaModificacion: yup.string().required('Fecha/hora última modificación es requerida'),
  aplicativos: yup
    .array(
      yup.object({
        idAplicativo: numberOrNull().required('ID aplicativo es requerido').min(1, 'ID aplicativo inválido'),
        aplicativo: yup.string().trim().required('Nombre aplicativo es requerido'),
        cuotaAplicativo: yup.string().trim().optional(),
      }),
    )
    .required()
    .test('unique-idAplicativo', 'Hay IDs de aplicativo duplicados', value => {
      const list = Array.isArray(value) ? value : []
      const ids = list
        .map(a => a?.idAplicativo)
        .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
      return new Set(ids).size === ids.length
    }),
})

const { handleSubmit, isSubmitting, resetForm, setValues, values } = useForm<FormState>({
  initialValues: emptyValues(),
  validationSchema: schema,
})

const { push: pushAplicativo, remove: removeAplicativo } = useFieldArray<AplicativoForm>('aplicativos')

let suspendDraftSave = false

const addAplicativo = () => {
  pushAplicativo({ idAplicativo: null, aplicativo: '', cuotaAplicativo: '' })
}

const reset = () => {
  suspendDraftSave = true
  resetForm({ values: emptyValues() })
  clearAltaTarifaDraft()

  window.setTimeout(() => {
    suspendDraftSave = false
  }, 0)
}

const onSubmit = handleSubmit(form => {
  const tarifa: Tarifa = {
    idTarifa: Number(form.idTarifa),
    tarifa: form.tarifa.trim(),
    concepto: form.concepto.trim(),
    estatus: { id: Number(form.estatusId), descripcion: form.estatusDescripcion.trim() },
    tipoProducto: form.tipoProducto.trim() ? form.tipoProducto.trim() : null,
    tipoDocumento: { id: Number(form.tipoDocumentoId), descripcion: form.tipoDocumentoDescripcion.trim() },
    diaInicio: String(form.diaInicio),
    diaFin: String(form.diaFin),
    importe: Number(form.importe).toFixed(2),
    fh_ultima_modificacion: new Date(form.fhUltimaModificacion).toISOString(),
    aplicativos: form.aplicativos.map(a => ({
      idAplicativo: Number(a.idAplicativo),
      aplicativo: a.aplicativo.trim(),
      cuotaAplicativo: a.cuotaAplicativo?.trim() || undefined,
    })),
  }

  addLocalTarifa(tarifa)
  push('success', 'Registro guardado localmente')
  reset()
})

const applyDraft = (draft: AltaTarifaDraft) => {
  const asNumberOrNull = (v: unknown) => {
    if (v === null || v === undefined || v === '') return null
    const n = typeof v === 'number' ? v : Number(v)
    return Number.isFinite(n) ? n : null
  }

  suspendDraftSave = true
  const next = emptyValues()
  next.idTarifa = asNumberOrNull(draft.idTarifa)
  next.tarifa = typeof draft.tarifa === 'string' ? draft.tarifa : ''
  next.concepto = typeof draft.concepto === 'string' ? draft.concepto : ''
  next.estatusId = asNumberOrNull(draft.estatusId)
  next.estatusDescripcion = typeof draft.estatusDescripcion === 'string' ? draft.estatusDescripcion : ''
  next.tipoProducto = typeof draft.tipoProducto === 'string' ? draft.tipoProducto : ''
  next.tipoDocumentoId = asNumberOrNull(draft.tipoDocumentoId)
  next.tipoDocumentoDescripcion =
    typeof draft.tipoDocumentoDescripcion === 'string' ? draft.tipoDocumentoDescripcion : ''
  next.diaInicio = asNumberOrNull(draft.diaInicio)
  next.diaFin = asNumberOrNull(draft.diaFin)
  next.importe = asNumberOrNull(draft.importe)
  next.fhUltimaModificacion = typeof draft.fhUltimaModificacion === 'string' ? draft.fhUltimaModificacion : ''

  const apps = Array.isArray(draft.aplicativos) ? (draft.aplicativos as unknown[]) : []
  for (const a of apps) {
    if (!a || typeof a !== 'object') continue
    const obj = a as Record<string, unknown>
    next.aplicativos.push({
      idAplicativo: asNumberOrNull(obj.idAplicativo),
      aplicativo: typeof obj.aplicativo === 'string' ? obj.aplicativo : '',
      cuotaAplicativo: typeof obj.cuotaAplicativo === 'string' ? obj.cuotaAplicativo : '',
    })
  }

  setValues(next, false)
  window.setTimeout(() => {
    suspendDraftSave = false
  }, 0)
}

let draftTimer: number | null = null
watch(
  values,
  () => {
    if (suspendDraftSave) return
    if (draftTimer) window.clearTimeout(draftTimer)
    draftTimer = window.setTimeout(() => {
      saveAltaTarifaDraft({
        idTarifa: values.idTarifa,
        tarifa: values.tarifa,
        concepto: values.concepto,
        estatusId: values.estatusId,
        estatusDescripcion: values.estatusDescripcion,
        tipoProducto: values.tipoProducto,
        tipoDocumentoId: values.tipoDocumentoId,
        tipoDocumentoDescripcion: values.tipoDocumentoDescripcion,
        diaInicio: values.diaInicio,
        diaFin: values.diaFin,
        importe: values.importe,
        fhUltimaModificacion: values.fhUltimaModificacion,
        aplicativos: values.aplicativos,
      })
    }, 250)
  },
  { deep: true },
)

onMounted(() => {
  const draft = loadAltaTarifaDraft()
  if (draft) applyDraft(draft)
})
</script>
