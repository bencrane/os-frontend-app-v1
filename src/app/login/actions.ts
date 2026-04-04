"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const password = formData.get("password");
  
  // Replace this logic with actual database validation logic
  if (password === "testing123!") {
    const cookieStore = await cookies();
    cookieStore.set("auth-token", "testing123!", { 
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7 // 1 week
    });
  } else {
    return { error: "Invalid password" };
  }
  
  // Redirect to dashboard/home after successful login
  redirect("/");
}
