'use client'

type Props = {
  sortOrder: 'asc' | 'desc'
  onSortChange: (value: 'asc' | 'desc') => void
  filterStatus: 'all' | 'done' | 'undone'
  onFilterChange: (value: 'all' | 'done' | 'undone') => void
  searchKeyword: string
  onSearchChange: (value: string) => void
}

export default function FilterControls({
  sortOrder,
  onSortChange,
  filterStatus,
  onFilterChange,
  searchKeyword,
  onSearchChange
}: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2 items-center">
      {/* ソート */}
      <select
        className="border p-2 rounded"
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value as 'asc' | 'desc')}
      >
        <option value="desc">新しい順</option>
        <option value="asc">古い順</option>
      </select>

      {/* フィルター */}
      <select
        className="border p-2 rounded"
        value={filterStatus}
        onChange={(e) => onFilterChange(e.target.value as 'all' | 'done' | 'undone')}
      >
        <option value="all">すべて</option>
        <option value="done">完了のみ</option>
        <option value="undone">未完了のみ</option>
      </select>

      {/* 検索 */}
      <input
        type="text"
        className="border p-2 rounded"
        placeholder="キーワード検索"
        value={searchKeyword}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}
