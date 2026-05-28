import React from "react";
import { BBSData } from "@/app/types/types";
import Link from "next/link";

async function getDetailData(id: number) {
  const response = await fetch(
    `http://localhost:3000/api/post/${id}`,
    {
      cache: "no-store",
    }
  );

  const bbsDetailData: BBSData = await response.json();

  return bbsDetailData;
}

const BBSDetailPage = async ({
    params,
  }: {
    params: Promise<{ id: string }>;
  }) => {
  
    const { id } = await params;
  
    const bbsDetailData = await getDetailData(Number(id));
  
    return (
        <div className="mx-auto max-w-4xl p-4">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">{bbsDetailData.title}</h1>
          <p className="text-gray-700">{bbsDetailData.username}</p>
        </div>
  
        <div className="mb-8">
          <p className="text-gray-900">{bbsDetailData.content}</p>
        </div>
  
        <Link href={"/"} className="bg-blue-500 text-white font-bold py-2 px-4 rounded-md">戻る</Link>
      </div>
    );
  };

export default BBSDetailPage;