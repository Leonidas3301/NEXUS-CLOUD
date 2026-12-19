const parts = ["app-part-1.json", "app-part-2.json", "app-part-3.json", "app-part-4.json", "app-part-5.json", "app-part-6.json"];

(async () => {
  const chunks = await Promise.all(parts.map(async (name) => {
    const response = await fetch(`./assets/${name}`);
    if (!response.ok) throw new Error(`Failed to load ${name}: ${response.status}`);
    return JSON.parse(await response.text());
  }));
  const blob = new Blob([chunks.join('')], { type: 'text/javascript' });
  const moduleUrl = URL.createObjectURL(blob);
  try {
    await import(moduleUrl);
  } finally {
    URL.revokeObjectURL(moduleUrl);
  }
})();
