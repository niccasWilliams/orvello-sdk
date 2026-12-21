/**
 * Release-Vorpruefung: steht ein npm-Token in NODE_AUTH_TOKEN?
 *
 * Ohne Token waere der Fehler sonst ein kryptisches 401 mitten im publish. Diese
 * Pruefung beweist nur, dass ein Wert da ist, nicht, dass er veroeffentlichen darf.
 * Aufgerufen von .github/workflows/publish.yml, ausgefuehrt im Tor von
 * test/ci-gate.test.ts.
 */
if (!process.env.NODE_AUTH_TOKEN?.trim()) {
  console.error("::error::Secret NPM_TOKEN fehlt in diesem Repo.");
  console.error("::error::Es kommt aus node-amp (Secret NPM_TOKEN, github-Provider).");
  process.exitCode = 1;
} else {
  console.log("NODE_AUTH_TOKEN is present (permission is not verified here).");
}
