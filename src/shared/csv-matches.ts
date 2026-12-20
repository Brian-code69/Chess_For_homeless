export type CsvRowError = {
  line: number;
  reason: string;
};

export type ImportedMatchRow = {
  whitePlayer: string;
  blackPlayer: string;
  result?: string;
};

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return /[",\n\r]/.test(safe) ? `"${safe}"` : safe;
}

// Exporta partidas a formato CSV para reportes.
export function exportMatchesCsv(rows: ImportedMatchRow[]): string {
  const header = 'whitePlayer,blackPlayer,result';
  const lines = rows.map((r) =>
    [
      escapeCsvCell(r.whitePlayer),
      escapeCsvCell(r.blackPlayer),
      escapeCsvCell(r.result ?? '*'),
    ].join(','),
  );
  return [header, ...lines].join('\n');
}

// Importa CSV línea por línea y reporta errores con su número de línea (1-based).
export function importMatchesCsv(csvText: string): {
  rows: ImportedMatchRow[];
  errors: CsvRowError[];
} {
  const rawLines = csvText.replace(/\r\n/g, '\n').split('\n');
  const rows: ImportedMatchRow[] = [];
  const errors: CsvRowError[] = [];

  for (let i = 0; i < rawLines.length; i++) {
    const lineNumber = i + 1;
    const line = rawLines[i].trim();

    if (!line) continue;
    if (i === 0 && line.toLowerCase().startsWith('whiteplayer,')) continue;

    const parts = line.split(',').map((p) => p.trim());
    const [whitePlayer, blackPlayer, result] = parts;

    if (!whitePlayer || !blackPlayer) {
      errors.push({
        line: lineNumber,
        reason: 'Falta whitePlayer o blackPlayer',
      });
      continue;
    }

    rows.push({
      whitePlayer,
      blackPlayer,
      result: result || '*',
    });
  }

  return { rows, errors };
}