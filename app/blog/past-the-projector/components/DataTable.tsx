import tables from "../tables.json";

type Column = string | { group: string; columns: string[] };
type TableData = { caption: string; rowHeaders: number; columns: Column[]; rows: string[][] };

const TABLES: Record<keyof typeof tables, TableData> = tables;

export default function DataTable({ id }: { id: keyof typeof tables }) {
  const { caption, rowHeaders, columns, rows } = TABLES[id];
  const groups = columns.filter((c) => typeof c !== "string");
  const grouped = groups.length > 0;

  return (
    <div className="tw">
      <div className="tcap" aria-hidden="true">
        {caption}
      </div>
      <div className="tb" role="region" tabIndex={0} aria-label={caption}>
        <table>
          <caption className="sr">{caption}</caption>
          <thead className={grouped ? "g" : undefined}>
            <tr>
              {columns.map((c, i) =>
                typeof c === "string" ? (
                  <th key={c} scope="col" rowSpan={grouped ? 2 : undefined} className={i < rowHeaders ? "l" : undefined}>
                    {c}
                  </th>
                ) : (
                  <th key={c.group} scope="colgroup" colSpan={c.columns.length}>
                    {c.group}
                  </th>
                ),
              )}
            </tr>
            {grouped && (
              <tr>
                {groups.flatMap((g) =>
                  g.columns.map((c) => (
                    <th key={`${g.group}-${c}`} scope="col">
                      {c}
                    </th>
                  )),
                )}
              </tr>
            )}
          </thead>
          <tbody>
            {rows.map((cells) => (
              <tr key={cells.slice(0, rowHeaders).join()}>
                {cells.map((cell, i) =>
                  i < rowHeaders ? (
                    <th key={i} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={i}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
