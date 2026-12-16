// 게시글 형태로 객체 타입선언
export type Post = {
  id: number;
  title: string;
  content: string;
};

// 회원 데이터의 형태 (비밀번호는 화면으로 보내지 않으므로 넣지 않습니다.)
export type Member = {
  id: number;
  email: string;
  name: string;
  created_at: Date;
};
