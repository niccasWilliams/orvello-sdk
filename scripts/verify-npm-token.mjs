/**
 * Release-Vorpruefung: steht ein npm-Token im Lauf?
 *
 * Ohne Token waere der Fehler sonst ein kryptisches 401 mitten im publish. Dieser Schritt
 * beweist nur, dass ein Wert da ist, nicht, dass er darf. Der Wert wird nie ausgegeben.
 * Ausgefuehrt in .github/workflows/publish.yml und in test/ci-gate.test.ts.
 */
if (!process.env.NODE_AUTH_TOKEN) {
  console.error("::error::Secret NPM_TOKEN fehlt in diesem Repo (NODE_AUTH_TOKEN ist leer oder nicht gesetzt).");
  console.error("::error::Es kommt aus node-amp (Secret NPM_TOKEN, github-Provider).");
  process.exitCode = 1;
} else {
  console.log("NODE_AUTH_TOKEN is set (presence only; registry permission is not checked here).");
}
