import Link from "next/link";
import { notFound } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import DeleteMemberForm from "@/components/DeleteMemberForm";
import { getMember, isValidMemberId } from "@/lib/members";
import { updateMember } from "../../actions";

type EditMemberPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMemberPage({ params }: EditMemberPageProps) {
  const { id } = await params;

  // /members/abc/edit 같은 잘못된 번호
  if (!isValidMemberId(id)) notFound();

  const member = await getMember(Number(id));

  // 번호는 맞지만 없는 회원 (삭제됨 등)
  if (!member) notFound();

  return (
    <div className="flex flex-col gap-6 p-6">
      <Link href="/members" className="text-blue-500 underline">
        ← 회원 목록
      </Link>
      <h1 className="text-2xl font-bold">회원 수정</h1>

      <MemberForm action={updateMember} member={member} />

      <hr />

      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-bold">회원 삭제</h2>
        <p className="text-sm text-gray-500">삭제하면 되돌릴 수 없습니다.</p>
        <DeleteMemberForm id={member.id} />
      </section>
    </div>
  );
}
