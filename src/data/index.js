// Points at the current week's data snapshot in /assets/data.
// Each Friday's scheduled update should drop a new dated JSON file into
// assets/data/ (e.g. 2026-07-13_to_2026-07-17.json) and repoint this import.
import weekly from "../../assets/data/2026-07-06_to_2026-07-09.json";

export const weeklyData = weekly;
