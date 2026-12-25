import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { apiRequest, formatPrice } from "../api.js";
import { addCartItem } from "../state/cartSlice.js";
import { decrementQuantity, incrementQuantity } from "../state/counterSlice.js";
import { setCategories, fetchProducts } from "../state/productsSlice.js";

export default function Products() {
  const dispatch = useDispatch();
  const { rows, total, categories, status, error } = useSelector((state) => state.products);
  const quantity = useSelector((state) => state.counter.quantity);
  const isLoggedIn = useSelector((state) => Boolean(state.auth.token));
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 8 });

  const loadProducts = useCallback(() => {
    dispatch(fetchProducts({
      page: pagination.pageIndex + 1,
      pageSize: pagination.pageSize,
      search,
      category,
      sortBy: sorting[0]?.id || "name",
      sortOrder: sorting[0]?.desc ? "desc" : "asc",
    }));
  }, [category, dispatch, pagination.pageIndex, pagination.pageSize, search, sorting]);

  useEffect(() => {
    let active = true;
    apiRequest("/categories").then((data) => {
      if (active) dispatch(setCategories(data.categories));
    }).catch(() => {
      if (active) dispatch(setCategories([]));
    });
    return () => { active = false; };
  }, [dispatch]);

  useEffect(() => {
    const timeout = setTimeout(loadProducts, 180);
    return () => clearTimeout(timeout);
  }, [loadProducts]);

  const columns = useMemo(() => [
    { accessorKey: "name", header: "Object" },
    { accessorKey: "category_name", header: "Collection" },
    { accessorKey: "price", header: "Price", cell: ({ getValue }) => formatPrice(getValue()) },
    {
      id: "stock",
      header: "Availability",
      accessorFn: (row) => row.stock > 0 ? "In stock" : "Sold out",
    },
    {
      id: "add",
      header: "",
      enableSorting: false,
      cell: ({ row }) => (
        <button className="table-add" disabled={!row.original.stock} onClick={() => isLoggedIn ? dispatch(addCartItem({ productId: row.original.id, quantity })) : (window.location.href = "/login")}>
          Add to bag <span>+</span>
        </button>
      ),
    },
  ], [dispatch, isLoggedIn, quantity]);

  const table = useReactTable({
    data: rows,
    columns,
    pageCount: Math.ceil(total / pagination.pageSize),
    state: { sorting, pagination },
    onSortingChange: (updater) => {
      setSorting(updater);
      setPagination((current) => ({ ...current, pageIndex: 0 }));
    },
    onPaginationChange: setPagination,
    manualPagination: true,
    manualSorting: true,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <section className="content-page catalog-page">
      <div className="catalog-heading">
        <div><p className="eyebrow">THOUGHTFULLY CHOSEN</p><h1>The collection<span>.</span></h1></div>
        <p>Everyday essentials, made with intention.<br />Keep what you love. Let the rest go.</p>
      </div>
      <div className="catalog-tools">
        <label className="search-field"><Search size={16} /><input value={search} onChange={(event) => { setSearch(event.target.value); setPagination((old) => ({ ...old, pageIndex: 0 })); }} placeholder="Find something…" aria-label="Search products" /></label>
        <label className="category-select"><span>SHOWING</span><select value={category} onChange={(event) => { setCategory(event.target.value); setPagination((old) => ({ ...old, pageIndex: 0 })); }}><option value="">All objects</option>{categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <div className="catalog-quantity" aria-label="Quantity to add">
          <span>ADD QTY</span>
          <button onClick={() => dispatch(decrementQuantity())} aria-label="Decrease add quantity">−</button>
          <strong>{quantity}</strong>
          <button onClick={() => dispatch(incrementQuantity())} aria-label="Increase add quantity">+</button>
        </div>
      </div>
      {error && <p className="inline-error" role="alert">{error}</p>}
      <div className="table-wrap">
        <table className="product-table">
          <thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => (
            <th key={header.id}>
              {header.isPlaceholder ? null : <button className="sort-button" onClick={header.column.getToggleSortingHandler()} disabled={!header.column.getCanSort()}>
                {flexRender(header.column.columnDef.header, header.getContext())}
                {header.column.getCanSort() && (header.column.getIsSorted() === "asc" ? <ArrowUp size={13} /> : header.column.getIsSorted() === "desc" ? <ArrowDown size={13} /> : <ArrowUpDown size={13} />)}
              </button>}
            </th>
          ))}</tr>)}</thead>
          <tbody>
            {status === "loading" ? <tr><td className="table-message" colSpan={columns.length}>A moment, please…</td></tr>
              : rows.length ? table.getRowModel().rows.map((row) => <tr key={row.id}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)
                : <tr><td className="table-message" colSpan={columns.length}>No objects found. Try another search.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="table-pagination">
        <span>{total ? `${pagination.pageIndex * pagination.pageSize + 1}–${Math.min((pagination.pageIndex + 1) * pagination.pageSize, total)} of ${total} objects` : "0 objects"}</span>
        <div>
          <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</button>
          <span>{pagination.pageIndex + 1} / {Math.max(1, table.getPageCount())}</span>
          <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</button>
        </div>
      </div>
    </section>
  );
}
