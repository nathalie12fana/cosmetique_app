"use client";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

const SearchBar = () => {
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");

    if (name && name.toString().trim() !== "") {
      router.push(`/list?name=${encodeURIComponent(name.toString())}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex justify-between items-center gap-4 bg-gray-100 p-2 rounded-2xl flex-1"
    >
      <input
        type="text"
        name="name"
        placeholder="Search"
        className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
      />
      <button type="submit" className="cursor-pointer text-gray-600 hover:text-black">
        <Search width={16} height={16} />
      </button>
    </form>
  );
};

export default SearchBar;
