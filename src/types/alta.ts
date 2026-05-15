export interface AplicativoForm {
  idAplicativo: number | null
  aplicativo: string
  cuotaAplicativo?: string
}

export interface FormState {
  idTarifa: number | null
  tarifa: string
  concepto: string
  estatusId: number | null
  estatusDescripcion: string
  tipoProducto: string
  tipoDocumentoId: number | null
  tipoDocumentoDescripcion: string
  diaInicio: number | null
  diaFin: number | null
  importe: number | null
  fhUltimaModificacion: string
  aplicativos: AplicativoForm[]
}

export interface AltaTarifaDraft {
  [key: string]: unknown
}
