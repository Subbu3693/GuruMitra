import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    
    const { phone, password } = await req.json();

    if (!phone || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Special admin override since we didn't register the admin yet
    // In production, admin is usually seeded securely in DB.
    if (phone === "admin" && password === "admin123") {
      let adminUser = await User.findOne({ phone: "admin" });
      if (!adminUser) {
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash("admin123", salt);
        adminUser = await User.create({
          phone: "admin",
          passwordHash,
          role: "admin",
          status: "Verified",
          profileData: { fullName: "Admin" }
        });
      }
      
      const token = await new SignJWT({ userId: adminUser._id.toString(), role: adminUser.role })
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("24h")
        .sign(new TextEncoder().encode(process.env.JWT_SECRET || "default_secret"));

      const response = NextResponse.json({ message: "Login successful", role: adminUser.role });
      
      response.cookies.set({
        name: "gurumitra_token",
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24, // 24 hours
        path: "/",
      });

      return response;
    }

    // Standard User Login
    const user = await User.findOne({ phone });
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Create JWT
    const token = await new SignJWT({ userId: user._id.toString(), role: user.role })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("24h")
      .sign(new TextEncoder().encode(process.env.JWT_SECRET || "default_secret"));

    const response = NextResponse.json({ message: "Login successful", role: user.role });
    
    // Set HTTP Only Cookie
    response.cookies.set({
      name: "gurumitra_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Login Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
