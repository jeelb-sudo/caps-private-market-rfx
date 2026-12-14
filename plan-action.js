/* CAPS manual plan. Session only; append after dashboard scripts. */
(() => {
    "use strict";
    if (document.getElementById("tab-plan")) return;
    if ("undefined" == typeof DATA || "undefined" == typeof FIRST20) return;
    const e = "2026-12-14", t = 1e6, a = new Map(DATA.map(e => [ e.id, e ])), n = {
        "Memorial Hermann": "Memorial Hermann Health System",
        "Tampa Electric": "Tampa Electric (Emera)",
        "Consumers Energy": "Consumers Energy (CMS Energy)"
    }, i = FIRST20.map(e => DATA.find(t => t.name === (n[e[0]] || e[0]))?.id);
    if (20 !== i.length || i.some(e => !e) || 20 !== new Set(i).size) return void console.error("Plan: FIRST20 does not resolve uniquely.");
    const r = [ ...i, ...DATA.filter(e => !i.includes(e.id)).sort((e, t) => t.priority - e.priority || e.id - t.id).map(e => e.id) ], o = [ "Not started", "Preparing", "Ready for review", "Submitted", "Confirmed", "Blocked" ], s = [ "Not requested", "Requested", "Scheduled", "Held", "Declined" ], d = [ "Initial only", "Initial + 1 follow-up", "Initial + 2 follow-ups", "Initial + 3 follow-ups" ], c = [ "Official portal validated", "Legal / tax details approved", "Required documents approved", "Declarations approved by owner" ], l = [ "website", "deck", "onepager", "sender", "signature", "proof" ], p = [ "owner", "portal", "regEvidence", "contactName", "email", "role", "personal", "draft", "replyDraft", "dm", "dmEvidence", "meetingEvidence" ], u = [ ...p, "checks", "stage", "strategy", "reviewed", "sent", "replies", "meeting" ], m = e => String(e ?? "").replace(/[&<>"']/g, e => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[e])), f = () => {
        const e = new Date;
        return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
    }, g = t => "string" == typeof t && /^\d{4}-\d{2}-\d{2}$/.test(t) && !Number.isNaN(Date.parse(t)) && new Date(t + "T00:00:00Z").toISOString().slice(0, 10) === t && t >= e && t <= "2100-12-31", h = (e, t) => new Date(Date.parse(e + "T00:00:00Z") + 864e5 * t).toISOString().slice(0, 10), b = e => {
        try {
            const t = new URL(e);
            return !("https:" !== t.protocol || !t.hostname || t.username || t.password || /[\s<>"']/.test(e));
        } catch {
            return !1;
        }
    }, v = e => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e), y = (e, t) => b(e) ? `<a href="${m(e)}" target="_blank" rel="noopener noreferrer">${m(t)}</a>` : "", w = e => ({
        owner: "",
        portal: b(a.get(e).url) ? a.get(e).url : "",
        checks: [ !1, !1, !1, !1 ],
        stage: o[0],
        regEvidence: "",
        contactName: "",
        email: "",
        role: "",
        personal: "",
        draft: "",
        replyDraft: "",
        strategy: 3,
        reviewed: !1,
        sent: [],
        replies: [],
        dm: "",
        dmEvidence: "",
        meeting: s[0],
        meetingEvidence: ""
    });
    let x = {
        version: 1,
        config: Object.fromEntries(l.map(e => [ e, "" ])),
        batches: [ {
            date: e,
            ids: i.slice()
        } ],
        accounts: Object.fromEntries(i.map(e => [ e, w(e) ]))
    }, $ = e, k = i[0], S = "forms", q = "", E = "all", C = !1;
    const R = document.querySelector("nav.tabs");
    if (!R) return;
    const A = document.createElement("button");
    A.className = "tab", A.dataset.tab = "plan", A.textContent = "Plan in action", A.type = "button", 
    A.setAttribute("aria-controls", "tab-plan"), R.prepend(A);
    const I = document.createElement("div");
    I.id = "tab-plan", I.className = "panel cpa", R.after(I);
    const T = document.createElement("style");
    T.textContent = "\n.cpa{color:#161b26;font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5}\n.cpa *{box-sizing:border-box}.cpa [hidden]{display:none!important}\n.cpa h2,.cpa h3{font-family:Georgia,serif;font-weight:500;margin:0 0 8px}.cpa h2{font-size:27px}.cpa h3{font-size:21px}\n.cpa p{margin:6px 0 12px;max-width:85ch}.cpa .pa-muted{color:#58616b;font-size:12px}.cpa .pa-top{border-top:3px solid #0f6b6d;padding:20px 0 12px}\n.cpa .pa-status{background:#edf5f5;border-left:3px solid #0f6b6d;padding:10px 14px;margin:12px 0}\n.cpa .pa-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.cpa .pa-between{justify-content:space-between}\n.cpa button,.cpa .pa-file{font:inherit;font-size:13px;border:1px solid #bac5cc;border-radius:5px;background:white;color:#164d50;padding:7px 11px;cursor:pointer;line-height:1.4}\n.cpa button:hover{background:#edf5f5}.cpa button:disabled{opacity:.55;cursor:not-allowed}.cpa .pa-primary,.cpa button[aria-pressed=true]{background:#0f6b6d;color:white;border-color:#0f6b6d}\n.cpa :focus-visible{outline:3px solid #277eaa;outline-offset:3px}.cpa a{color:#0f6b6d;text-decoration:underline;overflow-wrap:anywhere}\n.cpa label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;min-width:0}.cpa input:not([type=checkbox]),.cpa textarea,.cpa select{width:100%;border:1px solid #bac5cc;border-radius:5px;background:white;color:#161b26;padding:8px;font:14px system-ui;min-height:37px}\n.cpa textarea{min-height:75px;resize:vertical}.cpa .pa-draft{min-height:245px}.cpa .pa-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cpa .pa-wide{grid-column:1/-1}\n.cpa .pa-metrics{display:flex;gap:22px;flex-wrap:wrap;padding:14px 0;border-top:1px solid #dce1e5;border-bottom:1px solid #dce1e5;margin:12px 0}.cpa .pa-metrics b{font:25px Georgia,serif;color:#0f6b6d;margin-right:5px}\n.cpa details{border:1px solid #dce1e5;background:white;border-radius:6px;padding:12px;margin:12px 0}.cpa summary{cursor:pointer;font-weight:600}.cpa details .pa-grid{margin-top:12px}\n.cpa .pa-work{display:grid;grid-template-columns:290px minmax(0,1fr);border:1px solid #dce1e5;border-radius:8px;overflow:hidden;background:white;margin-top:14px}\n.cpa .pa-queue{padding:14px;background:#f5f6f8;border-right:1px solid #dce1e5}.cpa .pa-queue label{margin-bottom:10px}.cpa .pa-list{max-height:760px;overflow:auto;display:grid;gap:6px;margin-top:12px}\n.cpa .pa-account{text-align:left;width:100%;color:#161b26;display:block}.cpa .pa-account small{display:block;font-size:11px;margin-top:3px}.cpa .pa-account[aria-pressed=true] small{color:white}\n.cpa .pa-detail{padding:22px;min-width:0}.cpa .pa-subnav{display:flex;gap:6px;margin:15px 0}.cpa .pa-check{flex-direction:row;align-items:center;font-weight:400;font-size:13px;padding:4px 0}.cpa .pa-check input{width:17px;height:17px;flex-shrink:0}\n.cpa .pa-section{border-top:1px solid #dce1e5;margin-top:20px;padding-top:16px}.cpa .pa-log{padding:9px 0;border-bottom:1px solid #e5e8eb;overflow-wrap:anywhere;white-space:pre-wrap}.cpa .pa-note{white-space:pre-wrap;overflow-wrap:anywhere}\n.cpa #pa-message{min-height:24px;color:#0f6b6d;font-weight:600;margin:8px 0}.cpa .pa-error{color:#963620!important}\n@media(max-width:760px){.cpa .pa-work{grid-template-columns:1fr}.cpa .pa-queue{border-right:0;border-bottom:1px solid #dce1e5}.cpa .pa-list{max-height:240px}.cpa .pa-detail{padding:15px}.cpa .pa-grid{grid-template-columns:1fr}.cpa .pa-wide{grid-column:auto}.cpa .pa-metrics{gap:10px 20px}.cpa .pa-row>label{flex:1 1 140px}}\n", 
    document.head.append(T);
    const N = [ ...document.querySelectorAll(".wrap > .filters,.wrap > #kpis,.wrap > header .sub,.wrap > header .lede") ].map(e => [ e, e.style.display ]);
    function D(e) {
        N.forEach(([t, a]) => {
            t.style.display = e ? "none" : a;
        }), A.setAttribute("aria-selected", String(e)), e && (document.querySelectorAll("nav.tabs .tab").forEach(e => e.classList.toggle("on", e === A)), 
        document.querySelectorAll(".wrap > .panel").forEach(e => e.classList.toggle("on", e === I)));
    }
    A.onclick = () => {
        D(!0);
        R.scrollLeft = 0;
    }, R.addEventListener("click", e => {
        const t = e.target.closest("button.tab");
        t && t !== A && D(!1);
    });
    const O = () => {
        C = !0;
        const e = I.querySelector("#pa-dirty");
        e && (e.textContent = "Unexported session changes");
        const t = Object.values(x.accounts), a = x.batches.find(e => e.date === $)?.ids || [], n = [ a.length, a.filter(e => "Confirmed" === x.accounts[e].stage).length, t.length, t.filter(e => "Confirmed" === e.stage).length, t.filter(e => [ "Scheduled", "Held" ].includes(e.meeting)).length, t.filter(e => "Held" === e.meeting).length ];
        I.querySelectorAll(".pa-metrics b").forEach((e, t) => e.textContent = n[t]);
    }, j = (e, t = !1) => {
        const a = I.querySelector("#pa-message");
        a.textContent = e, a.classList.toggle("pa-error", t);
    }, L = () => x.batches.find(e => e.date === $), H = () => x.accounts[k], M = e => e.replies.length ? e.replies[e.replies.length - 1].kind : "", P = e => e.sent.length ? h(e.sent[0].date, [ 0, 4, 9, 16 ][e.sent.length] || 16) : $, z = (e, t, a, n = "text", i = !1) => `<label${i ? ' class="pa-wide"' : ""}>${m(t)}<input data-field="${e}" type="${n}" value="${m(a)}" maxlength="${"url" === n ? 2e3 : 1e3}" ${"url" === n ? 'placeholder="https://…"' : ""}></label>`, U = (e, t, a, n = !0) => `<label${n ? ' class="pa-wide"' : ""}>${m(t)}<textarea data-field="${e}" maxlength="12000" ${"draft" === e ? 'class="pa-draft"' : ""}>${m(a)}</textarea></label>`, B = (e, t) => e.map((e, a) => `<option value="${m(e)}"${e === t ? " selected" : ""}>${m(e)}</option>`).join("");
    function F() {
        const t = Object.values(x.accounts), a = L()?.ids || [];
        I.innerHTML = `<section class="pa-top"><div class="pa-row pa-between"><div><h2>Plan in action</h2><p>20 new accounts daily. Two goals: confirmed registration and a decision-maker meeting.</p></div><div class="pa-row"><button data-action="export">Export private checkpoint</button><label class="pa-file">Import checkpoint<input id="pa-import" type="file" accept="application/json,.json" style="max-width:190px" aria-label="Import private JSON checkpoint"></label></div></div>\n    <div class="pa-status"><strong>Not connected: no automatic submissions, emails or replies</strong><br><span class="pa-muted">Manual only; data stays in this session unless copied or exported. Browser automation awaits credentials in a secure system and approved declarations. Never enter passwords, tokens, tax IDs or secrets.</span></div>\n    <div class="pa-row pa-between"><span id="pa-dirty" class="pa-muted">${C ? "Unexported session changes" : "Session only — export before closing"}</span><span class="pa-muted">Private checkpoints contain contact and operations data. Do not commit or publish them.</span></div>\n    <details><summary>Approved materials &amp; sender settings</summary><p class="pa-muted">Approved external HTTPS links only; no attachments or emails are sent. Optional client proof must be verified and approved.</p><div class="pa-grid">${z("config.website", "Approved website URL", x.config.website, "url")}${z("config.deck", "Approved external deck URL", x.config.deck, "url")}${z("config.onepager", "Approved external one-pager URL", x.config.onepager, "url")}${z("config.sender", "Approved sender (name / address)", x.config.sender)}${U("config.signature", "Signature", x.config.signature)}${U("config.proof", "Verified client proof — exact approved wording only", x.config.proof)}</div></details>\n    <div class="pa-row"><label>Selected daily batch<input id="pa-day" type="date" min="${e}" max="2100-12-31" value="${$}"></label><button data-action="add">Add next 20 manually</button><label>Existing batches<select id="pa-batches"><option value="">Choose a batch</option>${x.batches.map(e => `<option value="${e.date}"${e.date === $ ? " selected" : ""}>${e.date} (${e.ids.length} accounts)</option>`).join("")}</select></label></div>\n    <p class="pa-muted">Target: 20 new companies, not guaranteed submissions. First batch matches Start here; then priority order. One batch per date, no duplicate accounts, no automatic completions.</p>\n    <div class="pa-metrics"><span><b>${a.length}</b>in this daily batch</span><span><b>${a.filter(e => "Confirmed" === x.accounts[e].stage).length}</b>registered in batch</span><span><b>${t.length}</b>allocated overall</span><span><b>${t.filter(e => "Confirmed" === e.stage).length}</b>registered overall</span><span><b>${t.filter(e => [ "Scheduled", "Held" ].includes(e.meeting)).length}</b>DM meetings scheduled / held</span><span><b>${t.filter(e => "Held" === e.meeting).length}</b>meetings held</span></div>\n    <div id="pa-message" role="status" aria-live="polite"></div>\n    <div class="pa-work"><aside class="pa-queue" aria-label="Daily account queue"><label>Search this batch<input id="pa-search" type="search" value="${m(q)}" placeholder="Company or owner"></label><label>Status filter<select id="pa-filter">${B([ "all", "Registration incomplete", "Registered", "Meeting scheduled / held", "Sequence stopped" ], E)}</select></label><div id="pa-list" class="pa-list"></div></aside><section id="pa-detail" class="pa-detail" aria-label="Selected account"></section></div></section>`, 
        V(), J();
    }
    function V() {
        const e = (L()?.ids || []).filter(e => {
            const t = x.accounts[e];
            return (a.get(e).name + " " + t.owner).toLowerCase().includes(q.toLowerCase()) && ("all" === E || "Registration incomplete" === E && "Confirmed" !== t.stage || "Registered" === E && "Confirmed" === t.stage || "Meeting scheduled / held" === E && [ "Scheduled", "Held" ].includes(t.meeting) || "Sequence stopped" === E && M(t));
        });
        e.includes(k) || (k = e[0] || null), I.querySelector("#pa-list").innerHTML = e.length ? e.map(e => {
            const t = x.accounts[e], n = a.get(e);
            return `<button class="pa-account" data-id="${e}" aria-pressed="${e === k}">${m(n.name)}<small>${m(t.stage)} · ${m(t.owner || "Owner unassigned")}</small><small>${m(t.meeting)}${M(t) ? " · Sequence stopped" : ""}</small></button>`;
        }).join("") : '<p class="pa-muted">No matches. Change batch / filters or add a batch.</p>';
    }
    function J() {
        const t = I.querySelector("#pa-detail");
        if (!k) return void (t.innerHTML = "<h3>Choose a daily account</h3><p>Select a batch and account. Nothing is automatically completed.</p>");
        const n = a.get(k), i = H(), r = "undefined" == typeof DD ? null : DD[k];
        t.innerHTML = `<h3 id="pa-account-title" tabindex="-1">${m(n.name)}</h3><p class="pa-muted">${m(n.state)} · ${m(n.platform)} · ${m(n.access)} · Research priority ${m(n.priority)}</p>${z("owner", "Account owner", i.owner)}\n    <div class="pa-subnav" aria-label="Account workflow"><button data-pane="forms" aria-pressed="${"forms" === S}">Forms to be filled</button><button data-pane="mail" aria-pressed="${"mail" === S}">Mail communication</button></div>\n    ${"forms" === S ? function(e) {
            return `<p class="pa-muted">Validate, prepare and submit forms externally; log actual outcomes here. Submission is not confirmation.</p><div class="pa-grid">${z("portal", "Portal URL (HTTPS only)", e.portal, "url", !0)}<div class="pa-wide" id="pa-portal-link">${y(e.portal, "Open portal for manual review")}</div><div class="pa-wide">${c.map((t, a) => `<label class="pa-check"><input data-check="${a}" type="checkbox"${e.checks[a] ? " checked" : ""}>${t}</label>`).join("")}</div><label>Registration stage<select data-field="stage">${B(o, e.stage)}</select></label>${U("regEvidence", "Registration evidence / confirmation reference (no secrets)", e.regEvidence)}<p class="pa-muted pa-wide">Ready / Submitted / Confirmed require owner, HTTPS portal and all checks. Enter evidence before Submitted / Confirmed. Confirmed means the buyer acknowledged registration, not just receipt.</p></div>${G(e)}`;
        }(i) : function(t) {
            const a = M(t), n = t.sent.length, i = n >= t.strategy + 1;
            return `<p class="pa-muted">Draft, review, copy, send externally, then log evidence. Check your mailbox before each follow-up. Any logged reply, opt-out or bounce permanently stops this account’s sequence.</p>\n    <div class="pa-grid">${z("contactName", "Contact name (verified by you)", t.contactName)}${z("role", "Contact role", t.role)}${z("email", "Contact email — plain text only", t.email, "text", !0)}${U("personal", "Personalization — verified needs / relevant context only", t.personal)}<label class="pa-wide">Sequence strategy<select data-field="strategy">${d.map((e, a) => `<option value="${a}"${t.strategy === a ? " selected" : ""}>${e}</option>`).join("")}</select></label></div>\n    <p><strong>${a ? "Stopped: " + m(a) : i ? "Sequence cap reached" : `Next: ${n ? "follow-up " + n : "initial email"}${n ? " · earliest " + P(t) : ""}`}</strong><br><span class="pa-muted">Maximum: initial + 3 follow-ups at day 4 / 9 / 16. Angles: introduction, route clarification, scoped discovery, close-out. No restart or automatic rescheduling.</span></p>\n    <div class="pa-row"><button data-action="draft"${a || i ? " disabled" : ""}>Build draft for review</button><button data-action="copy">Copy draft</button></div><div class="pa-grid" style="margin-top:12px">${U("draft", "Editable outbound draft — include subject and body", t.draft)}</div>\n    <label class="pa-check"><input data-field="reviewed" type="checkbox"${t.reviewed ? " checked" : ""}${a || i ? " disabled" : ""}>I reviewed recipient, claims, links, approval and permission to contact.</label>\n    <section class="pa-section"><h3>Record a manual send</h3><p class="pa-muted">Log external sends only. Identify message and date; never include credentials.</p><div class="pa-grid"><label>Actual sent date<input id="pa-sent-date" type="date" min="${e}" max="${f()}" value="${f()}"></label><label>Sent evidence / message reference<input id="pa-sent-proof" maxlength="2000"></label></div><label class="pa-check"><input id="pa-mailbox" type="checkbox">I checked the mailbox: no reply, opt-out or bounce before this send.</label><button data-action="sent"${a || i ? " disabled" : ""}>Record manual send with evidence</button><div>${t.sent.map((e, t) => `<div class="pa-log"><strong>${t ? "Follow-up " + t : "Initial"} · ${e.date}</strong> · ${m(e.email)}<br>${m(e.evidence)}</div>`).join("") || '<p class="pa-muted">No sends recorded.</p>'}</div></section>\n    <section class="pa-section"><h3>Reply log &amp; manual response</h3><div class="pa-grid"><label>Outcome<select id="pa-reply-kind">${B([ "Reply", "Opt-out", "Bounce" ], "Reply")}</select></label><label>Received date<input id="pa-reply-date" type="date" min="${e}" max="${f()}" value="${f()}"></label><label class="pa-wide">Reply summary / evidence<textarea id="pa-reply-text" maxlength="4000"></textarea></label></div><button data-action="reply">Log outcome &amp; stop sequence</button>${t.replies.map(e => `<div class="pa-log"><strong>${m(e.kind)} · ${e.date}</strong><br>${m(e.text)}</div>`).join("")}\n    <p class="pa-muted">Review replies manually. No sequence restart. Opt-out / bounce blocks reply drafting and copying.</p><div class="pa-row"><button data-action="replydraft">Draft reply for review</button><button data-action="copyreply">Copy reply draft</button></div>${U("replyDraft", "Editable reply — review before using externally", t.replyDraft)}</section>${G(t)}`;
        }(i)}\n    <details><summary>Research reference — verify before using</summary><p class="pa-muted">Verify research; it is not approval or relationship evidence. Client references are never auto-copied.</p><p>${y(n.url, "Research portal reference")}</p>${r ? `<p>${m(r.needs || "")}</p><p class="pa-muted">Publicly researched leaders (not confirmed contacts)</p>${(r.leaders || []).map(e => `<p>${m(e.name)} — ${m(e.title)} ${y(e.source_url, "Source")}</p>`).join("")}` : "<p>No additional research available.</p>"}</details>`;
    }
    function G(e) {
        return `<section class="pa-section"><h3>Decision-maker &amp; meeting goal</h3><div class="pa-grid">${z("dm", "Identified decision-maker / responsible buyer and role", e.dm, "text", !0)}${U("dmEvidence", "Owner identification evidence — source / confirmation", e.dmEvidence)}<label>Meeting status<select data-field="meeting">${B(s, e.meeting)}</select></label>${U("meetingEvidence", "Meeting evidence — date, participants and confirmation / notes", e.meetingEvidence)}<p class="pa-muted pa-wide">Scheduled / Held requires owner, identified decision-maker and both evidence fields. Requests are not booked meetings.</p></div></section>`;
    }
    function W(e) {
        return ![ "Ready for review", "Submitted", "Confirmed" ].includes(e.stage) || e.owner.trim() && b(e.portal) && e.checks.every(Boolean) ? [ "Submitted", "Confirmed" ].includes(e.stage) && !e.regEvidence.trim() ? "Submitted / Confirmed requires registration evidence." : ![ "Scheduled", "Held" ].includes(e.meeting) || e.owner.trim() && e.dm.trim() && e.dmEvidence.trim() && e.meetingEvidence.trim() ? "" : "Scheduled / Held requires owner, identified decision-maker and both evidence fields." : "This registration stage requires owner, HTTPS portal and all validation checks.";
    }
    function Z(e) {
        return [ "website", "deck", "onepager" ].some(t => e[t] && !b(e[t])) ? "Approved links must be HTTPS URLs without embedded credentials." : "";
    }
    function _(n) {
        const i = e => {
            throw new Error(e);
        }, d = e => e && "object" == typeof e && !Array.isArray(e), c = (e, t) => d(e) && Object.keys(e).length === t.length && t.every(t => Object.prototype.hasOwnProperty.call(e, t)), m = (e, t = 12e3) => "string" == typeof e && e.length <= t;
        c(n, [ "version", "config", "batches", "accounts" ]) && 1 === n.version || i("Unsupported checkpoint schema/version."), 
        (!c(n.config, l) || l.some(e => !m(n.config[e])) || Z(n.config)) && i("Invalid settings or approved URLs."), 
        Array.isArray(n.batches) && n.batches.length && !(n.batches.length > Math.ceil(DATA.length / 20)) && d(n.accounts) || i("Invalid batch/account collection.");
        let y = new Set, w = "";
        n.batches.forEach((t, n) => {
            (!c(t, [ "date", "ids" ]) || !g(t.date) || t.date <= w || !Array.isArray(t.ids) || !t.ids.length || t.ids.length > 20) && i("Invalid, duplicate or unordered batch date."), 
            0 === n && t.date !== e && i("First batch must start " + e + ".");
            const o = r.slice(y.size, y.size + 20);
            (t.ids.length !== o.length || t.ids.some((e, t) => !Number.isInteger(e) || !a.has(e) || y.has(e) || e !== o[t])) && i("Batch IDs must follow the first-20 / priority order without duplicates."), 
            t.ids.forEach(e => y.add(e)), w = t.date;
        }), (Object.keys(n.accounts).length !== y.size || Object.keys(n.accounts).some(e => !y.has(+e) || String(+e) !== e)) && i("Account IDs do not match batches.");
        for (const e of y) {
            const t = n.accounts[e], a = n.batches.find(t => t.ids.includes(e)).date;
            (!c(t, u) || p.some(e => !m(t[e])) || t.portal && !b(t.portal) || !o.includes(t.stage) || !s.includes(t.meeting) || !Number.isInteger(t.strategy) || t.strategy < 0 || t.strategy > 3 || "boolean" != typeof t.reviewed || !Array.isArray(t.checks) || 4 !== t.checks.length || t.checks.some(e => "boolean" != typeof e)) && i("Invalid account fields, URLs or status values.");
            const r = W(t);
            r && i(r), (!Array.isArray(t.sent) || t.sent.length > t.strategy + 1 || !Array.isArray(t.replies) || t.replies.length > 100) && i("Invalid logs or sequence cap."), 
            t.sent.forEach((e, n) => {
                (!c(e, [ "date", "evidence", "email", "draft" ]) || !g(e.date) || e.date < a || e.date > f() || !m(e.evidence, 2e3) || !e.evidence.trim() || !m(e.email, 1e3) || !v(e.email) || !m(e.draft) || !e.draft.trim() || n && (e.date < h(t.sent[0].date, [ 0, 4, 9, 16 ][n]) || e.date <= t.sent[n - 1].date)) && i("Invalid send evidence or follow-up timing.");
            }), t.replies.forEach(e => {
                (!c(e, [ "kind", "date", "text" ]) || ![ "Reply", "Opt-out", "Bounce" ].includes(e.kind) || !g(e.date) || e.date < a || e.date > f() || !m(e.text, 4e3) || !e.text.trim()) && i("Invalid reply log.");
            }), !t.reviewed || t.draft.trim() && v(t.email) && t.contactName.trim() && t.role.trim() && t.owner.trim() && n.config.sender.trim() && n.config.signature.trim() && [ "website", "deck", "onepager" ].every(e => b(n.config[e])) && !t.replies.length && !(t.sent.length >= t.strategy + 1) || i("Invalid review prerequisites.");
        }
        return new Blob([ JSON.stringify(n) ]).size > t && i("Checkpoint exceeds 1 MB limit."), 
        !0;
    }
    I.addEventListener("input", e => {
        const t = e.target, a = t.dataset.field;
        if ("pa-search" === t.id) return q = t.value, V(), void J();
        if (!a || "SELECT" === t.tagName || "checkbox" === t.type) return;
        if (a.startsWith("config.")) {
            x.config[a.slice(7)] = t.value, Object.values(x.accounts).forEach(e => e.reviewed = !1);
            const e = I.querySelector("[data-field=reviewed]");
            return e && (e.checked = !1), void O();
        }
        if (!H()) return;
        const n = H();
        if (n[a] = t.value, [ "contactName", "role", "email", "personal", "draft", "owner" ].includes(a)) {
            n.reviewed = !1;
            const e = I.querySelector("[data-field=reviewed]");
            e && (e.checked = !1);
        }
        if (W(n)) {
            if ([ "Ready for review", "Submitted", "Confirmed" ].includes(n.stage) && (!n.owner.trim() || !b(n.portal) || !n.checks.every(Boolean) || [ "Submitted", "Confirmed" ].includes(n.stage) && !n.regEvidence.trim())) {
                n.stage = "Preparing";
                const e = I.querySelector("[data-field=stage]");
                e && (e.value = n.stage);
            }
            if ([ "Scheduled", "Held" ].includes(n.meeting) && (!n.owner.trim() || !n.dm.trim() || !n.dmEvidence.trim() || !n.meetingEvidence.trim())) {
                n.meeting = "Requested";
                const e = I.querySelector("[data-field=meeting]");
                e && (e.value = n.meeting);
            }
            j("Milestone reverted: required evidence or approval was removed.");
        }
        "portal" === a && (I.querySelector("#pa-portal-link").innerHTML = y(n.portal, "Open portal for manual review")), 
        O();
    }), I.addEventListener("change", a => {
        const n = a.target;
        if ("pa-import" === n.id) return void async function(e) {
            if (e) if (e.size > t) j("Checkpoint exceeds 1 MB limit.", !0); else try {
                const t = JSON.parse(await e.text());
                if (_(t), !confirm("Replace this session with the private checkpoint? Export current work first if needed.")) return;
                x = t, $ = x.batches[0].date, k = i[0], q = "", E = "all", C = !1, F(), j("Checkpoint imported and validated. Existing session replaced; no duplicate batches added.");
            } catch (e) {
                j("Import rejected: " + e.message, !0);
            }
        }(n.files[0]);
        if ("pa-day" === n.id || "pa-batches" === n.id) return g(n.value) ? ($ = n.value, 
        void F()) : void j("Choose a valid date on or after " + e, !0);
        if ("pa-filter" === n.id) return E = n.value, V(), void J();
        const r = H();
        if (!r) return;
        if (void 0 !== n.dataset.check) return r.checks[+n.dataset.check] = n.checked, W(r) && (r.stage = "Preparing"), 
        O(), void F();
        const o = n.dataset.field;
        if (o) {
            if ("reviewed" === o) return !n.checked || r.draft.trim() && v(r.email) && r.contactName.trim() && r.role.trim() && r.owner.trim() && x.config.sender.trim() && x.config.signature.trim() && [ "website", "deck", "onepager" ].every(e => b(x.config[e])) && !Z(x.config) ? (r.reviewed = n.checked, 
            void O()) : (n.checked = !1, void j("Before review: supply owner, contact name / role / email, draft, sender, signature and all three approved material URLs.", !0));
            if ("SELECT" === n.tagName) {
                const e = r[o];
                r[o] = "strategy" === o ? +n.value : n.value;
                const t = W(r) || ("strategy" === o && r.sent.length > r.strategy + 1 ? "Strategy cannot be reduced below sends already recorded." : "");
                if (t) return r[o] = e, n.value = e, void j(t, !0);
                "strategy" === o && (r.reviewed = !1), O(), F();
            }
        }
    }), I.addEventListener("click", async e => {
        const t = e.target.closest("button");
        if (!t) return;
        if (t.dataset.id) return k = +t.dataset.id, V(), J(), void I.querySelector("#pa-account-title")?.focus();
        if (t.dataset.pane) return S = t.dataset.pane, J(), void I.querySelector(`[data-pane="${S}"]`).focus();
        const n = t.dataset.action, i = H();
        if (n) {
            if ("add" === n) {
                if (L()) return void j("This date already has a batch. Choose an unused date; existing batches are never duplicated.", !0);
                const e = x.batches[x.batches.length - 1].date;
                if ($ <= e) return void j("New batches must use a date after " + e + ".", !0);
                const t = new Set(x.batches.flatMap(e => e.ids)), a = r.filter(e => !t.has(e)).slice(0, 20);
                return a.length ? (x.batches.push({
                    date: $,
                    ids: a
                }), a.forEach(e => x.accounts[e] = w(e)), k = a[0], O(), F(), void j(`${a.length} accounts allocated. No submissions or sends recorded.`)) : void j("All research accounts have been allocated. No duplicates added.");
            }
            if ("export" !== n) {
                if (i) {
                    if ("draft" === n) {
                        const e = Z(x.config);
                        if (e) return void j(e, !0);
                        if (M(i) || i.sent.length >= i.strategy + 1) return;
                        if (i.draft && !confirm("Replace the editable draft? Existing edits will be lost.")) return;
                        i.draft = function(e) {
                            const t = a.get(k), n = x.config, i = e.sent.length;
                            return `Subject: ${i ? "Following up: " : ""}Supplier registration and IT services — ${t.name}\n\nHello ${e.contactName || "[verified contact name]"},\n\n${i ? "Following up on the supplier-registration route and the appropriate IT-services owner." : "I’m reaching out from CAPS to understand your supplier-registration process and the right owner for an IT-services introduction."}\n\n${i === 2 ? "Would a short discovery conversation around one approved service area be useful before sharing a broader capabilities overview?" : i === 3 ? "I will close this outreach sequence after this note. If the timing changes, we would welcome guidance on the appropriate supplier intake route." : e.personal || "[Add a verified, company-specific reason for reaching out.]"}\n\nCould you direct us to the relevant procurement / IT owner and advise whether a brief introductory meeting would be appropriate?${n.proof ? "\n\n" + n.proof : ""}${[ [ "website", "Website" ], [ "deck", "Capabilities deck" ], [ "onepager", "One-page overview" ] ].filter(([e]) => n[e]).map(([e, t]) => "\n" + t + ": " + n[e]).join("")}\n\nIf this is not relevant, please let me know and I will stop following up.\n\n${n.signature || "[Approved signature]"}`;
                        }(i), i.reviewed = !1, O(), J(), j("Draft prepared for human review. Nothing sent.");
                    }
                    if ("copy" === n || "copyreply" === n) {
                        if ("copyreply" === n && i.replies.some(e => [ "Opt-out", "Bounce" ].includes(e.kind))) return void j("Reply copying blocked after opt-out or bounce.", !0);
                        const e = "copy" === n ? i.draft : i.replyDraft;
                        if (!e.trim()) return void j("Create or enter a draft first.", !0);
                        if ("copy" === n && !i.reviewed) return void j("Complete the review checkbox before copying the outbound draft.", !0);
                        if ("copy" === n && (M(i) || i.sent.length >= i.strategy + 1)) return void j("Outbound sequence is stopped or capped.", !0);
                        try {
                            await navigator.clipboard.writeText(e), j("Draft copied. Nothing sent or recorded.");
                        } catch {
                            const e = I.querySelector(`[data-field="${"copy" === n ? "draft" : "replyDraft"}"]`);
                            e.focus(), e.select(), j("Clipboard unavailable. Draft selected: use your keyboard copy command.");
                        }
                    }
                    if ("sent" === n) {
                        const e = I.querySelector("#pa-sent-date").value, t = I.querySelector("#pa-sent-proof").value.trim(), a = M(i) ? "Sequence stopped by a logged response." : i.sent.length >= i.strategy + 1 ? "Sequence cap reached." : i.reviewed && i.draft.trim() ? i.owner.trim() && v(i.email) ? I.querySelector("#pa-mailbox").checked ? !g(e) || e > f() ? "Actual send date must be valid and not in the future." : e < $ ? "Send cannot precede this account’s batch date." : i.sent.length && (e < P(i) || e <= i.sent[i.sent.length - 1].date) ? "Follow-up is too early: respect day 4 / 9 / 16 and prior send dates." : t ? Z(x.config) : "Sent evidence is required." : "Check the mailbox and confirm no stop condition first." : "Owner and valid contact email required." : "Review the current draft first.";
                        if (a) return void j(a, !0);
                        i.sent.push({
                            date: e,
                            evidence: t,
                            email: i.email,
                            draft: i.draft
                        }), i.reviewed = !1, O(), F(), j("Manual send recorded with evidence. No email sent by this dashboard.");
                    }
                    if ("reply" === n) {
                        if (i.replies.length >= 100) return void j("Reply log limit reached (100 entries). Export the checkpoint for review.", !0);
                        const e = I.querySelector("#pa-reply-kind").value, t = I.querySelector("#pa-reply-date").value, a = I.querySelector("#pa-reply-text").value.trim();
                        if (!g(t) || t > f() || t < $ || !a) return void j("Enter a received date on / after the batch date (not future) and reply evidence.", !0);
                        i.replies.push({
                            kind: e,
                            date: t,
                            text: a
                        }), i.reviewed = !1, O(), F(), j("Outcome logged. Sequence stopped; no further outbound sequence steps allowed.");
                    }
                    if ("replydraft" === n) {
                        if (!i.replies.length || i.replies.some(e => [ "Opt-out", "Bounce" ].includes(e.kind))) return void j("Reply drafting requires a logged reply and no opt-out or bounce.", !0);
                        if (i.replyDraft && !confirm("Replace the current reply draft?")) return;
                        i.replyDraft = `Subject: Re: Supplier registration and IT services\n\nHello ${i.contactName || "[contact name]"},\n\nThank you for your reply.\n\n[Address the specific questions in the reply. Verify every claim and any requested material before sharing.]\n\n[If appropriate, confirm the registration next step or propose meeting times with the responsible decision-maker.]\n\n${x.config.signature || "[Approved signature]"}`, 
                        O(), J(), j("Reply draft prepared for review only; sequence remains stopped.");
                    }
                }
            } else try {
                _(x);
                const e = new Blob([ JSON.stringify(x) ], {
                    type: "application/json"
                }), t = URL.createObjectURL(e), a = document.createElement("a");
                a.href = t, a.download = "caps-private-plan-" + f() + ".json", a.click(), setTimeout(() => URL.revokeObjectURL(t), 1e3), 
                C = !1, I.querySelector("#pa-dirty").textContent = "Checkpoint download requested — confirm it saved", 
                j("Private checkpoint download requested. Store securely; never publish it.");
            } catch (e) {
                j("Export blocked: " + e.message, !0);
            }
        }
    }), window.addEventListener("beforeunload", e => {
        C && (e.preventDefault(), e.returnValue = "");
    }), window.CAPSPlan = Object.freeze({
        version: 1,
        validate: _,
        stats: () => ({
            batches: x.batches.length,
            allocated: Object.keys(x.accounts).length,
            dirty: C
        }),
        firstIds: () => i.slice()
    }), F(), D(!0), R.scrollLeft = 0;
})();