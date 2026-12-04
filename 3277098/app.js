(() => {
  const stageName = document.getElementById("widget-stage-name");
  const stageNote = document.getElementById("widget-stage-note");
  const panelUnload = document.getElementById("panel-unload");
  const panelTimer = document.getElementById("panel-timer");
  const panelGrowth = document.getElementById("panel-growth");
  const taskInput = document.getElementById("custom-task-input");
  const timerDisplay = document.getElementById("timer-display");
  const timerTaskLabel = document.getElementById("timer-task-label");
  const togglePauseBtn = document.getElementById("toggle-pause-btn");
  const growthFill = document.getElementById("growth-fill");
  const growthResult = document.getElementById("growth-result");

  let secondsLeft = 25 * 60;
  let timerId = null;
  let paused = false;
  let sessionsDone = 0;

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function showStep(step) {
    panelUnload.hidden = step !== "unload";
    panelTimer.hidden = step !== "timer";
    panelGrowth.hidden = step !== "growth";
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function completeSession() {
    stopTimer();
    sessionsDone += 1;
    const scale = Math.min(1, 0.34 + sessionsDone * 0.22);
    growthFill.style.transform = `scaleX(${scale})`;
    stageName.textContent = "Этап 3: Рост компаньона";
    stageNote.textContent = "Сова отмечает завершённый фокус и добавляет лист.";
    growthResult.textContent = `Сессия ${sessionsDone} засчитана: росток окреп и открыл заметку дня.`;
    showStep("growth");
  }

  function startTimer() {
    const task = taskInput.value.trim() || "Фокус-сессия";
    secondsLeft = 25 * 60;
    paused = false;
    togglePauseBtn.textContent = "Пауза";
    timerTaskLabel.textContent = task;
    timerDisplay.textContent = formatTime(secondsLeft);
    stageName.textContent = "Этап 2: Фокус 25:00";
    stageNote.textContent = "Песочные часы перевёрнуты, лишние уведомления молчат.";
    showStep("timer");

    stopTimer();
    timerId = setInterval(() => {
      if (paused) return;
      secondsLeft -= 1;
      timerDisplay.textContent = formatTime(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) {
        completeSession();
      }
    }, 1000);
  }

  document.querySelectorAll("#panel-unload .pill-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#panel-unload .pill-choice").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      taskInput.value = btn.dataset.task || "";
    });
  });

  document.getElementById("hero-start-btn")?.addEventListener("click", () => {
    document.getElementById("core-loop-widget")?.scrollIntoView({ behavior: "smooth", block: "center" });
    startTimer();
  });

  document.getElementById("start-timer-btn")?.addEventListener("click", startTimer);
  document.getElementById("complete-session-btn")?.addEventListener("click", completeSession);

  togglePauseBtn?.addEventListener("click", () => {
    paused = !paused;
    togglePauseBtn.textContent = paused ? "Продолжить" : "Пауза";
  });

  document.getElementById("next-loop-btn")?.addEventListener("click", () => {
    stageName.textContent = "Этап 1: Выгрузка задачи";
    stageNote.textContent = "Сбросьте одну мысль из головы, чтобы начать фокус.";
    showStep("unload");
  });

  // Core Loop rows
  document.querySelectorAll("#loop-rows .loop-row").forEach((row) => {
    const btn = row.querySelector(".loop-row__btn");
    btn?.addEventListener("click", () => {
      document.querySelectorAll("#loop-rows .loop-row").forEach((r) => {
        r.classList.remove("is-active");
        r.querySelector(".loop-row__btn")?.setAttribute("aria-pressed", "false");
      });
      row.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
    });
  });

  // Progression tabs
  const stages = [
    {
      title: "Первые два листа",
      text: "Сова знакомится с ритмом пользователя и сохраняет первую вечернюю мысль без оценок."
    },
    {
      title: "Живой побег",
      text: "После нескольких спокойных сессий открываются карточки вопросов для вечернего разбора."
    },
    {
      title: "Устойчивая крона",
      text: "Персонаж отражает накопленные привычки и предлагает мягкие ритуалы возвращения."
    }
  ];

  const stageTitleEl = document.getElementById("stage-detail-title");
  const stageTextEl = document.getElementById("stage-detail-text");

  document.querySelectorAll("[data-stage]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-stage]").forEach((t) => {
        t.classList.remove("is-selected");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-selected");
      tab.setAttribute("aria-selected", "true");
      const info = stages[Number(tab.dataset.stage)] || stages[0];
      stageTitleEl.textContent = info.title;
      stageTextEl.textContent = info.text;
    });
  });

  // 7-day soft rhythm
  const rhythmSummary = document.getElementById("rhythm-summary");
  function updateRhythmSummary() {
    const focusCount = document.querySelectorAll("#rhythm-week .day-pill.is-focus").length;
    const restCount = 7 - focusCount;
    rhythmSummary.innerHTML = `Фокусных дней: ${focusCount}, дней отдыха: ${restCount}. <mark>Пауза сохраняет серию</mark> и бережёт возвращение.`;
  }

  document.querySelectorAll("#rhythm-week .day-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      pill.classList.toggle("is-focus");
      pill.classList.toggle("is-rest");
      updateRhythmSummary();
    });
  });
})();
