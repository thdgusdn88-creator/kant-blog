import DeletePostForm from "@/components/DeletePostForm";
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값

  // DB에서 세부 데이터 Fetch 로직 실행
  const post = await getPost(Number(id));

  if (!post) notFound();

  return (
    <div>
      <h1>게시글 번호: {post.id}</h1>
      <p>{post.title}</p>
      <p>{post.content}</p>
      <LikeButton />
      {/* 수정 페이지로 이동 */}
      <p>
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
      </p>
      {/* 삭제 컴포넌트 추가 */}
      <DeletePostForm id={post.id} />
    </div>
  );
}

// Form 태그
/**
 * <form>
 * <input name="userId" value="" />
 * <input name="email" value="" />
 * <input name="userName" value="" />
 * <button type="submit" onClick="자바스크립트">저장</button>
 * </form>
 * GET / POST
 * GET http://kant-shop.com/userId=zack&email=my@gmail.com&userName=LJH
 * POST http://kant-shop.com
 */
