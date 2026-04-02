
// frontend/src/components/StatCard.tsx

interface Props {
    label: string;
    value: string | number;
    sub?: string;
    color?: 'blue' | 'green' | 'purple';
}

const COLOR_MAP = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
};

export function StatCard({ label, value, sub, color = 'blue' }: Props) {
    return (
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
            <span className={`text-3xl font-semibold ${COLOR_MAP[color]}`}>{value}</span>
            {sub && <span className="text-xs text-gray-400">{sub}</span>}
        </div>
    );
}