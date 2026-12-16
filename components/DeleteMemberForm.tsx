"use client";

import { useActionState } from "react";
import { deleteMember } from "@/app/members/actions";

type DeleteMemberFormProps = {
  id: number;
};

export default function DeleteMemberForm({ id }: DeleteMemberFormProps) {
  const [message, formAction, isPending] = useActionState(deleteMember, "");

  return (
    <form action={formAction} className="flex flex-col gap-2">
      <input type="hidden" name="id" value={id} />

      {message !== "" && (
        <p role="alert" className="text-sm text-red-500">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-fit rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "삭제 중..." : "회원 삭제"}
      </button>
    </form>
  );
}
