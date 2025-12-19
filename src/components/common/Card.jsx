export default function Card({ icon, title, decription }) {
    return (
        <div className="border rounded-xl bg-blue-400/20 p-4 shadow-xl flex gap-4">
            <div>{icon}</div>
            <div className="flex flex-col">
                <div className="text-xl font-bold">{title}</div>
                <div>{decription}</div>
            </div>
        </div>
    )
}