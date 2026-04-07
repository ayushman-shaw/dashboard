import Link from "next/link";

export default function UserCard({ user }: any) {
  return (
    <Link href={`/users/${user.id}`}>
      <div className="p-5 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition cursor-pointer border dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-1">{user.name}</h2>
        <p className="text-gray-500 text-sm">{user.email}</p>
        <p className="text-indigo-500 text-sm mt-2">
          {user.company.name}
        </p>
      </div>
    </Link>
  );
}