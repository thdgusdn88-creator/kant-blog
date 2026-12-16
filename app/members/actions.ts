"use server";

import { DatabaseError } from "pg";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { pool } from "@/lib/db";
import { isValidMemberId } from "@/lib/members";

// UNIQUE 제약 조건 위반(같은 이메일이 이미 있음)인지 확인합니다.
function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

// FormData에서 글자 값 꺼내기 (없거나 글자가 아니면 빈 문자열)
function getString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

// 이메일 · 이름 검사. 문제가 없으면 "" , 있으면 안내 메시지를 돌려줍니다.
function validateProfile(email: string, name: string): string {
  if (email === "") return "이메일을 입력해 주세요.";
  if (email.indexOf("@") < 1) return "올바른 이메일 형식이 아닙니다. (@ 포함)";
  if (name.length < 2 || name.length > 20) {
    return "이름은 공백을 제외하고 2~20자로 입력해 주세요.";
  }
  return "";
}

// ===== 회원가입 =====
export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const email = getString(formData, "email").trim();
  const name = getString(formData, "name").trim();
  const password = getString(formData, "password");
  const passwordConfirm = getString(formData, "passwordConfirm");

  const profileError = validateProfile(email, name);
  if (profileError !== "") return profileError;

  if (password === "") return "비밀번호를 입력해 주세요.";
  if (password !== passwordConfirm) return "비밀번호가 일치하지 않습니다.";

  try {
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, password],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원가입에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members"); // try/catch 바깥에서 호출
}

// ===== 회원 수정 =====
export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const idText = getString(formData, "id");
  const email = getString(formData, "email").trim();
  const name = getString(formData, "name").trim();

  if (!isValidMemberId(idText)) return "잘못된 회원 번호입니다.";

  const profileError = validateProfile(email, name);
  if (profileError !== "") return profileError;

  try {
    const result = await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, Number(idText)],
    );
    if (result.rowCount === 0) return "회원을 찾을 수 없습니다.";
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원 수정에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}

// ===== 회원 삭제 =====
export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const idText = getString(formData, "id");

  if (!isValidMemberId(idText)) return "잘못된 회원 번호입니다.";

  try {
    const result = await pool.query(
      "DELETE FROM public.members WHERE id = $1",
      [Number(idText)],
    );
    if (result.rowCount === 0) return "회원을 찾을 수 없습니다.";
  } catch (error) {
    console.error(error);
    return "회원 삭제에 실패했습니다.";
  }

  revalidatePath("/members");
  redirect("/members");
}
