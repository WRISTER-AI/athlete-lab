import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

function loadModule(path) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;

  const cjsModule = { exports: {} };
  const run = new Function("exports", "module", compiled);
  run(cjsModule.exports, cjsModule);
  return cjsModule.exports;
}

const { coaches, programs } = loadModule("../app/lib/data.ts");

function programById(id) {
  const program = programs.find((item) => item.id === id);
  assert.ok(program, `Expected program ${id} to exist`);
  return program;
}

test("training schedule includes the next Mini Soccer courses and current City Arena offer", () => {
  const miniSoccer = programById("mini-soccer");
  assert.deepEqual(miniSoccer.schedule, [
    {
      day: "Monday",
      time: "10:30-11:15 AM",
      location: "City Arena, Pembroke",
      dateRange: "November 23, 2026–January 11, 2027",
      bookingUrl: "https://bookings.theathletelab.net/service-page/mini-soccer-monday-ages-3-5-session-2",
    },
    {
      day: "Wednesday",
      time: "10:30-11:15 AM",
      location: "City Arena, Pembroke",
      dateRange: "November 25, 2026–January 13, 2027",
      bookingUrl: "https://bookings.theathletelab.net/service-page/mini-soccer-wednesday-ages-3-5-session-2",
    },
  ]);
  assert.equal(miniSoccer.primaryCtaUrl, miniSoccer.schedule[0].bookingUrl);
  assert.equal(miniSoccer.secondaryLinks[0].href, miniSoccer.schedule[1].bookingUrl);
  assert.equal(miniSoccer.secondaryLinks[1].href, miniSoccer.bookingUrl);

  const speedAgility = programById("speed-agility");
  assert.deepEqual(speedAgility.schedule, [
    {
      day: "Monday-Thursday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      time: "4:00-5:00 PM",
      location: "City Arena Field 4, Pembroke",
    },
  ]);

  const performance = programById("performance");
  assert.equal(performance.name, "Youth Sports Performance");
  assert.equal(performance.color, "#f97316");
  assert.deepEqual(performance.schedule, [
    {
      day: "Monday-Thursday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      time: "5:00-6:00 PM",
      location: "City Arena Field 4, Pembroke",
    },
    {
      day: "Monday-Thursday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      time: "6:00-7:00 PM",
      location: "City Arena Field 4, Pembroke",
    },
  ]);
});

test("removed public schedule slots and programs are not exposed", () => {
  const allScheduleText = programs
    .flatMap((program) => program.schedule)
    .map((entry) => `${entry.day} ${entry.time} ${entry.location}`)
    .join("\n");
  const allProgramText = programs.map((program) => `${program.id} ${program.name}`).join("\n");

  assert.doesNotMatch(allScheduleText, /Friday|Saturday|Sunday|Starland|7:00-9:00|5:00-8:00|5:00-7:00 PM|7:00-8:00 PM/);
  assert.doesNotMatch(allProgramText, /High School|College/i);
});

test("regular booking pages no longer advertise the December 2026 sale, clinic or trial", () => {
  const pages = ["../app/components/AthleteLab.tsx", "../app/programs/[slug]/page.tsx"];
  for (const path of pages) {
    const source = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.doesNotMatch(source, /HolidayPromotions|MiniSoccerTrial|holiday-training|free-mini-soccer|free-winter-break-clinic|christmas-/i);
  }
  assert.doesNotMatch(JSON.stringify(programs), /free-mini-soccer|free-winter-break-clinic|christmas-/i);
  assert.match(JSON.stringify(programs), /shared-5-pack/);
});

test("only the two training programs share direct five- and ten-pack checkouts", async () => {
  const packs = [
    { label: "Buy 5 Sessions ($100)", href: "/buy/shared-5-pack" },
    { label: "Buy 10 Sessions ($200)", href: "/buy/shared-10-pack" },
  ];
  for (const id of ["speed-agility", "performance"]) {
    const program = programById(id);
    assert.equal(program.priceAlt, "$25 drop-in");
    assert.deepEqual(program.secondaryLinks, [
      ...packs,
      { label: "Book with Your Pack", href: program.bookingUrl },
    ]);
  }
  assert.doesNotMatch(JSON.stringify(programById("mini-soccer")), /shared-\d+-pack/);

  const redirects = await loadModule("../next.config.ts").default.redirects();
  const templates = ["88b024b4-6d68-4c25-8f65-df47d45a5c72", "7030a8bd-7ff9-499e-a1e0-6c59265ed1f7"];
  for (const [index, pack] of packs.entries()) {
    const route = redirects.find(({ source }) => source === pack.href);
    assert.equal(route.permanent, false);
    assert.equal(route.destination,
      `https://www.wixapis.com/ecom/v1/checkout-templates/${templates[index]}/create-and-redirect-to-checkout?siteId=9cc93184-95fb-492d-9187-1d4ce30db037`);
  }
});

test("public coach data only exposes Francis as the current coach contact", () => {
  assert.deepEqual(
    coaches.map((coach) => coach.name),
    ["Francis Mulkern"],
  );
  assert.equal(coaches[0].photo, "/coach/francis-class-instruction.png");
  assert.deepEqual(
    coaches[0].photos.map((photo) => photo.src),
    [
      "/coach/francis-class-instruction.png",
      "/coach/francis-class-speed-drills.jpg",
      "/coach/francis-class-strength.png",
    ],
  );
});

test("coach section copy is singular and current", () => {
  const componentSource = readFileSync(new URL("../app/components/AthleteLab.tsx", import.meta.url), "utf8");

  assert.match(componentSource, /<SectionLabel>The Coach<\/SectionLabel>/);
  assert.match(componentSource, /Led by Francis Mulkern/);
  assert.match(componentSource, /Learn from a former college athlete who brings firsthand experience of competing at the next level to young athletes in every sport/);
  assert.doesNotMatch(componentSource, /Coached by someone who knows the game/);
  assert.doesNotMatch(componentSource, /<SectionLabel>Our Coaches<\/SectionLabel>/);
});
