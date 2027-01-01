// Two gates separate the three answers. Used by the landing page and the dashboard.
const GATE_TEXT = {
  id: {
    title: "Hampir sepertiga responden tertahan di gerbang pertama: dana darurat dalam 30 hari sangat sulit didapat.",
    lead: n => `Jawaban ${n} orang dewasa di enam negara ASEAN digambar sebagai 100 orang. Dua gerbang memisahkan tiga jawaban mereka, dan kunci pembukanya tidak selalu sama.`,
    cat: ["Sangat sulit", "Agak sulit", "Tidak sulit"],
    head: ["Kuncinya berbeda di tiap gerbang", "Gerbang 1: lepas dari sangat sulit", "Gerbang 2: sampai ke tidak sulit"],
    rows: { internetaccessNo: ["Tanpa akses internet", "dibanding yang punya"], "educTertiary or more": ["Pendidikan tinggi", "dibanding pendidikan dasar"], educSecondary: ["Pendidikan menengah", "dibanding pendidikan dasar"], urbanicity_f2fUrban: ["Tinggal di perkotaan", "dibanding perdesaan"] },
    none: p => `Belum ada bukti perbedaan (p = ${p})`, ci: "IK 95%",
    note: "Angka adalah odds melewati gerbang dibanding kelompok rujukan, setelah faktor lain diperhitungkan. Di bawah 1× berarti lebih sulit lewat. Ini hubungan dari data survei, belum tentu sebab-akibat.",
    both: "Faktor lain dihitung dengan satu angka untuk kedua gerbang",
    facts: [["inc_qRichest 20%", "odds kelompok 20% terkaya dibanding 20% termiskin di negaranya"], ["savedYes", "odds yang menabung dalam 12 bulan terakhir dibanding yang tidak"], ["emp_inOut of workforce", "odds yang di luar angkatan kerja dibanding yang bekerja atau mencari kerja"]]
  },
  en: {
    title: "Nearly a third of respondents are stopped at the first gate: raising emergency money in 30 days is very difficult.",
    lead: n => `The answers of ${n} adults in six ASEAN countries are drawn as 100 people. Two gates separate their three answers, and the same key does not always open both.`,
    cat: ["Very difficult", "Somewhat difficult", "Not difficult"],
    head: ["The key differs at each gate", "Gate 1: leaving very difficult", "Gate 2: reaching not difficult"],
    rows: { internetaccessNo: ["No internet access", "compared with having it"], "educTertiary or more": ["Tertiary education", "compared with primary"], educSecondary: ["Secondary education", "compared with primary"], urbanicity_f2fUrban: ["Living in an urban area", "compared with rural"] },
    none: p => `No evidence of a difference (p = ${p})`, ci: "95% CI",
    note: "The figures are the odds of passing a gate compared with the reference group, with the other factors taken into account. Below 1× means it is harder to pass. These are associations in survey data, not proof of cause.",
    both: "Other factors get one figure for both gates",
    facts: [["inc_qRichest 20%", "the odds of the richest 20% compared with the poorest 20% in their country"], ["savedYes", "the odds of people who saved in the past 12 months compared with those who did not"], ["emp_inOut of workforce", "the odds of people outside the labour force compared with those in it"]]
  }
};

// 100 whole people from three shares: the largest remainders get the people left over.
function hundred(counts) {
  const total = counts.reduce((a, b) => a + b), exact = counts.map(c => 100 * c / total), people = exact.map(Math.floor);
  exact.map((v, i) => [v - people[i], i]).sort((a, b) => b[0] - a[0]).slice(0, 100 - people.reduce((a, b) => a + b)).forEach(([, i]) => people[i]++);
  return people;
}

function gatesHTML(data, lang) {
  const x = GATE_TEXT[lang], num = (v, d) => v.toLocaleString(lang === "id" ? "id-ID" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const people = hundred(data.response), total = data.response.reduce((a, b) => a + b);
  const answers = people.map((n, i) => `<section><h2><b>${num(100 * data.response[i] / total, 1)}%</b>${x.cat[i]}</h2><div class="dots" aria-hidden="true">${`<i style="--c:var(--c${i + 1})"></i>`.repeat(n)}</div></section>`);
  // Non-proportional rows are [name, gate, estimate, raw OR, final OR, raw low, raw high, p]; the final OR is 1 / raw.
  const cell = (name, gate) => {
    const [, , , , or, lo, hi, p] = data.ppom.find(r => r[0] === name && r[1] === gate);
    return !p.startsWith("<") && +p >= .05 ? `<td>${x.none(num(+p, 3))}</td>` : `<td><b>${num(or, 2)}×</b><small>${x.ci} ${num(1 / hi, 2)}–${num(1 / lo, 2)}</small></td>`;
  };
  return `<h1>${x.title}</h1><p class="lede">${x.lead(num(total, 0))}</p>
    <div class="flow" style="--cols:${people[0]}fr 16px ${people[1]}fr 16px ${people[2]}fr">${answers.join('<div class="gate" aria-hidden="true"></div>')}</div>
    <table class="keys"><thead><tr>${x.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
    <tbody>${Object.entries(x.rows).map(([k, [name, ref]]) => `<tr><th scope="row">${name}<small>${ref}</small></th>${cell(k, 1)}${cell(k, 2)}</tr>`).join("")}</tbody></table>
    <p class="note">${x.note}</p>
    <div class="block"><h2>${x.both}</h2><dl class="both">${x.facts.map(([k, text]) => `<div><dt>${num(data.ppom.find(r => r[0] === k)[3], 2)}×</dt><dd>${text}</dd></div>`).join("")}</dl></div>`;
}
