import { CATEGORIES } from '../../data/mockLeaderboard'

export default function LeaderboardCategoryPills({ category, onCategory }) {
  return (
    <div role="group" aria-label="Kategori" className="flex flex-wrap gap-gutter-xs">
      {CATEGORIES.map((c) => (
        <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => onCategory(c.id)}
          className={`border-2 px-gutter-md py-gutter-sm font-mono text-label-md uppercase ${category === c.id ? 'bg-primary text-on-primary border-obsidian' : 'bg-surface text-on-surface border-outline hover:border-primary'}`}>{c.label}</button>
      ))}
    </div>
  )
}