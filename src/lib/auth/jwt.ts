import { SignJWT, jwtVerify } from "jose";
import { env } from "@/env.js";

export const SESSION_COOKIE_NAME = "servify_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

// Validated by env.js — fails fast at startup if the secret is missing.
const secret = new TextEncoder().encode(env.AUTH_SECRET);

export type SessionPayload = {
  /** User id (JWT subject). */
  sub: string;
  name: string;
  email: string;
};

/** Sign a new session JWT for the given user. */
export async function signSession(user: {
  id: string;
  name: string;
  email: string;
}): Promise<string> {
  return new SignJWT({ name: user.name, email: user.email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS)
    .sign(secret);
}

/** Verify a session JWT and return its payload, or null when invalid/expired. */
export async function verifySession(
  token: string,
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    if (!payload.sub) return null;
    return {
      sub: payload.sub,
      name: typeof payload.name === "string" ? payload.name : "",
      email: typeof payload.email === "string" ? payload.email : "",
    };
  } catch {
    return null;
  }
}
