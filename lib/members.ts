import { connection } from "next/server";
import { pool } from "@/lib/db";
import type { Member } from "@/lib/types";

// PostgreSQL integer 컬럼이 담을 수 있는 가장 큰 수
const MAX_INTEGER = 2147483647;

// 회원 번호로 쓸 수 있는 문자열인지 검사 (1 이상의 정수만 통과)
//  "5" → true / "abc", "-1", "0", "1.5", "99999999999" → false
export function isValidMemberId(value: string): boolean {
  if (!/^[1-9]\d*$/.test(value)) return false;
  return Number(value) <= MAX_INTEGER;
}

// 회원 목록 (최신 가입 순). password는 SELECT하지 않습니다.
export async function getMembers(): Promise<Member[]> {
  await connection(); // 요청이 올 때마다 DB를 새로 조회하도록 함
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );
  return result.rows;
}

// 회원 한 명 (없으면 null)
export async function getMember(id: number): Promise<Member | null> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id = $1",
    [id],
  );
  return result.rows[0] ?? null;
}
