const BASE_URL = process.env.AIDEO_BASE_URL || "http://localhost:3000";

const routes = ["/", "/faire-le-point", "/tarifs", "/mentions-legales"];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function checkRoute(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  assert(res.ok, `Route ${path} KO (status ${res.status})`);
  console.log(`OK ${path} -> ${res.status}`);
}

async function checkAssessApi() {
  const payload = {
    persist: false,
    situation: {
      age: 72,
      situationFamiliale: "seul",
      vitSeul: true,
      departement: "75 - Paris",
      statutLogement: "locataire",
      revenusMensuels: "1000_1500",
      aidesDejaPerques: false,
      difficultesQuotidien: true,
      aideDomicileExistante: false,
    },
  };

  const res = await fetch(`${BASE_URL}/api/assess`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  assert(res.ok, `/api/assess KO (status ${res.status})`);
  const json = await res.json();
  assert(Array.isArray(json.aides), "Réponse /api/assess invalide: aides absentes");
  assert(
    json.estimation && typeof json.estimation.min === "number" && typeof json.estimation.max === "number",
    "Réponse /api/assess invalide: estimation absente"
  );
  console.log(`OK /api/assess -> ${res.status}, aides=${json.aides.length}`);
}

async function run() {
  console.log(`Smoke check on ${BASE_URL}`);
  for (const route of routes) {
    await checkRoute(route);
  }
  await checkAssessApi();
  console.log("Smoke check passed.");
}

run().catch((error) => {
  console.error("Smoke check failed:", error.message);
  process.exit(1);
});
