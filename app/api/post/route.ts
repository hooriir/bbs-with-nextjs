import { NextResponse } from "next/server";
import prisma from "@/lib/prismaClient";

export async function GET() {
  const posts = await prisma.post.findMany();

  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const post = await prisma.post.create({
      data: {
        username: body.username,
        title: body.title,
        content: body.content,
      },
    });

    return NextResponse.json(post);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { message: "投稿失敗" },
      { status: 500 }
    );
  }
}