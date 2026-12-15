"use strict";
const $ = (id) => document.getElementById(id);
const video = $("film"),
  sound = $("listen"),
  experiment = $("explain");
let player = video,
  current = -1,
  shortcuts = true;
try {
  shortcuts = localStorage.getItem("thermoregulation_homeostasis-keys") !== "off";
} catch {}
// Browsers commonly block external caption requests under file://.
if (location.protocol === "file:" && typeof VTTCue === "function") {
  const track = video.querySelector("track");
  track.remove();
  const local = video.addTextTrack("captions", "English", "en");
  local.mode = "hidden";
  for (const [start,end,line] of [[1.0, 3.35, "Imagine running across campus. Working"], [3.35, 6.025, "muscles release heat as they use energy."], [6.265, 9.072, "Warm blood carries some of\nthat heat toward the skin."], [9.312, 12.235, "Temperature sensors in the\nskin and deeper tissues"], [12.235, 15.532, "provide information to the\nhypothalamus in the brain."], [15.772, 18.142, "The hypothalamus coordinates responses"], [18.142, 20.84, "that limit the rise in core temperature."], [22.25, 24.355, "Look at the small artery feeding the"], [24.355, 26.891, "skin. Smooth muscle in its wall relaxes."], [27.131, 31.026, "As the opening widens, more blood\ncan reach the superficial vessels."], [31.266, 33.598, "When the surroundings are\ncooler than the skin,"], [33.598, 35.971, "this helps transfer heat\nto the environment."], [36.211, 40.362, "A change in skin color may be subtle.\nThe key change is blood flow."], [41.772, 44.036, "Find the coil deep in the skin and trace"], [44.036, 46.157, "its narrow duct to a surface pore."], [46.397, 50.825, "Sympathetic nerve signals stimulate\nthe gland to release watery sweat."], [51.065, 55.024, "Follow a droplet as it travels up the\nduct and spreads over the surface."], [55.264, 58.796, "Getting wet is only the first\nstep in evaporative cooling."], [60.206, 63.802, "Watch a drop shrink as water\nmolecules escape into the air."], [64.042, 66.897, "Changing liquid water\ninto vapor takes energy."], [66.897, 69.643, "Some of that energy comes from warm skin."], [69.883, 72.564, "In humid air, sweat\nevaporates more slowly."], [72.564, 75.634, "More liquid may stay on\nthe skin or drip away."], [75.874, 78.617, "A person can sweat heavily\nand still gain heat."], [80.027, 83.047, "Skin also exchanges heat\nwithout losing water."], [83.287, 86.423, "Radiation transfers energy\nby infrared waves. You"], [86.423, 89.763, "can lose heat to a cool\nwall without touching it."], [90.003, 91.997, "Conduction moves heat through direct"], [91.997, 94.40899999999999, "contact, as when you hold a cold bottle."], [94.649, 97.86500000000001, "Convection carries heat away\nin moving air or water."], [97.86500000000001, 100.912, "Hotter surroundings can\nreverse heat transfer."], [102.322, 105.086, "Now imagine standing\noutside in a cold wind."], [105.326, 107.76599999999999, "Smooth muscle contracts around cutaneous"], [107.76599999999999, 110.223, "arterioles, narrowing their openings."], [110.463, 113.386, "Less warm blood reaches\nthe skin, reducing the"], [113.386, 116.321, "rate of heat loss.\nSweating also decreases."], [116.561, 118.738, "Your hands may feel cold while your core"], [118.738, 120.946, "stays close to its usual temperature."], [122.356, 124.866, "When conservation is not enough, skeletal"], [124.866, 127.211, "muscles can contract involuntarily."], [127.451, 130.027, "These small repeated\ncontractions use energy"], [130.027, 132.625, "and release heat. We call this shivering."], [132.865, 136.611, "As core temperature recovers,\nthe drive to shiver decreases."], [136.851, 141.257, "A response that reduces the original\ndisturbance is negative feedback."], [142.667, 145.7, "Suppose two people have the\nsame elevated temperature."], [145.7, 148.311, "One is shivering and\nthe other is sweating."], [148.551, 152.46, "During a rising fever, immune\nsignals raise the hypothalamic"], [152.46, 155.987, "set point. The body can\nrespond as if it were cold."], [156.227, 159.19, "In environmental hyperthermia,\nheat gain exceeds"], [159.19, 162.17000000000002, "heat loss without that\nrise in the set point."], [162.41, 165.154, "Aging can reduce sweating\nand skin blood flow"], [165.154, 168.161, "responses, leaving less\ncapacity to shed heat."]]) local.addCue(new VTTCue(start,end,line));
}
const slides = chapters.map((_, i) => "scene" + i);
const stamp = (t) =>
  String(Math.floor(t / 60)).padStart(2, "0") +
  ":" +
  String(Math.floor(t % 60)).padStart(2, "0");
const press = (el, b) => el.setAttribute("aria-pressed", String(b));
$("chapters").innerHTML = chapters
  .map(
    (ch, i) =>
      "<button><b>" +
      String(i + 1).padStart(2, "0") +
      "</b><span>" +
      ch.title +
      "</span><time>" +
      stamp(ch.start) +
      "</time></button>",
  )
  .join("");
const buttons = [...$("chapters").children];
buttons.forEach(
  (b, i) =>
    (b.onclick = () =>
      jump(
        chapters[i].start + 0.46,
        !player.paused,
        window.innerWidth <= 1040,
      )),
);
function update() {
  const t = player.currentTime;
  const n = Math.max(
    0,
    chapters.findLastIndex((ch) => ch.start <= t),
  );
  const ch = chapters[n];
  if (n !== current) {
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === n)));
    $("where").textContent = String(n + 1).padStart(2, "0") + "  /  " + ch.loc;
    const still = $("still").querySelector("img");
    still.src = "media/" + slides[n] + ".jpg";
    still.alt = descriptions[n];
    current = n;
  }
  const phrase = ch.lines.findLast((l) => l[0] <= t);
  $("words").textContent =
    t >= ch.end
      ? "Created by Dr. Victor Garcia Martinez, MSN-FNP, RN · Lone Star College-North Harris"
      : phrase?.[2] || (n === 0 ? ch.lines[0][2] : descriptions[n]);
  $("watch").textContent = player.ended
    ? "Replay journey"
    : player.paused
      ? "Play journey"
      : "Pause journey";
}
function toggle() {
  if (player.paused)
    player.play().catch(() => {
      $("words").textContent = "Use the media controls to start playback.";
    });
  else player.pause();
}
function jump(t, resume = false, focus = false) {
  experiment.pause();
  player.pause();
  player.currentTime = t;
  update();
  if (resume) toggle();
  if (focus) {
    $("journey").focus();
    $("journey").scrollIntoView({ block: "start" });
  }
}
function mode(reduce) {
  const next = reduce ? sound : video;
  if (next === player) return;
  player.pause();
  const t = player.currentTime;
  next.preload = "metadata";
  next.volume = player.volume;
  next.muted = player.muted;
  next.defaultPlaybackRate = next.playbackRate = player.playbackRate;
  next.currentTime = t;
  player = next;
  video.hidden = reduce;
  $("still").hidden = !reduce;
  press($("motion"), reduce);
  $("cc").hidden = reduce;
  update();
}
$("watch").onclick = toggle;
$("motion").onclick = () => mode(player === video);
document.addEventListener("lsc-accessibility-change", (e) =>
  mode(e.detail.reduceMotion),
);
mode(window.LSCAccessibility?.prefersReducedMotion() || false);
for (const el of [sound, video]) {
  for (const ev of ["play", "timeupdate", "pause", "ended", "seeked"])
    el.addEventListener(ev, () => {
      if (el === player) update();
    });
  el.onplay = () => experiment.pause();
  el.onratechange = () => {
    if (el === player) {
      $("rate").value = el.playbackRate + "×";
      experiment.playbackRate = el.playbackRate;
    }
  };
  el.onvolumechange = () => {
    experiment.volume = el.volume;
    experiment.muted = el.muted;
  };
}
experiment.onplay = () => player.pause();
$("rate").onchange = () =>
  (player.defaultPlaybackRate = player.playbackRate =
    parseFloat($("rate").value));
function captions() {
  const track = video.textTracks[0];
  track.mode = track.mode === "showing" ? "disabled" : "showing";
  press($("cc"), track.mode === "showing");
}
$("cc").onclick = captions;
video.textTracks.onchange = () =>
  press($("cc"), video.textTracks[0].mode === "showing");
update();
function showDialog(script) {
  player.pause();
  experiment.pause();
  $("dialogtitle").textContent = script ? "Transcript" : "Keyboard shortcuts";
  $("inside").innerHTML = script
    ? '<a href="transcript.txt">Descriptive transcript</a>' +
      chapters
        .map(
          (ch, i) =>
            "<h3>" +
            ch.title +
            '</h3><p class="muted">' +
            descriptions[i] +
            "</p>" +
            ch.lines
              .map(
                ([t, end, s]) =>
                  '<button data-sec="' +
                  t +
                  '"><time>' +
                  stamp(t) +
                  "</time>" +
                  s +
                  "</button>",
              )
              .join(""),
        )
        .join("")
    : "<p><b>K</b> plays or pauses the journey.</p><p><b>J</b> goes back 10 seconds. <b>L</b> skips ahead 10 seconds.</p><p><b>C</b> toggles video captions.</p><p><b>T</b> opens the transcript. Select a line to hear it.</p><p><b>Alt + A</b> opens accessibility preferences.</p><p><b>Escape</b> closes a dialog.</p><p>These shortcuts are active outside media controls, form fields and dialogs.</p>";
  if (!script) {
    const label = document.createElement("label"),
      checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = shortcuts;
    checkbox.onchange = () => {
      shortcuts = checkbox.checked;
      try {
        localStorage.setItem("thermoregulation_homeostasis-keys", shortcuts ? "on" : "off");
      } catch {}
    };
    label.append(checkbox, "Enable single-letter shortcuts");
    $("inside").prepend(label);
  }
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
$("inside").onclick = (e) => {
  const b = e.target.closest("[data-sec]");
  if (b) {
    $("modal").close();
    jump(+b.dataset.sec, true, true);
  }
};
$("script").onclick = () => showDialog(true);
$("keys").onclick = () => showDialog(false);
$("close").onclick = () => $("modal").close();
document.addEventListener("keydown", (e) => {
  if (
    !shortcuts ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.closest("input,select,audio,video,textarea")
  )
    return;
  const key = e.key.toLowerCase();
  if (key === "k") toggle();
  if (key === "j" || key === "l")
    jump(
      Math.max(
        0,
        Math.min(
          player.duration || chapters.at(-1).end + 4,
          player.currentTime + (key === "j" ? -10 : 10),
        ),
      ),
      !player.paused,
    );
  if (key === "c" && player === video) captions();
  if (key === "t") showDialog(true);
});

// Keep each exercise in progress when learners switch to the atlas or another activity.
document.querySelector(".studyLink").onclick = () => {
  player.pause();
  experiment.pause();
};
document.querySelectorAll("[data-view]").forEach((button) => {
  button.onclick = () => {
    player.pause();
    experiment.pause();
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => press(b, b === button));
    document
      .querySelectorAll(".activity")
      .forEach((panel) => (panel.hidden = panel.id !== button.dataset.view));
  };
});
function shuffle(items) {
  const pool = [...items];
  for (let j = pool.length - 1; j > 0; j--) {
    const i = Math.floor(Math.random() * (j + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}
function photo(pic, tissue) {
  pic.src = "slides/" + tissue.id + ".jpg";
  pic.alt = tissue.shape;
}
function deck(root, title, build) {
  let cards, n, points;
  function restart(focus = true) {
    cards = build();
    n = points = 0;
    render(focus);
  }
  function render(focus) {
    const { item, prompt, choices, why, correct } = cards[n];
    if (item) photo($("specimen"), item);
    root.innerHTML =
      '<div class="row"><h2 class="grow">' +
      title +
      '</h2><button class="reset">Restart</button></div>' +
      '<p class="muted">' +
      (n + 1) +
      " of " +
      cards.length +
      ' · <span class="points">' +
      points +
      "</span> correct on the first try</p>" +
      '<h3 tabindex="-1">' +
      prompt +
      '</h3><div class="answers"></div>' +
      '<p class="feedback" role="status"></p><button class="primary advance" hidden>Next</button>';
    const next = root.querySelector(".advance");
    const status = root.querySelector(".feedback");
    const answers = root.querySelector(".answers");
    root.querySelector(".reset").onclick = () => restart();
    if (focus) {
      root.querySelector("h3").focus({ preventScroll: true });
      (item ? $("identify") : root).scrollIntoView({ block: "start" });
    }
    let first = true,
      solved = false;
    choices.forEach((choice, i) => {
      const b = document.createElement("button");
      b.textContent = choice;
      b.onclick = () => {
        if (solved || b.getAttribute("aria-disabled") === "true") return;
        b.setAttribute("aria-disabled", "true");
        if (i !== correct) {
          first = false;
          b.textContent = choice + " · Try again";
          b.className = "miss";
          status.textContent =
            "Try another answer. " +
            (item
              ? item.shape
              : "Use the atlas to compare the choices, then try again.");
          return;
        }
        solved = true;
        if (first) points++;
        root.querySelector(".points").textContent = points;
        b.textContent = choice + " · Correct";
        b.className = "success";
        for (const other of answers.children)
          other.setAttribute("aria-disabled", "true");
        status.textContent = "Correct. " + why;
        if (n === cards.length - 1) {
          status.textContent +=
            " You finished with " +
            points +
            " of " +
            cards.length +
            " correct on the first try.";
          next.textContent = "Try a new round";
        }
        next.hidden = false;
      };
      answers.append(b);
    });
    next.onclick = () => {
      n++;
      if (n === cards.length) restart();
      else render(true);
    };
  }
  restart(false);
}
function specimenCard(t, show) {
  const similar = shuffle(atlas.filter((a) => a !== t && a.group === t.group));
  const rest = shuffle([]);
  const options = shuffle([t, ...similar.concat(rest).slice(0, 3)]);
  return {
    item: show ? t : null,
    prompt: show ? t.prompt : t.job,
    choices: options.map((x) => x.name),
    correct: options.indexOf(t),
    why: t.name + ". " + (show ? t.job : t.shape),
  };
}
deck($("idRound"), "Identify a model", () => {
  return shuffle(atlas.filter(t=>t.prompt)).slice(0,8).map(t=>specimenCard(t,true));
});
deck($("jobRound"), "Match the function or process", () =>
  shuffle(atlas.filter(t=>t.prompt)).map(t=>specimenCard(t,false)),
);
deck($("testRound"), "Check your understanding", () =>
  shuffle(questions).map(([prompt, choices, correct, why]) => ({
    prompt,
    choices,
    correct,
    why,
  })),
);

atlas.forEach((t, i) => $("slide").add(new Option(t.id + " · " + t.name, i)));
function selectSlide(i) {
  i = (i + atlas.length) % atlas.length;
  $("slide").selectedIndex = i;
  const t = atlas[i];
  photo($("atlasPic"), t);
  $("full").href = $("atlasPic").src;
  $("facts").innerHTML =
    '<p class="muted">' +
    t.group +
    " · View " +
    t.id +
    "</p><h3>" +
    t.name +
    "</h3><p><b>Look for</b> " +
    t.shape +
    "</p><p><b>Video chapter</b> " +
    t.site +
    ".</p><p><b>Connection</b> " +
    t.job +
    "</p>";
  $("revisit").hidden = t.chapter === undefined;
  $("revisit").onclick = () =>
    jump(chapters[t.chapter].start + 0.38, true, true);
}
$("slide").onchange = () => selectSlide($("slide").selectedIndex);
$("nextSlide").onclick = () => selectSlide($("slide").selectedIndex + 1);
$("prevSlide").onclick = () => selectSlide($("slide").selectedIndex - 1);
selectSlide(0);
problems.forEach(([s], i) => $("condition").add(new Option(s, i)));
function reveal(visible) {
  $("effect").hidden = !visible;
  $("reveal").textContent = visible ? "Hide explanation" : "Reveal explanation";
  $("reveal").setAttribute("aria-expanded", String(visible));
  if (!visible) experiment.pause();
}
function setCase() {
  const i = $("condition").selectedIndex;
  reveal(false);
  const [, question, scene] = problems[i];
  $("predict").textContent = question;
  $("result").textContent = cases[i];
  experiment.src = "media/case" + i + ".mp3";
  experiment.playbackRate=player.playbackRate;
  $("casepic").src = "media/scene" + scene + ".jpg";
  $("casepic").alt = descriptions[scene];
}
$("condition").onchange = setCase;
$("caseReset").onclick=()=>{$("condition").selectedIndex=0; setCase(); $("condition").focus();};
$("reveal").onclick = () => reveal($("effect").hidden);
setCase();
