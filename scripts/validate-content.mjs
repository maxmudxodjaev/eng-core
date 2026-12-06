// Usage: node scripts/validate-content.mjs content/level-2.json
// Validates a level content file (or content/ielts.json) against the ENG.CORE content spec.
import fs from 'node:fs'
import path from 'node:path'

export const QTYPES = ['multiple_choice', 'fill_blank', 'sentence_building', 'word_matching', 'reading_comprehension', 'find_mistake', 'logic']
const MC_LIKE = ['multiple_choice', 'reading_comprehension', 'find_mistake', 'logic']
const LEVEL_SECTIONS = { grammar: 2, vocabulary: 1, reading: 1, logic: 1, practice: 1, final: 1 }
const IELTS_SECTIONS = ['ielts_reading', 'ielts_listening', 'ielts_writing', 'ielts_speaking', 'ielts_grammar', 'ielts_vocabulary']

export function validateQuestion(q, where, passages, errors, opts = {}) {
  const err = (m) => errors.push(`${where}: ${m}`)
  if (!QTYPES.includes(q.type)) return err(`bad type "${q.type}"`)
  if (typeof q.prompt !== 'string' || q.prompt.trim().length < 5) err('prompt missing/too short')
  if (typeof q.explanation !== 'string' || q.explanation.trim().length < 15) err('explanation (Russian, >=15 chars) missing')
  if (q.passageRef) {
    if (!passages || !passages[q.passageRef]) err(`passageRef "${q.passageRef}" not found in topic.passages`)
  }
  if (q.type === 'reading_comprehension' && !q.passageRef) err('reading_comprehension needs passageRef')
  if (MC_LIKE.includes(q.type)) {
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5) return err('options must be array of 2-5 strings')
    if (opts.maxOptions && q.options.length > opts.maxOptions) err(`too many options`)
    if (q.options.some((o) => typeof o !== 'string' || !o.trim())) err('options must be non-empty strings')
    if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) err('duplicate options')
    if (typeof q.answer !== 'string' || !q.options.includes(q.answer)) err(`answer must be exactly one of the options (got ${JSON.stringify(q.answer)})`)
  } else if (q.type === 'fill_blank') {
    if (!q.prompt.includes('___')) err('fill_blank prompt must contain ___')
    if ((q.prompt.match(/___/g) || []).length !== 1) err('fill_blank prompt must contain exactly one ___')
    if (!Array.isArray(q.answer) || !q.answer.length || q.answer.some((a) => typeof a !== 'string' || !a.trim())) err('fill_blank answer must be non-empty array of accepted strings')
    if (q.options != null) err('fill_blank must not have options')
  } else if (q.type === 'sentence_building') {
    if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 12) return err('sentence_building options must be array of 3-12 words')
    if (!Array.isArray(q.answer) || q.answer.length !== q.options.length) return err('sentence_building answer must be array with same length as options')
    const a = [...q.answer].map((x) => x.toLowerCase()).sort().join('|')
    const o = [...q.options].map((x) => x.toLowerCase()).sort().join('|')
    if (a !== o) err('sentence_building options must be exactly the same words as answer (shuffled)')
    if (q.options.join(' ') === q.answer.join(' ')) err('sentence_building options must be shuffled (not in correct order)')
  } else if (q.type === 'word_matching') {
    const o = q.options
    if (!o || !Array.isArray(o.left) || !Array.isArray(o.right)) return err('word_matching options must be {left:[],right:[]}')
    if (o.left.length < 3 || o.left.length > 6 || o.left.length !== o.right.length) err('word_matching needs 3-6 pairs, equal length')
    if (!q.answer || typeof q.answer !== 'object' || Array.isArray(q.answer)) return err('word_matching answer must be object {left: right}')
    const keys = Object.keys(q.answer).sort().join('|')
    if (keys !== [...o.left].sort().join('|')) err('word_matching answer keys must equal options.left')
    const vals = Object.values(q.answer).sort().join('|')
    if (vals !== [...o.right].sort().join('|')) err('word_matching answer values must be a permutation of options.right')
    if (o.left.every((l, i) => q.answer[l] === o.right[i])) err('word_matching options.right must NOT be in the same order as options.left (it leaks the answer)')
  }
}

function checkTopicQuestions(t, where, errors, { min, max, minTypes }) {
  const qs = t.questions
  if (!Array.isArray(qs)) return errors.push(`${where}: questions missing`)
  if (qs.length < min || qs.length > max) errors.push(`${where}: has ${qs.length} questions, need ${min}-${max}`)
  qs.forEach((q, i) => validateQuestion(q, `${where} q${i + 1}`, t.passages, errors))
  const types = new Set(qs.map((q) => q.type))
  if (types.size < minTypes) errors.push(`${where}: only ${types.size} distinct question types, need >= ${minTypes} (have: ${[...types].join(', ')})`)
  // answer position balance for MC-like
  const mc = qs.filter((q) => MC_LIKE.includes(q.type) && Array.isArray(q.options))
  if (mc.length >= 8) {
    const counts = {}
    mc.forEach((q) => { const i = q.options.indexOf(q.answer); counts[i] = (counts[i] || 0) + 1 })
    const worst = Math.max(...Object.values(counts)) / mc.length
    if (worst > 0.45) errors.push(`${where}: correct-answer position unbalanced (${JSON.stringify(counts)}); shuffle so no position holds >45%`)
  }
  const seen = new Set()
  qs.forEach((q, i) => {
    const k = (q.prompt + '|' + (q.passageRef || '')).toLowerCase()
    if (seen.has(k)) errors.push(`${where} q${i + 1}: duplicate prompt`)
    seen.add(k)
  })
}

function checkTheory(t, where, errors, minExamples = 5) {
  if (!t.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.slug)) errors.push(`${where}: bad slug "${t.slug}"`)
  if (!t.title) errors.push(`${where}: title missing`)
  if (!t.description || t.description.length < 10) errors.push(`${where}: description missing`)
  if (typeof t.theory !== 'string' || t.theory.length < 300) errors.push(`${where}: theory (Russian markdown, >=300 chars) missing/too short`)
  if (!Array.isArray(t.examples) || t.examples.length < minExamples || t.examples.some((e) => !e.en || !e.ru)) errors.push(`${where}: examples must be >=${minExamples} items of {en, ru}`)
}

function checkVocab(list, errors, min) {
  if (!Array.isArray(list) || list.length < min) return errors.push(`vocabulary: need >= ${min} words`)
  const seen = new Set()
  list.forEach((w, i) => {
    for (const f of ['word', 'translation', 'ipa', 'pos', 'example']) if (!w[f] || typeof w[f] !== 'string') errors.push(`vocabulary[${i}] (${w.word}): missing ${f}`)
    if (w.ipa && !/^\/.+\/$/.test(w.ipa)) errors.push(`vocabulary[${i}] (${w.word}): ipa must be wrapped in slashes like /ˈæp.əl/`)
    if (w.pos && !['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'phrase', 'determiner', 'interjection', 'phrasal verb', 'numeral'].includes(w.pos)) errors.push(`vocabulary[${i}] (${w.word}): pos "${w.pos}" invalid`)
    const k = (w.word || '').toLowerCase()
    if (seen.has(k)) errors.push(`vocabulary[${i}]: duplicate word ${w.word}`)
    seen.add(k)
  })
}

export function validateFile(file) {
  const errors = []
  let data
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) { return [`JSON parse error: ${e.message}`] }
  const base = path.basename(file)
  if (base === 'ielts.json') {
    checkVocab(data.vocabulary, errors, 50)
    const topics = data.topics || []
    const count = (s) => topics.filter((t) => t.section === s).length
    const need = { ielts_reading: 3, ielts_listening: 3, ielts_writing: 6, ielts_speaking: 6, ielts_grammar: 2, ielts_vocabulary: 2 }
    for (const [s, n] of Object.entries(need)) if (count(s) !== n) errors.push(`section ${s}: need exactly ${n} topics, have ${count(s)}`)
    const slugs = new Set()
    topics.forEach((t, i) => {
      const where = `topic[${i}] ${t.section}/${t.slug}`
      if (!IELTS_SECTIONS.includes(t.section)) return errors.push(`${where}: bad section`)
      if (slugs.has(t.slug)) errors.push(`${where}: duplicate slug`)
      slugs.add(t.slug)
      checkTheory(t, where, errors, 3)
      const m = t.meta || {}
      if (t.section === 'ielts_reading') {
        if (!t.passages || Object.keys(t.passages).length < 1) errors.push(`${where}: passages missing`)
        else if (Object.values(t.passages).some((p) => p.split(/\s+/).length < 250)) errors.push(`${where}: each passage must be >= 250 words`)
        checkTopicQuestions(t, where, errors, { min: 10, max: 14, minTypes: 3 })
      } else if (t.section === 'ielts_listening') {
        if (!m.script || m.script.split(/\s+/).length < 220) errors.push(`${where}: meta.script (transcript) must be >= 220 words`)
        checkTopicQuestions(t, where, errors, { min: 10, max: 12, minTypes: 3 })
        t.questions?.forEach((q, i) => { if (q.passageRef) errors.push(`${where} q${i + 1}: listening questions must not use passageRef`) })
      } else if (t.section === 'ielts_writing') {
        if (!['task1', 'task2'].includes(m.task_type)) errors.push(`${where}: meta.task_type must be task1|task2`)
        if (!m.task_prompt || m.task_prompt.length < 60) errors.push(`${where}: meta.task_prompt missing`)
        if (!Number.isInteger(m.min_words)) errors.push(`${where}: meta.min_words integer required`)
        if (!Array.isArray(m.tips) || m.tips.length < 4) errors.push(`${where}: meta.tips >= 4 (Russian)`)
        if (!m.sample_answer || m.sample_answer.split(/\s+/).length < (m.min_words || 150) * 0.9) errors.push(`${where}: meta.sample_answer must be a full model answer`)
        if (t.questions && t.questions.length) errors.push(`${where}: writing topics have no questions`)
      } else if (t.section === 'ielts_speaking') {
        if (![1, 2, 3].includes(m.part)) errors.push(`${where}: meta.part must be 1|2|3`)
        if (m.part === 2) { if (!m.cue_card || !m.cue_card.topic || !Array.isArray(m.cue_card.points) || m.cue_card.points.length < 3) errors.push(`${where}: meta.cue_card {topic, points[>=3]} required for part 2`) }
        else if (!Array.isArray(m.questions) || m.questions.length < 5) errors.push(`${where}: meta.questions >= 5 required for part ${m.part}`)
        if (!Array.isArray(m.tips) || m.tips.length < 4) errors.push(`${where}: meta.tips >= 4 (Russian)`)
        if (!m.sample_answer || m.sample_answer.split(/\s+/).length < 80) errors.push(`${where}: meta.sample_answer >= 80 words`)
        if (t.questions && t.questions.length) errors.push(`${where}: speaking topics have no questions`)
      } else {
        checkTopicQuestions(t, where, errors, { min: 20, max: 25, minTypes: 4 })
      }
    })
    return errors
  }

  // level file
  if (!Number.isInteger(data.level) || data.level < 1 || data.level > 7) errors.push('level must be 1..7')
  checkVocab(data.vocabulary, errors, 40)
  const topics = data.topics || []
  const counts = {}
  topics.forEach((t) => (counts[t.section] = (counts[t.section] || 0) + 1))
  for (const [s, n] of Object.entries(LEVEL_SECTIONS)) if (counts[s] !== n) errors.push(`section ${s}: need exactly ${n} topic(s), have ${counts[s] || 0}`)
  const slugs = new Set()
  topics.forEach((t, i) => {
    const where = `topic[${i}] ${t.section}/${t.slug}`
    if (!LEVEL_SECTIONS[t.section]) return errors.push(`${where}: bad section`)
    if (slugs.has(t.slug)) errors.push(`${where}: duplicate slug`)
    slugs.add(t.slug)
    checkTheory(t, where, errors)
    const mixed = t.section === 'practice' || t.section === 'final'
    checkTopicQuestions(t, where, errors, { min: mixed ? 24 : 20, max: 25, minTypes: mixed ? 6 : 3 })
    if (t.section === 'reading') {
      if (!t.passages || Object.keys(t.passages).length < 2) errors.push(`${where}: reading topic needs >= 2 passages`)
      const rc = (t.questions || []).filter((q) => q.type === 'reading_comprehension').length
      if (rc < 14) errors.push(`${where}: reading topic needs >= 14 reading_comprehension questions (have ${rc})`)
    }
    if (t.section === 'logic') {
      const lg = (t.questions || []).filter((q) => q.type === 'logic').length
      if (lg < 12) errors.push(`${where}: logic topic needs >= 12 questions of type "logic" (have ${lg})`)
    }
  })
  const ent = data.entrance || []
  if (data.level === 1) {
    if (ent.length) errors.push('level 1 is open to everyone: entrance must be []')
  } else {
    if (ent.length < 22 || ent.length > 25) errors.push(`entrance: need 22-25 questions, have ${ent.length}`)
    const tmp = { questions: ent, passages: data.entrancePassages }
    checkTopicQuestions(tmp, 'entrance', errors, { min: 22, max: 25, minTypes: 5 })
  }
  return errors
}

if (process.argv[1] && process.argv[1].endsWith('validate-content.mjs')) {
  const file = process.argv[2]
  if (!file) { console.error('usage: node scripts/validate-content.mjs <file.json>'); process.exit(2) }
  const errors = validateFile(file)
  if (errors.length) { console.error(`✖ ${errors.length} problem(s) in ${file}:\n` + errors.map((e) => ' - ' + e).join('\n')); process.exit(1) }
  console.log(`✔ ${file} is valid`)
}
