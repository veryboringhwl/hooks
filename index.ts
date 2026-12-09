try {
  const { boot } = await import("./boot.js");
  await boot();
} catch (error) {
  try {
    const { showDiagnostic } = await import("./runtime/overlay.js");
    showDiagnostic("boot", error, { fatal: true });
  } catch (reportingError) {
    console.error("[spicetify] boot failed and the reporter failed", error, reportingError);
  }
}
