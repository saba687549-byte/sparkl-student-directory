// Multi-year student profile. Opens from a name in the directory (#student=UID).
(function () {
  const dir = document.querySelector("main:not(#profile)"), box = $("profile");
  const YEARS = ["2026-27", "2025-26"], SUBJECTS = ["Kannada", "English", "Mathematics"];
  const val = v => v === undefined || v === null || v === "" ? "Not recorded" : esc(v);
  // Entries carry a date only: June onwards is counted as the new academic year.
  const yearOf = d => { const y = +d.slice(0, 4), a = +d.slice(5, 7) >= 6 ? y : y - 1; return `${a}-${String(a + 1).slice(2)}`; };
  const list = (rows, f, none) => rows.length ? `<ul>${rows.map(r => `<li>${f(r)}</li>`).join("")}</ul>` : `<p class="hint">${none}</p>`;

  function yearCard(s, y) {
    const subjects = SUBJECTS.map(sub => {
      const rows = s.learning.filter(r => r.academic_year === y && r.subject === sub).flatMap(r => r.assessments);
      return `<b>${sub}</b>` + list(rows, a => `${esc(a.date)}: level ${val(a.skill_grade)} – ${val(a.note)}`, "No assessment recorded");
    }).join("");
    const at = s.attendance.find(a => a.academic_year === y);
    return `<section class="card"><h2>Academic year ${y}</h2>School grade: ${val(s.schoolGrade[y])}
      <h3>Subject learning levels</h3>${subjects}
      <h3>Attendance</h3><p>${at ? `${at.sessions_attended} of ${at.sessions_held} sessions attended` : "Not recorded"}</p>
      <h3>Observations and journey</h3>${list(s.entries.filter(e => yearOf(e.date) === y), e => `${esc(e.date)} · ${val(e.type)}: ${val(e.text)}`, "No entries recorded")}</section>`;
  }

  function show() {
    const m = location.hash.match(/^#student=(.+)$/);
    dir.hidden = !!m; box.hidden = !m;
    if (!m) return;
    const s = STUDENTS.find(x => x.uid === decodeURIComponent(m[1]));
    box.innerHTML = `<button type="button" id="back">← Back to directory</button>` + (!s
      ? `<h1>Student not found</h1><p>No record has this UID.</p>`
      : `<h1>${esc(s.name)}</h1><div class="banner"><b>Simulated data.</b> Skill levels use a placeholder 1–5 scale.</div>
         <div class="card">UID: ${esc(s.uid)}<br>Centre: ${esc(s.centre)}<br>Status: ${s.status === "exited" ? "Exited" : "Active"}<br>
         Year of birth: ${val(s.yearOfBirth)}<br>Enrolled on: ${val(s.enrolled)}<br>Home language: ${val(s.language)}</div>` +
        YEARS.map(y => yearCard(s, y)).join(""));
    $("back").onclick = () => { location.hash = ""; };
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", show);
  show();
})();
