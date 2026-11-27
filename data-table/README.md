# Data Table

Sortable, searchable, selectable, and paginated data table built from a semantic `<table>` or JS data arrays.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/data-table/
```

## Use it

```html
<script src="data-table.js"></script>
<kinetix-data-table searchable selectable page-size="4" label="Cluster nodes">
  <table>
    <thead>
      <tr>
        <th data-key="node" data-sortable>Node</th>
        <th data-key="latency" data-sortable data-type="number" data-align="right">Latency</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>edge-01</td><td>11</td></tr>
    </tbody>
  </table>
</kinetix-data-table>
```

| attribute | what it sets | default |
|---|---|---|
| `searchable` | shows filter input | off |
| `selectable` | shows row selection checkboxes | off |
| `page-size` | rows per page (`0` disables pagination) | `0` |
| `placeholder` | filter input placeholder | `Filter rows…` |
| `empty` | empty state message | `No matching rows.` |
| `label` | accessible table label | `Data table` |

- **Properties:** `el.searchable`, `el.selectable`, `el.pageSize`, `el.page`, `el.columns`, `el.data`, `el.selectedRows`.
- **Events:** `kinetix:sort` (`detail: { key, direction }`), `kinetix:select` (`detail: { selected }`), `kinetix:page` (`detail: { page }`).
- **Styling:** `::part(shell)`, `::part(toolbar)`, `::part(search)`, `::part(count)`, `::part(wrapper)`, `::part(table)`, `::part(footer)`.
