import { getUserById } from "@/lib/api";

export default async function UserDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // ✅ unwrap params

  const user = await getUserById(id);

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
      <h1 className="text-xl font-bold">{user.name}</h1>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.website}</p>
      <p>{user.address.city}</p>
      <p>{user.company.name}</p>
    </div>
  );
}