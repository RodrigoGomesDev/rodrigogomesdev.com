import type { Locale } from "@/content";
import type { ErrorCode, ErrorParams, ErrorParamsByCode, FoundToken } from "@/lib/tinysql";

type Catalog = { [C in ErrorCode]?: (p: ErrorParamsByCode[C]) => string };

const found = ({ foundType, found }: FoundToken) =>
  foundType === "end" ? "o fim da consulta" : foundType === "keyword" ? `a palavra-chave ${found}` : foundType === "string" ? `a string '${found}'` : `'${found}'`;
const hint = (suggestion?: string) => (suggestion ? `. Você quis dizer '${suggestion}'?` : "");

/**
 * Portuguese messages for tinysql error codes; typed as complete, so a new engine code
 * fails the type check until it is translated. English uses the engine's own messages.
 */
const pt: Required<Catalog> = {
  unterminated_block_comment: () => "Comentário de bloco não foi fechado",
  invalid_number: (p) => `Número inválido '${p.text}'`,
  unterminated_string: () => "String não foi fechada",
  unterminated_quoted_identifier: () => "Identificador entre aspas não foi fechado",
  empty_quoted_identifier: () => "Identificador entre aspas não pode ser vazio",
  unexpected_character: (p) => `Caractere inesperado '${p.char}'`,
  empty_query: () => "Consulta vazia: era esperado SELECT",
  unexpected_after_statement: (p) => `Encontrado ${found(p)} depois do fim da instrução`,
  expected_alias: (p) => `Era esperado um alias depois de AS, mas veio ${found(p)}`,
  expected_table_name: (p) => `Era esperado o nome de uma tabela, mas veio ${found(p)}`,
  expected_nulls_order: (p) => `Era esperado FIRST ou LAST depois de NULLS, mas veio ${found(p)}`,
  expected_non_negative_integer: (p) => `${p.clause} espera um inteiro não negativo, mas veio ${found(p)}`,
  subqueries_not_supported: () => "Subconsultas não são suportadas",
  expected_expression: (p) => `Era esperada uma expressão, mas veio ${found(p)}`,
  expected_column_name: (p) => `Era esperado o nome de uma coluna depois de '${p.qualifier}.', mas veio ${found(p)}`,
  star_outside_count: (p) => `'*' só é permitido em COUNT(*), não em ${p.name}()`,
  expected_when: (p) => `Era esperado WHEN na expressão CASE, mas veio ${found(p)}`,
  expected_keyword: (p) => `Era esperado ${p.expected}, mas veio ${found(p)}`,
  expected_punctuation: (p) => `Era esperado '${p.expected}', mas veio ${found(p)}`,
  not_grouped: (p) => `A coluna '${p.column}' precisa estar no GROUP BY ou dentro de uma função de agregação (em ${p.clause})`,
  distinct_order_by: () => "Com SELECT DISTINCT, as expressões do ORDER BY precisam estar na lista do SELECT",
  unknown_table: (p) =>
    `Tabela desconhecida '${p.name}'` +
    (p.suggestion ? hint(p.suggestion) : p.available ? `. Tabelas disponíveis: ${p.available}` : ". Nenhuma tabela foi carregada"),
  duplicate_table_name: (p) => `A tabela '${p.name}' aparece mais de uma vez no FROM; dê a ela um alias diferente`,
  unknown_star_qualifier: (p) => `Tabela ou alias desconhecido '${p.name}' em '${p.name}.*'`,
  star_without_from: () => "'SELECT *' exige uma cláusula FROM",
  order_by_position_out_of_range: (p) => `A posição ${p.position} do ORDER BY não está na lista do SELECT (1..${p.count})`,
  group_by_position_out_of_range: (p) => `A posição ${p.position} do GROUP BY não está na lista do SELECT (1..${p.count})`,
  group_by_aggregate: () => "Não é possível agrupar (GROUP BY) por uma expressão de agregação",
  aggregate_not_allowed: (p) => `A função de agregação ${p.name}() não é permitida em ${p.clause}`,
  nested_aggregate: () => "Funções de agregação não podem ser aninhadas",
  aggregate_argument_count: (p) => `${p.name}() recebe exatamente 1 argumento, mas recebeu ${p.count}`,
  aggregate_not_numeric: (p) => `${p.name}() espera um argumento numérico, mas '${p.expression}' é do tipo ${p.type}`,
  unknown_function: (p) => `Função desconhecida ${p.name}()${hint(p.suggestion)}`,
  distinct_outside_aggregate: (p) => `DISTINCT só é permitido dentro de funções de agregação, não em ${p.name}()`,
  function_argument_count: (p) => {
    const expected = p.max === p.min ? `${p.min}` : p.max === undefined ? `pelo menos ${p.min}` : `de ${p.min} a ${p.max}`;
    const plural = p.min === 1 && (p.max === 1 || p.max === undefined) ? "argumento" : "argumentos";
    return `${p.name}() recebe ${expected} ${plural}, mas recebeu ${p.count}`;
  },
  unknown_qualifier: (p) => `Tabela ou alias desconhecido '${p.name}'${hint(p.suggestion)}`,
  unknown_table_column: (p) => `A tabela '${p.table}' não tem a coluna '${p.name}'${hint(p.suggestion)}`,
  ambiguous_column: (p) => `A coluna '${p.name}' é ambígua; qualifique como uma destas: ${p.options}`,
  unknown_column_no_from: (p) => `Coluna desconhecida '${p.name}' (a consulta não tem FROM)`,
  unknown_column: (p) => `Coluna desconhecida '${p.name}'${hint(p.suggestion)}`,
  negate_non_numeric: (p) => `Não é possível negar o valor não numérico '${p.value}'`,
  operator_not_numeric: (p) => `O operador '${p.operator}' espera números, mas recebeu '${p.value}'`,
  function_not_numeric: (p) => `${p.name}() espera um número, mas recebeu '${p.value}'`,
  function_not_integer: (p) => `${p.name}() espera um inteiro, mas recebeu ${p.value}`,
  substr_negative_length: () => "O tamanho em SUBSTR() não pode ser negativo",
  aggregate_value_not_numeric: (p) => `${p.name}() espera números, mas recebeu '${p.value}'`,
  csv_unterminated_quote: (p) => `O campo entre aspas iniciado na linha ${p.line} não foi fechado`,
  csv_unexpected_after_quote: (p) => `Caractere inesperado '${p.char}' depois do fechamento das aspas na linha ${p.line}`,
  csv_empty: () => "O arquivo CSV está vazio: é preciso uma linha de cabeçalho",
  csv_field_count: (p) => `O registro ${p.record} tem ${p.fields} campos, mas o cabeçalho tem ${p.expected}`,
};

const catalogs: Record<Locale, Catalog> = { pt, en: {} };

/**
 * Message for a tinysql error in the page's language, built from its code and params.
 * Falls back to the engine's English message when the code has no translation.
 */
export function errorMessage(lang: Locale, code: ErrorCode | undefined, params: ErrorParams, english: string) {
  const format = code ? (catalogs[lang][code] as ((p: ErrorParams) => string) | undefined) : undefined;
  return format ? { text: format(params), translated: true } : { text: english, translated: lang === "en" };
}
