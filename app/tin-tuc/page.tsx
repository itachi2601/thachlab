"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import InboxTabs from "@/components/inbox/InboxTabs";
import Footer from "@/components/layout/Footer";
import { SkeletonGrid } from "@/components/ui/Skeleton";
import ContentHtml from "@/components/exams/ContentHtmlLazy";
import { useAuth } from "@/components/auth/AuthProvider";
import { fetchMyClassIds } from "@/services/classes";
import {
  fetchPublishedPosts,
  visibleTo,
  visibleToCttcStudent,
  type PostMeta,
} from "@/services/content";
import { supabaseConfigured } from "@/services/supabase";
import { academicSubject } from "@/services/academic-subjects";

/** Đổi link YouTube bất kỳ (watch/youtu.be/shorts) thành link nhúng. */
function toYouTubeEmbed(url: string): string | null {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/,
  );
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function PostCard({ post }: { post: PostMeta }) {
  const embed = post.video_url ? toYouTubeEmbed(post.video_url) : null;
  return (
    <article
      id={`post-${post.id}`}
      className="rounded-2xl border border-white/10 bg-panel p-6"
    >
      <h2 className="font-display text-xl font-semibold text-white">
        {post.title}
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        {new Date(post.created_at).toLocaleDateString("vi-VN")}
        {` · ${academicSubject(post.subjectCode).label}`}
      </p>
      {embed && (
        <div className="mt-4 aspect-video overflow-hidden rounded-xl">
          <iframe
            src={embed}
            title={post.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
      {post.video_url && !embed && (
        <a
          href={post.video_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm text-primary hover:underline"
        >
          Xem video ↗
        </a>
      )}
      {post.body && (
        <ContentHtml
          html={post.body}
          className="mt-4 block whitespace-pre-wrap text-sm leading-relaxed text-slate-300"
        />
      )}
    </article>
  );
}

export default function NewsPage() {
  const { session, profile } = useAuth();
  const [posts, setPosts] = useState<PostMeta[] | null>(null);
  const [myClassIds, setMyClassIds] = useState<number[] | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!supabaseConfigured) return;
    fetchPublishedPosts().then(setPosts);
  }, []);

  const isStudent = Boolean(session) && profile?.role !== "admin";
  // Sinh viên CTTC: lọc theo học phần đang ghi danh, bỏ tin "toàn trường" của khối THPT (tin Vật lí, HSG…).
  const isCttc = profile?.role === "student" && profile.track === "cttc";
  const [myCourseIds, setMyCourseIds] = useState<number[]>([]);

  useEffect(() => {
    if (!isStudent || !session) return;
    fetchMyClassIds(session.user.id).then(setMyClassIds);
  }, [isStudent, session]);

  useEffect(() => {
    if (!isCttc || !session) return;
    import("@/services/course-enrollments")
      .then(({ fetchMyEnrollments }) => fetchMyEnrollments(session.user.id))
      .then((rows) => setMyCourseIds(rows.filter((r) => r.status === "active").map((r) => r.course.id)))
      .catch(() => undefined);
  }, [isCttc, session]);

  // khách/quản trị thấy tất cả; học sinh chỉ thấy lớp mình
  const effectiveClassIds = isStudent ? myClassIds : null;

  const visible = useMemo(
    () =>
      (posts ?? []).filter(
        (p) =>
          (isCttc ? visibleToCttcStudent(p, myCourseIds, myClassIds ?? []) : visibleTo(p.classIds, effectiveClassIds)) &&
          p.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [posts, effectiveClassIds, search, isCttc, myCourseIds, myClassIds],
  );

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-3xl px-6 pt-28 pb-20 lg:px-8">
        <InboxTabs />
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Thông báo <span className="text-gradient">&amp; học liệu</span>
        </h1>
        <p className="mt-3 mb-6 text-slate-400">
          Nội dung ngắn theo lớp và môn học. Các bài kiến thức chuyên sâu nằm trong mục Blog
          {effectiveClassIds !== null && " — hiển thị theo lớp của tôi"}.
        </p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Tìm bài viết…"
          className="mb-8 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-primary focus:outline-none"
        />
        {!supabaseConfigured ? (
          <p className="text-slate-400">Hệ thống đang được cấu hình.</p>
        ) : !posts ? (
          <SkeletonGrid count={2} />
        ) : visible.length === 0 ? (
          <p className="text-slate-400">Không có bài viết nào.</p>
        ) : (
          <div className="space-y-8">
            {visible.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
