const missionForm = document.querySelector("#mission-form");
const leadForm = document.querySelector("#lead-form");
const leadCaseSelect = document.querySelector("#lead-case");
const leadGapSelect = document.querySelector("#lead-gap");
const missionSummary = document.querySelector("#mission-summary");
const caseGrid = document.querySelector("#case-grid");
const caseSpotlight = document.querySelector("#case-spotlight");
const launchCaseGrid = document.querySelector("#launch-case-grid");
const standaloneCasePage = document.querySelector("#standalone-case-page");
const standaloneCaseShell = document.querySelector("#standalone-case-shell");
const reviewPanel = document.querySelector("#review-panel");
const caseReview = document.querySelector("#case-review");
const launchBlueprint = document.querySelector("#launch-blueprint");
const missionRoadmap = document.querySelector("#mission-roadmap");
const approvalPacket = document.querySelector("#approval-packet");
const leadPreview = document.querySelector("#lead-preview");
const mainSections = Array.from(document.querySelectorAll("main > section:not(#standalone-case-page)"));

const { cases, sourceHubs, editorialQueues, launchPlan, schema } = window.MYSTERY_ATLAS_DATA;
const sourceHubMap = new Map(sourceHubs.map((hub) => [hub.id, hub]));

let selectedCaseId = editorialQueues.launchShortlistIds[0] || cases[0]?.id;

function isPublishedCase(item) {
  return item?.editorialStatus === "published";
}

function getRouteCaseId() {
  const params = new URLSearchParams(window.location.search);
  return params.get("case");
}

function setRouteForCase(caseId) {
  const item = cases.find((entry) => entry.id === caseId);
  if (!isPublishedCase(item)) return;
  const url = new URL(window.location.href);
  if (url.searchParams.get("case") === caseId) return;
  url.searchParams.set("case", caseId);
  history.pushState(null, "", url);
}

function clearCaseRoute() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("case")) return;
  url.searchParams.delete("case");
  history.replaceState(null, "", url);
}

function formatLabel(value) {
  return String(value)
    .split("-")
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

function getFilters() {
  const formData = new FormData(missionForm);
  return {
    editorialStatus: formData.get("editorialStatus"),
    era: formData.get("era"),
    region: formData.get("region"),
    category: formData.get("category"),
    accessibility: formData.get("accessibility"),
    sortBy: formData.get("sortBy")
  };
}

function compareCases(sortBy) {
  if (sortBy === "title") {
    return (left, right) => left.title.localeCompare(right.title);
  }

  if (sortBy === "publicInterest") {
    return (left, right) => right.scores.publicInterest - left.scores.publicInterest || right.launchScore - left.launchScore;
  }

  if (sortBy === "sourceTrail") {
    return (left, right) => right.scores.sourceTrail - left.scores.sourceTrail || right.launchScore - left.launchScore;
  }

  return (left, right) => right.launchScore - left.launchScore || left.title.localeCompare(right.title);
}

function getFilteredCases() {
  const filters = getFilters();

  return cases
    .filter((item) => {
      if (filters.editorialStatus !== "all" && item.editorialStatus !== filters.editorialStatus) return false;
      if (filters.era !== "all" && item.era !== filters.era) return false;
      if (filters.region !== "all" && item.region !== filters.region) return false;
      if (filters.category !== "all" && item.category !== filters.category) return false;
      if (filters.accessibility !== "all" && item.accessibility !== filters.accessibility) return false;
      return true;
    })
    .sort(compareCases(filters.sortBy));
}

function getSelectedCase(filteredCases) {
  const selected = filteredCases.find((item) => item.id === selectedCaseId);
  if (selected) return selected;
  return filteredCases[0] || cases[0];
}

function getHubNames(hubIds) {
  return hubIds.map((hubId) => sourceHubMap.get(hubId)?.name || formatLabel(hubId));
}

function getLeadCaseOptions() {
  return cases
    .filter((item) => item.editorialStatus === "published")
    .sort((left, right) => right.launchScore - left.launchScore);
}

function populateLeadCaseOptions(currentCase) {
  const options = getLeadCaseOptions();
  const preferredId = currentCase?.id && isPublishedCase(currentCase) ? currentCase.id : options[0]?.id;
  const selectedId = leadCaseSelect.value || preferredId;

  leadCaseSelect.innerHTML = options
    .map((item) => `<option value="${item.id}" ${item.id === selectedId ? "selected" : ""}>${item.title}</option>`)
    .join("");
}

function populateLeadGapOptions() {
  const selectedLeadCase = cases.find((item) => item.id === leadCaseSelect.value) || getLeadCaseOptions()[0];
  const options = [selectedLeadCase.missingPiece, ...selectedLeadCase.evidenceThreshold];
  const currentValue = leadGapSelect.value;

  leadGapSelect.innerHTML = options
    .map((item, index) => {
      const selected = currentValue ? item === currentValue : index === 0;
      return `<option value="${item.replace(/"/g, "&quot;")}" ${selected ? "selected" : ""}>${item}</option>`;
    })
    .join("");
}

function renderMissionSummary(filteredCases) {
  const candidateCount = cases.filter((item) => item.editorialStatus === "candidate").length;
  const researchingCount = cases.filter((item) => item.editorialStatus === "researching").length;
  const flaggedCount = cases.filter((item) => item.editorialStatus === "flagged").length;
  const publishedCount = cases.filter((item) => item.editorialStatus === "published").length;
  const bestLaunchCase = cases.find((item) => item.id === editorialQueues.launchShortlistIds[0]) || filteredCases[0] || cases[0];

  missionSummary.innerHTML = `
    <article class="summary-card">
      <p class="eyebrow">Intake total</p>
      <div class="score-value">${editorialQueues.intakeCount}</div>
      <p class="summary-copy">A large top-of-funnel list helps us discover patterns, but only if the cases stay structured and rated.</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Research queue</p>
      <div class="score-value">${researchingCount}</div>
      <p class="summary-copy">These are the actively researched cases still being shaped behind the scenes.</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Published / flagged</p>
      <div class="score-value">${publishedCount} / ${flaggedCount}</div>
      <p class="summary-copy">The first launch wave is live. Flagged still means high-noise or low-confidence.</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Top shortlist</p>
      <div class="score-value">${bestLaunchCase.shortTitle}</div>
      <p class="summary-copy">${bestLaunchCase.launchAngle}</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Visible now</p>
      <div class="score-value">${filteredCases.length}</div>
      <p class="summary-copy">This reflects the current filters, not the total intake volume.</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Approval rule</p>
      <div class="summary-copy">${schema.approvalRule}</div>
    </article>
  `;
}

function renderStandaloneCasePage(currentCase, routeCaseId) {
  const hubNames = getHubNames(currentCase.startingHubs);

  if (!routeCaseId || !isPublishedCase(currentCase)) {
    standaloneCasePage.classList.add("hidden");
    standaloneCaseShell.innerHTML = "";
    mainSections.forEach((section) => section.classList.remove("hidden"));
    return;
  }

  standaloneCasePage.classList.remove("hidden");
  mainSections.forEach((section) => section.classList.add("hidden"));

  standaloneCaseShell.innerHTML = `
    <div class="standalone-shell">
      <button class="ghost-button card-button" type="button" data-home-link="true">Back to main site</button>
      <div class="standalone-hero">
        <article class="standalone-section">
          <div class="standalone-kicker">
            <span class="status-chip published">Published case</span>
            <span class="bureau-chip">${formatLabel(currentCase.category)}</span>
            <span class="bureau-chip">${formatLabel(currentCase.region)}</span>
            <span class="bureau-chip">${currentCase.launchScore} launch score</span>
          </div>
          <p class="eyebrow">The Missing Piece case file</p>
          <h2 class="standalone-title">${currentCase.title}</h2>
          <p class="standalone-lead">${currentCase.whyItMatters}</p>
          <div class="score-breakdown">
            <span class="score-pill">Interest ${currentCase.scores.publicInterest}/5</span>
            <span class="score-pill">Sources ${currentCase.scores.sourceTrail}/5</span>
            <span class="score-pill">Clarity ${currentCase.scores.clarity}/5</span>
            <span class="score-pill">Actionability ${currentCase.scores.actionability}/5</span>
          </div>
        </article>
        <aside class="standalone-section">
          <p class="eyebrow">Missing piece</p>
          <div class="score-value">${currentCase.shortTitle}</div>
          <p class="standalone-note">${currentCase.missingPiece}</p>
          <p class="eyebrow">Where to start sourcing</p>
          <div class="score-breakdown">
            ${hubNames.map((name) => `<span class="score-pill">${name}</span>`).join("")}
          </div>
        </aside>
      </div>

      <div class="standalone-meta">
        <article class="standalone-section">
          <p class="eyebrow">Accepted facts</p>
          <ul class="bullet-list">
            ${currentCase.acceptedFacts.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
        <article class="standalone-section">
          <p class="eyebrow">Major theories</p>
          <ul class="bullet-list">
            ${currentCase.majorTheories.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
        <article class="standalone-section">
          <p class="eyebrow">How you can help</p>
          <ul class="bullet-list">
            ${currentCase.helpActions.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
        <article class="standalone-section">
          <p class="eyebrow">What evidence would count</p>
          <ul class="bullet-list">
            ${currentCase.evidenceThreshold.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      </div>

      <div class="standalone-grid">
        <article class="standalone-section">
          <p class="eyebrow">Extended timeline</p>
          <div class="review-timeline">
            ${currentCase.reviewTimeline
              .map(
                (item) => `
                  <article class="timeline-entry">
                    <span class="timeline-date">${item.date}</span>
                    <strong>${item.title}</strong>
                    <p>${item.detail}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </article>
        <article class="standalone-section">
          <p class="eyebrow">Reference trail</p>
          <div class="link-stack">
            ${currentCase.reviewLinks
              .map(
                (item) => `
                  <a class="resource-link" href="${item.url}" target="_blank" rel="noreferrer">
                    <span>${item.label}</span>
                    <span class="resource-kind">${formatLabel(item.kind)}</span>
                  </a>
                `
              )
              .join("")}
          </div>
          <p class="eyebrow">Citations and confidence</p>
          <div class="link-stack">
            ${currentCase.citations
              .map(
                (item) => `
                  <article class="citation-card">
                    <div class="citation-top">
                      <span class="resource-kind ${item.confidence}">${formatLabel(item.confidence)} confidence</span>
                      <span class="resource-kind">${formatLabel(item.status)}</span>
                    </div>
                    <a class="resource-link" href="${item.url}" target="_blank" rel="noreferrer">
                      <span>${item.title}</span>
                      <span class="resource-kind">${item.url.includes("imdb.com") ? "TV / Movie" : "Source"}</span>
                    </a>
                  </article>
                `
              )
              .join("")}
          </div>
          <p class="eyebrow">Podcast / YouTube / movie trail</p>
          <div class="link-stack">
            ${currentCase.mediaLinks
              .map(
                (item) => `
                  <a class="resource-link" href="${item.url}" target="_blank" rel="noreferrer">
                    <span>${item.label}</span>
                    <span class="resource-kind">${formatLabel(item.kind)}</span>
                  </a>
                `
              )
              .join("")}
          </div>
        </article>
      </div>
    </div>
  `;
}

function renderLaunchCases() {
  const publishedCases = editorialQueues.publishedIds
    .map((caseId) => cases.find((item) => item.id === caseId))
    .filter(Boolean)
    .sort((left, right) => right.launchScore - left.launchScore);

  launchCaseGrid.innerHTML = `
    ${publishedCases
      .map(
        (item) => `
          <article class="issuer-card approval-card launch-card-public ${item.id === selectedCaseId ? "selected" : ""}">
            <div class="case-card-top">
              <p class="eyebrow">Public launch</p>
              <span class="decision-chip approve">Live now</span>
            </div>
            <h4>${item.title}</h4>
            <p class="muted">${item.launchAngle}</p>
            <div class="bureau-row">
              <span class="status-chip published">Published</span>
              <span class="bureau-chip">${item.launchScore} score</span>
              <span class="bureau-chip">${formatLabel(item.category)}</span>
            </div>
            <p class="editorial-note">${item.whyItMatters}</p>
            <div class="score-breakdown">
              ${item.publicMissions.slice(0, 2).map((mission) => `<span class="score-pill">${mission}</span>`).join("")}
            </div>
            <button class="ghost-button card-button" type="button" data-case-id="${item.id}" data-route-case="true">Explore launch page</button>
          </article>
        `
      )
      .join("")}
  `;
}

function renderCaseGrid(filteredCases) {
  caseGrid.innerHTML = filteredCases.length
    ? filteredCases
        .map(
          (item) => `
            <article class="issuer-card case-card ${item.id === selectedCaseId ? "selected" : ""}" data-case-id="${item.id}">
              <div class="case-card-top">
                <p class="eyebrow">${item.shortTitle}</p>
                <span class="tier-chip">${item.rating} rating</span>
              </div>
              <h4>${item.title}</h4>
              <p class="muted">${item.hook}</p>
              <div class="bureau-row">
                <span class="status-chip ${item.editorialStatus}">${formatLabel(item.editorialStatus)}</span>
                <span class="bureau-chip">${formatLabel(item.category)}</span>
                <span class="bureau-chip">${formatLabel(item.region)}</span>
                <span class="bureau-chip">${item.launchScore} score</span>
              </div>
              <p class="case-brief"><strong>Missing piece:</strong> ${item.missingPiece}</p>
              <p class="editorial-note">${item.editorialNote}</p>
              ${
                item.approvalState === "needs-approval"
                  ? `<div class="approval-tag">Launch shortlist: waiting for your approval</div>`
                  : ""
              }
              <button class="ghost-button card-button" type="button" data-case-id="${item.id}">Open review</button>
            </article>
          `
        )
        .join("")
    : `
      <article class="issuer-card">
        <p class="eyebrow">No matches</p>
        <h4>Nothing fits those filters yet.</h4>
        <p class="muted">That is useful too. It tells us which part of the intake is still thin or overly niche.</p>
      </article>
    `;
}

function renderSpotlight(currentCase) {
  const hubNames = getHubNames(currentCase.startingHubs);
  const approvalLabel =
    currentCase.approvalState === "approved"
      ? "Live now"
      : currentCase.approvalState === "needs-approval"
        ? "Approval pending"
        : "Not on launch shortlist";

  caseSpotlight.innerHTML = `
    <article class="recommendation-card">
      <div class="recommendation-head">
        <div>
          <div class="card-top">
            <h4>${currentCase.title}</h4>
            <span class="status-chip ${currentCase.editorialStatus}">${formatLabel(currentCase.editorialStatus)}</span>
          </div>
          <div class="card-meta">
            <span>${formatLabel(currentCase.region)}</span>
            <span>${formatLabel(currentCase.era)}</span>
            <span>${formatLabel(currentCase.category)}</span>
            <span>${approvalLabel}</span>
          </div>
        </div>
        <div>
          <div class="fit-score">${currentCase.launchScore}</div>
          <span class="fit-tag">${currentCase.rating} rating</span>
        </div>
      </div>
      <p class="muted">${currentCase.whyItMatters}</p>
      <div class="score-breakdown">
        <span class="score-pill">Interest ${currentCase.scores.publicInterest}/5</span>
        <span class="score-pill">Sources ${currentCase.scores.sourceTrail}/5</span>
        <span class="score-pill">Clarity ${currentCase.scores.clarity}/5</span>
        <span class="score-pill">Actionability ${currentCase.scores.actionability}/5</span>
        <span class="score-pill warn">Noise ${currentCase.scores.noiseRisk}/5</span>
      </div>
      <div>
        <p class="eyebrow">What is missing</p>
        <p class="summary-copy">${currentCase.missingPiece}</p>
      </div>
      <div>
        <p class="eyebrow">Where to start sourcing</p>
        <div class="score-breakdown">
          ${hubNames.map((name) => `<span class="score-pill">${name}</span>`).join("")}
        </div>
      </div>
      <div>
        <p class="eyebrow">Public missions</p>
        <ul class="bullet-list">
          ${currentCase.publicMissions.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="review-links-grid">
        <div>
          <p class="eyebrow">Accepted facts</p>
          <ul class="bullet-list">
            ${currentCase.acceptedFacts.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div>
          <p class="eyebrow">Major theories</p>
          <ul class="bullet-list">
            ${currentCase.majorTheories.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div>
        <p class="eyebrow">Evidence that would justify promotion</p>
        <ul class="bullet-list">
          ${currentCase.evidenceSignals.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="review-links-grid">
        <div>
          <p class="eyebrow">How you can help</p>
          <ul class="bullet-list">
            ${currentCase.helpActions.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div>
          <p class="eyebrow">What evidence would count</p>
          <ul class="bullet-list">
            ${currentCase.evidenceThreshold.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
      <div>
        <p class="eyebrow">Constraints</p>
        <ul class="bullet-list">
          ${currentCase.constraints.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="eyebrow">Extended review timeline</p>
        <div class="review-timeline">
          ${currentCase.reviewTimeline
            .map(
              (item) => `
                <article class="timeline-entry">
                  <span class="timeline-date">${item.date}</span>
                  <strong>${item.title}</strong>
                  <p>${item.detail}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="review-links-grid">
        <div>
          <p class="eyebrow">Reference trail</p>
          <div class="link-stack">
            ${currentCase.reviewLinks
              .map(
                (item) => `
                  <a class="resource-link" href="${item.url}" target="_blank" rel="noreferrer">
                    <span>${item.label}</span>
                    <span class="resource-kind">${formatLabel(item.kind)}</span>
                  </a>
                `
              )
              .join("")}
          </div>
          <p class="eyebrow">Citations and confidence</p>
          <div class="link-stack">
            ${currentCase.citations
              .map(
                (item) => `
                  <article class="citation-card">
                    <div class="citation-top">
                      <span class="resource-kind ${item.confidence}">${formatLabel(item.confidence)} confidence</span>
                      <span class="resource-kind">${formatLabel(item.status)}</span>
                    </div>
                    <a class="resource-link" href="${item.url}" target="_blank" rel="noreferrer">
                      <span>${item.title}</span>
                      <span class="resource-kind">${item.url.includes("imdb.com") ? "TV / Movie" : "Source"}</span>
                    </a>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
        <div>
          <p class="eyebrow">Podcast / YouTube / movie trail</p>
          <div class="link-stack">
            ${currentCase.mediaLinks
              .map(
                (item) => `
                  <a class="resource-link" href="${item.url}" target="_blank" rel="noreferrer">
                    <span>${item.label}</span>
                    <span class="resource-kind">${formatLabel(item.kind)}</span>
                  </a>
                `
              )
              .join("")}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderLaunchPlan() {
  const shortlistCases = editorialQueues.launchShortlistIds
    .map((caseId) => cases.find((item) => item.id === caseId))
    .filter(Boolean);
  const publishedShortlistCount = shortlistCases.filter((item) => item.editorialStatus === "published").length;
  const heldShortlistCount = shortlistCases.filter((item) => item.approvalRecommendation?.decision === "hold").length;

  launchBlueprint.innerHTML = `
    <div class="section-subhead">
      <p class="eyebrow">Where to get cases from first</p>
      <h4>Start where ordinary people can actually research</h4>
    </div>
    <div class="source-grid">
      ${sourceHubs
        .slice(0, 4)
        .map(
          (hub) => `
            <article class="source-card">
              <strong>${hub.name}</strong>
              <p>${hub.description}</p>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="approval-note">
      <strong>${publishedShortlistCount} launch cases are live now.</strong>
      ${heldShortlistCount} shortlist cases are still being held for a later wave.
    </div>
  `;

  missionRoadmap.innerHTML = `
    ${launchPlan.steps
      .map(
        (step, index) => `
          <article class="roadmap-item">
            <div class="roadmap-top">
              <span class="timeline-date">Phase ${index + 1}</span>
              <span class="bureau-chip">${step.focus}</span>
            </div>
            <h4>${step.title}</h4>
            <p>${step.detail}</p>
          </article>
        `
      )
      .join("")}
    <article class="roadmap-item">
      <div class="roadmap-top">
        <span class="timeline-date">Launch status</span>
        <span class="bureau-chip">Launch shortlist</span>
      </div>
      <h4>The first wave is live, and the reserve cases stay in holding</h4>
      <div class="score-breakdown">
        ${shortlistCases.map((item) => `<span class="score-pill">${item.shortTitle}</span>`).join("")}
      </div>
      <p>The shortlist now serves two roles: live public cases and reserve cases waiting for a second launch wave.</p>
    </article>
  `;
}

function renderApprovalPacket() {
  const shortlistCases = editorialQueues.launchShortlistIds
    .map((caseId) => cases.find((item) => item.id === caseId))
    .filter(Boolean)
    .sort((left, right) => {
      const leftPriority = left.approvalRecommendation?.priority ?? 99;
      const rightPriority = right.approvalRecommendation?.priority ?? 99;
      return leftPriority - rightPriority;
    });

  const approveCount = shortlistCases.filter((item) => item.approvalRecommendation?.decision === "approve-now").length;
  const holdCount = shortlistCases.filter((item) => item.approvalRecommendation?.decision === "hold").length;

  approvalPacket.innerHTML = `
    <article class="summary-card approval-summary">
      <p class="eyebrow">Recommendation snapshot</p>
      <div class="score-breakdown">
        <span class="score-pill">Approve now: ${approveCount}</span>
        <span class="score-pill">Hold for later: ${holdCount}</span>
        <span class="score-pill">Published now: 0</span>
      </div>
      <p class="summary-copy">The first 6 cases are now live. The remaining 2 stay in reserve until the site's moderation voice is even more established.</p>
    </article>
    ${shortlistCases
      .map((item) => {
        const recommendation = item.approvalRecommendation;
        const stateClass = item.editorialStatus === "published" ? "approve" : recommendation?.decision === "approve-now" ? "approve" : "hold";
        const stateLabel =
          item.editorialStatus === "published" ? "Live now" : recommendation?.decision === "approve-now" ? "Approve now" : "Hold for later";

        return `
          <article class="issuer-card approval-card">
            <div class="case-card-top">
              <p class="eyebrow">Priority ${recommendation?.priority ?? "TBD"}</p>
              <span class="decision-chip ${stateClass}">${stateLabel}</span>
            </div>
            <h4>${item.title}</h4>
            <p class="muted">${recommendation?.summary || item.launchAngle}</p>
            <div class="bureau-row">
              <span class="bureau-chip">${item.launchScore} launch score</span>
              <span class="bureau-chip">${item.rating} rating</span>
              <span class="bureau-chip">${formatLabel(item.category)}</span>
            </div>
            <p class="editorial-note">${recommendation?.rationale || item.editorialNote}</p>
            <button class="ghost-button card-button" type="button" data-case-id="${item.id}">${item.editorialStatus === "published" ? "Explore launch page" : "Open review"}</button>
          </article>
        `;
      })
      .join("")}
  `;
}

function renderLeadPreview(currentCase) {
  const formData = new FormData(leadForm);
  const alias = formData.get("alias") || "Anonymous";
  const evidence = formData.get("evidence") || "No evidence note yet.";
  const leadCase = cases.find((item) => item.id === formData.get("leadCaseId")) || currentCase;
  const selectedGap = formData.get("evidenceGap") || leadCase.missingPiece;

  leadPreview.innerHTML = `
    <article class="summary-card">
      <p class="eyebrow">Assigned case</p>
      <div class="score-value">${leadCase.shortTitle}</div>
      <p class="summary-copy">${leadCase.missingPiece}</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Investigator</p>
      <div class="score-value">${alias}</div>
      <p class="summary-copy">${formatLabel(formData.get("leadType"))} lead with ${formData.get("confidence")} confidence.</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Evidence gap</p>
      <div class="summary-copy">${selectedGap}</div>
      <p class="summary-copy">This lead is attached to a specific unresolved gap instead of the case in general.</p>
    </article>
    <article class="summary-card">
      <p class="eyebrow">Evidence summary</p>
      <div class="summary-copy">${evidence}</div>
    </article>
  `;
}

function renderApp() {
  const routeCaseId = getRouteCaseId();
  const filteredCases = getFilteredCases();
  const routeCase = routeCaseId ? cases.find((item) => item.id === routeCaseId) : null;
  if (routeCase) {
    selectedCaseId = routeCase.id;
  }

  const currentCase = routeCase || getSelectedCase(filteredCases);

  if (!currentCase) return;

  selectedCaseId = currentCase.id;

  populateLeadCaseOptions(currentCase);
  populateLeadGapOptions();
  renderStandaloneCasePage(currentCase, routeCaseId);
  renderMissionSummary(filteredCases);
  renderLaunchCases();
  renderCaseGrid(filteredCases);
  renderSpotlight(currentCase);
  renderLaunchPlan();
  renderApprovalPacket();
  renderLeadPreview(currentCase);
}

missionForm.addEventListener("input", renderApp);
leadForm.addEventListener("input", renderApp);

caseGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-case-id]");
  if (!button) return;
  selectedCaseId = button.dataset.caseId;
  renderApp();
  caseReview?.scrollIntoView({ behavior: "smooth", block: "start" });
});

approvalPacket?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-case-id]");
  if (!button) return;
  selectedCaseId = button.dataset.caseId;
  const item = cases.find((entry) => entry.id === selectedCaseId);
  if (isPublishedCase(item)) {
    setRouteForCase(selectedCaseId);
  } else {
    clearCaseRoute();
  }
  renderApp();
  if (isPublishedCase(item)) {
    standaloneCasePage?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    caseReview?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

launchCaseGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-case-id]");
  if (!button) return;
  selectedCaseId = button.dataset.caseId;
  if (button.dataset.routeCase === "true") {
    setRouteForCase(selectedCaseId);
  }
  renderApp();
  if (!getRouteCaseId()) {
    caseReview?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    standaloneCasePage?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

standaloneCaseShell?.addEventListener("click", (event) => {
  const link = event.target.closest("[data-home-link='true']");
  if (!link) return;
  event.preventDefault();
  clearCaseRoute();
  const defaultCase = cases.find((item) => item.id === editorialQueues.publishedIds[0]) || cases[0];
  selectedCaseId = defaultCase?.id || selectedCaseId;
  renderApp();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

leadCaseSelect?.addEventListener("change", () => {
  populateLeadGapOptions();
  renderApp();
});

window.addEventListener("popstate", renderApp);

renderApp();
