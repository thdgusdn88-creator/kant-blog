import Link from "next/link";
import { getMembers } from "@/lib/members";

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">회원 목록</h1>
        <Link
          href="/members/new"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          회원가입
        </Link>
      </div>

      {members.length === 0 ? (
        <p>가입한 회원이 없습니다.</p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="px-3 py-2">번호</th>
              <th className="px-3 py-2">이메일</th>
              <th className="px-3 py-2">이름</th>
              <th className="px-3 py-2">가입일</th>
              <th className="px-3 py-2">관리</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b">
                <td className="px-3 py-2">{member.id}</td>
                <td className="px-3 py-2">{member.email}</td>
                <td className="px-3 py-2">{member.name}</td>
                <td className="px-3 py-2">
                  {member.created_at.toLocaleDateString("ko-KR")}
                </td>
                <td className="px-3 py-2">
                  <Link
                    href={`/members/${member.id}/edit`}
                    className="text-blue-500 underline"
                  >
                    수정
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
