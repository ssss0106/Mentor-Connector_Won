"use client";

// 가입 없이 둘러보는 "체험하기". 로그인하지 않은 방문자에게만 보인다.

import { useRouter } from "next/navigation";
import { startTrial, useStore } from "@/lib/store";

export default function TrialButtons() {
  const router = useRouter();
  const { ready, currentUser } = useStore();
  if (!ready || currentUser) return null;

  const start = (role: "student" | "mentor") => {
    startTrial(role);
    router.push(role === "student" ? "/recommend" : "/mypage");
  };

  return (
    <div className="trial">
      <span>가입 없이 체험하기</span>
      <button type="button" className="btn btn-sm btn-ghost" onClick={() => start("student")}>
        🎒 학생으로
      </button>
      <button type="button" className="btn btn-sm btn-ghost" onClick={() => start("mentor")}>
        🎓 멘토로
      </button>
      <span className="trial-note">가짜 데이터로 둘러봐요</span>
    </div>
  );
}
