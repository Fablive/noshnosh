// noshnosh "stats" function: serves the daily usage COUNTS as CSV for the team's Google Sheet.
// Counts only: no phone IDs, no names. Needs ?t=<STATS_TOKEN> in the link.
// Starts on 29 Nov 2026: launch day (28 Nov) was only Fab testing, so it is left out.
const COLS = ["day","people","new_people","recipe_goes","recipes_made","savoury","sweet","christmas","changed_saved","failed","hit_phone_limit","hit_app_limit"];
const FIRST_DAY = "2026-11-29";

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  const token = Deno.env.get("STATS_TOKEN") ?? "";
  if (!token || url.searchParams.get("t") !== token) {
    return new Response("Not found", { status: 404 });
  }
  const base = Deno.env.get("SUPABASE_URL")!;
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const r = await fetch(`${base}/rest/v1/stats_summary?select=${COLS.join(",")}&day=gte.${FIRST_DAY}&order=day.asc`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!r.ok) return new Response("Stats unavailable", { status: 502 });
  const rows: Record<string, number | string>[] = await r.json();

  const out: string[] = [];
  out.push("Date,People that day,New people,Total people so far,Recipe goes,Recipes made,Total recipes so far,Savoury,Sweet,Christmas,Changed saved,Failed goes,Hit own limit,Hit app cap");
  let people = 0;
  let recipes = 0;
  for (const x of rows) {
    people += Number(x.new_people) || 0;
    recipes += Number(x.recipes_made) || 0;
    out.push([
      x.day, x.people, x.new_people, people, x.recipe_goes, x.recipes_made, recipes,
      x.savoury, x.sweet, x.christmas, x.changed_saved, x.failed, x.hit_phone_limit, x.hit_app_limit,
    ].join(","));
  }
  return new Response(out.join("\n") + "\n", {
    headers: { "content-type": "text/csv; charset=utf-8", "cache-control": "no-store" },
  });
});
