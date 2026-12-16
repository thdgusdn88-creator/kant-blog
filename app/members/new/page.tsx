import Link from "next/link";
import MemberForm from "@/components/MemberForm";
import { createMember } from "../actions";

export default function NewMemberPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <Link href="/members" className="text-blue-500 underline">
        ← 회원 목록
      </Link>
      <h1 className="text-2xl font-bold">회원가입</h1>
      <MemberForm action={createMember} />
    </div>
  );
}
