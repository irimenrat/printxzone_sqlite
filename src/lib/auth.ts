import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { prisma } from "./db";

const COOKIE = "px_session";
const TTL = 60 * 60 * 24 * 7; // 7 days

export async function signIn(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: TTL });
  cookies().set(COOKIE, token, { httpOnly: true, path: "/", maxAge: TTL, sameSite: "lax", secure: true });
  return { id: user.id, email: user.email, role: user.role };
}

export function getSession(): { userId: string; role: string } | null {
  try {
    const token = cookies().get(COOKIE)?.value;
    if (!token) return null;
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as any;
    return { userId: payload.sub, role: payload.role };
  } catch { return null; }
}
