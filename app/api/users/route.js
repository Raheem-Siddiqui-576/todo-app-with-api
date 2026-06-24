import { NextResponse } from "next/server";

let user = [
  { id: 1, name: "chair" },
  { id: 2, name: "table" },
  { id: 3, name: "laptop" },
  { id: 4, name: "mobile" },
];

let idCounter = 5;

// GET
export async function GET() {
  return NextResponse.json({
    success: true,
    data: user,
  });
}

// POST
export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.name?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Name required",
        },
        { status: 400 }
      );
    }

    const newUser = {
      id: idCounter++,
      name: body.name.trim(),
    };

    user.unshift(newUser);

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: "Error",
      },
      { status: 500 }
    );
  }
}

// PUT
export async function PUT(request) {
  try {
    const body = await request.json();

    const userId = Number(body.id);

    const index = user.findIndex((item) => item.id === userId);

    if (index === -1) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    user[index].name = body.name;

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: "Error",
      },
      { status: 500 }
    );
  }
}

// DELETE
export async function DELETE(request) {
  try {
    const body = await request.json();

    const userId = Number(body.id);

    user = user.filter((item) => item.id !== userId);

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: "Error",
      },
      { status: 500 }
    );
  }
}