---
title: All Notes
description: Every published note in The Commonplace Book, one row per piece, filterable by topic or stage.
publish: true
---

Every published essay, working note and playbook in this garden, listed once. Filter by topic or growth stage below.

<div class="garden-stage-legend" aria-label="Growth stage key">
  <span><strong>Seedling:</strong> an early idea or essay still taking shape.</span>
  <span><strong>Working note:</strong> actively researched and revised in public.</span>
  <span><strong>Playbook / Evergreen:</strong> a settled guide or reference.</span>
</div>

<div class="garden-index" id="garden-index">
  <div class="garden-filters" role="group" aria-label="Filter by topic">
    <button type="button" class="garden-chip is-active" data-filter-topic="all">All topics</button>
    <button type="button" class="garden-chip" data-filter-topic="career-growth">Career &amp; Growth</button>
    <button type="button" class="garden-chip" data-filter-topic="data-ops">Data &amp; Operations</button>
    <button type="button" class="garden-chip" data-filter-topic="hr-people-ops">HR &amp; People Ops</button>
    <button type="button" class="garden-chip" data-filter-topic="personal-essays">Personal Essays</button>
  </div>

  <div class="garden-filters garden-filters-stage" role="group" aria-label="Filter by stage">
    <button type="button" class="garden-chip is-active" data-filter-stage="all">All stages</button>
    <button type="button" class="garden-chip" data-filter-stage="working-note">Working note</button>
    <button type="button" class="garden-chip" data-filter-stage="seedling">Seedling</button>
    <button type="button" class="garden-chip" data-filter-stage="playbook">Playbook</button>
  </div>

  <div class="garden-notes garden-index-list">
    <a href="./Career--and--Growth/Do-You-Actually-Need-to-Be-Obsessed" data-topic="career-growth" data-stage="working-note">
      <time>Updated Dec 06</time>
      <strong>Do You Actually Need to Be Obsessed?</strong>
      <em>Career &amp; Growth · Working note</em>
    </a>
    <a href="./Personal-Essays/Two-subscriptions-and-a-watcher-script" data-topic="personal-essays" data-stage="working-note">
      <time>Updated Nov 05</time>
      <strong>Two subscriptions and a watcher script: notes from a month of running an AI team</strong>
      <em>Personal Essays · Working note</em>
    </a>
    <a href="./Data--and--Operations/The-Architecture-of-Collaboration---What-Systems-Thinking-Is-Teaching-Me-About-People-Operations" data-topic="data-ops" data-stage="seedling">
      <time>Updated Sep 09</time>
      <strong>The Architecture of Collaboration: What Systems Thinking Is Teaching Me About People Operations</strong>
      <em>Data &amp; Operations · Seedling</em>
    </a>
    <a href="./Data-Migration--and--CRM-Systems/Data-Migration-and-CRM-Systems" data-topic="data-ops" data-stage="playbook">
      <time>Updated Sep 06</time>
      <strong>Data Migration and CRM Systems</strong>
      <em>Data &amp; Operations · Playbook</em>
    </a>
    <a href="./Data--and--Operations/Just-Enough-Structure" data-topic="data-ops" data-stage="working-note">
      <time>Updated Sep 02</time>
      <strong>Just Enough Structure</strong>
      <em>Data &amp; Operations · Working note</em>
    </a>
    <a href="./Data--and--Operations/How-I-built-four-scoped-AI-workflows-as-Cursor-skills-for-Startup-Operations" data-topic="data-ops" data-stage="working-note">
      <time>Updated Sep 02</time>
      <strong>How I built four scoped AI workflows as Cursor skills for Startup Operations</strong>
      <em>Data &amp; Operations · Working note</em>
    </a>
    <a href="./Personal-Essays/Project-Glasswing-and-the-AI-you-are-not-allowed-to-touch" data-topic="personal-essays" data-stage="working-note">
      <time>Updated Aug 28</time>
      <strong>Project Glasswing and the AI you are not allowed to touch</strong>
      <em>Personal Essays · Working note</em>
    </a>
    <a href="./HR--and--People-Ops/From-Workflow-Automation-to-Agentic-AI-in-HR" data-topic="hr-people-ops" data-stage="working-note">
      <time>Updated Apr 12</time>
      <strong>From Workflow Automation to Agentic AI in HR</strong>
      <em>HR &amp; People Ops · Working note</em>
    </a>
    <a href="./HR--and--People-Ops/HR-Has-to-Co-Lead-AI-Governance-Before-Someone-Else-Sets-the-Rules-of-Work" data-topic="hr-people-ops" data-stage="working-note">
      <time>Updated Apr 12</time>
      <strong>HR Has to Co-Lead AI Governance Before Someone Else Sets the Rules of Work</strong>
      <em>HR &amp; People Ops · Working note</em>
    </a>
  </div>
  <p class="garden-quiet" id="garden-index-empty" hidden>No notes match that combination yet.</p>
</div>

<script>
(function () {
  function initGardenIndex() {
    var root = document.getElementById("garden-index");
    if (!root || root.dataset.bound === "true") return;
    root.dataset.bound = "true";

    var activeTopic = "all";
    var activeStage = "all";
    var rows = Array.prototype.slice.call(root.querySelectorAll(".garden-index-list a"));
    var empty = document.getElementById("garden-index-empty");

    function applyFilters() {
      var visible = 0;
      rows.forEach(function (row) {
        var matchTopic = activeTopic === "all" || row.dataset.topic === activeTopic;
        var matchStage = activeStage === "all" || row.dataset.stage === activeStage;
        var show = matchTopic && matchStage;
        row.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (empty) empty.hidden = visible > 0;
    }

    root.querySelectorAll("[data-filter-topic]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTopic = btn.dataset.filterTopic;
        root.querySelectorAll("[data-filter-topic]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        applyFilters();
      });
    });

    root.querySelectorAll("[data-filter-stage]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStage = btn.dataset.filterStage;
        root.querySelectorAll("[data-filter-stage]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        applyFilters();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", initGardenIndex);
  document.addEventListener("nav", initGardenIndex);
  initGardenIndex();
})();
</script>
