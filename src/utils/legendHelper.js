export function getLegendForPosition(position, competitionPositions) {
  const rule = competitionPositions.find(
    (r) => position >= r.start_position && position <= r.end_position
  );
  if (!rule) return "";

  switch (rule.qualification_type) {
    case "Champions League":
      return "champions";
    case "Europa League":
      return "europa";
    case "Previa de Conference":
      return "conference";
    case "Descenso Directo":
      return "descenso";
    default:
      return "";
  }
}
