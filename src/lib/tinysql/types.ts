// Vendored from https://github.com/RodrigoGomesDev/tinysql (src/core/types.ts, commit 80037a9). MIT License.
// Keep in sync with the source repository instead of editing here.

/** A single SQL value. Dates are stored as ISO-8601 strings so they sort and compare lexicographically. */
export type Value = number | string | boolean | null

export type Row = Value[]

export type ColumnType = 'integer' | 'float' | 'boolean' | 'date' | 'text' | 'null'

export interface ColumnDef {
  name: string
  type: ColumnType
}

export interface Table {
  name: string
  columns: ColumnDef[]
  rows: Row[]
}

export interface Span {
  start: number
  end: number
}
