"use client";
import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api";
import UserCard from "@/components/UserCard";
import SearchBar from "@/components/SearchBar";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    getUsers().then((data) => {
      setUsers(data);
      setFiltered(data);
    });
  }, []);

  const handleSearch = (q: string) => {
    setFiltered(users.filter((u: any) => u.name.toLowerCase().includes(q.toLowerCase())));
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((u: any) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}
