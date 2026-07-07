import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

// Middleware-like function to verify admin access
async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("gurumitra_token")?.value;

  if (!token) return false;

  const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret");
  try {
    const { payload } = await jwtVerify(token, secret);
    if (payload.role !== "admin") return false;
    return true;
  } catch (err) {
    return false;
  }
}

export async function GET() {
  try {
    const isAdmin = await verifyAdmin();
    if (!isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    await connectToDatabase();
    
    // Get all users except admin to display in dashboard
    const users = await User.find({ role: { $ne: "admin" } }).sort({ createdAt: -1 });

    const formattedUsers = users.map(user => ({
      id: user._id.toString(),
      phone: user.phone,
      role: user.role,
      status: user.status,
      profileData: user.profileData,
      createdAt: user.createdAt,
    }));

    return NextResponse.json({ users: formattedUsers });
  } catch (error: any) {
    console.error("Fetch Users Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
