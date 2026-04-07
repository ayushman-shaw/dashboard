import { getUsers } from "@/lib/api";
import UserCard from "@/components/UserCard";

export default async function Dashboard() {
  const users = await getUsers();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 border-t pt-6">
        {users.map((u: any) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}