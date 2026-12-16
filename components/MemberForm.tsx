"use client";

import { useActionState } from "react";
import type { Member } from "@/lib/types";

type MemberFormProps = {
  // createMember 또는 updateMember
  action: (prev: string, formData: FormData) => Promise<string>;
  // 없으면 가입 폼, 있으면 수정 폼
  member?: Pick<Member, "id" | "email" | "name">;
};

const inputClass =
  "w-full rounded border border-gray-400 bg-transparent px-3 py-2";

export default function MemberForm({ action, member }: MemberFormProps) {
  // message: 서버가 돌려준 안내 문구 / formAction: <form>에 연결할 함수 / isPending: 처리 중 여부
  const [message, formAction, isPending] = useActionState(action, "");

  return (
    <form action={formAction} className="flex max-w-sm flex-col gap-4">
      {/* 수정할 때만: 몇 번 회원인지 서버에 알려 주는 숨은 값 */}
      {member && <input type="hidden" name="id" value={member.id} />}

      <label className="flex flex-col gap-1">
        이메일
        <input
          type="email"
          name="email"
          defaultValue={member?.email}
          required
          className={inputClass}
        />
      </label>

      <label className="flex flex-col gap-1">
        이름
        <input
          type="text"
          name="name"
          defaultValue={member?.name}
          required
          className={inputClass}
        />
      </label>

      {/* member가 없으면(가입) 비밀번호 입력란을 표시합니다. */}
      {!member && (
        <>
          <label className="flex flex-col gap-1">
            비밀번호
            <input
              type="password"
              name="password"
              required
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1">
            비밀번호 확인
            <input
              type="password"
              name="passwordConfirm"
              required
              className={inputClass}
            />
          </label>
        </>
      )}

      {message !== "" && (
        <p role="alert" className="text-sm text-red-500">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "처리 중..." : member ? "수정하기" : "가입하기"}
      </button>
    </form>
  );
}
