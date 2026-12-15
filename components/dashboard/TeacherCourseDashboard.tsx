"use client";

import { useEffect, useMemo, useState } from "react";
import { Award, CalendarCheck, Construction, FileSpreadsheet, GraduationCap, LayoutDashboard, NotebookPen, Presentation, Users2, X } from "lucide-react";
import { fetchCncLessons, type CncLesson } from "@/services/cnc-lessons";
import { fetchCncCourses, fetchCourseEnrollments, type CourseOffering, type EnrollmentRow } from "@/services/course-enrollments";
import { fetchCncLearningRecords, subscribeToCncLearningRecords, unsubscribeFromCncLearningRecords, type CncLearningRecord } from "@/services/cnc-learning-records";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ComponentProps, ComponentType } from "react";
import { LazyErrorBoundary, LazyPanelFallback } from "@/components/ui/LazyErrorBoundary";
import { cncAssessmentProgress, completedCncLessons } from "@/services/cnc-progress";
import CreateCourseForm from "@/components/dashboard/CreateCourseForm";

// Mỗi tab là một chunk riêng, chỉ tải khi thầy bấm vào — JS ban đầu của trang
// chỉ còn khung + tab mở sẵn. Khung chờ giữ chiều cao tương đương một tab.
const TabSkeleton = () => <div className="min-h-[24rem] animate-pulse rounded-2xl bg-surface-2" aria-hidden />;
const TabError = () => <LazyPanelFallback />;

// Mỗi tab bọc LazyErrorBoundary: lỗi render bên trong 1 tab (props bất ngờ, bug
// component con...) chỉ hỏng đúng tab đó, không kéo sập cả dashboard đang mở dở
// của giáo viên. Tên export giữ nguyên như cũ để không phải sửa chỗ dùng bên dưới.
function lazyTab<P extends object>(loader: () => Promise<{ default: ComponentType<P> }>, ssr = true) {
  const Inner = dynamic(loader, { loading: TabSkeleton, ssr });
  return function LazyTab(props: ComponentProps<typeof Inner>) {
    return (
      <LazyErrorBoundary fallback={<TabError />}>
        <Inner {...(props as P)} />
      </LazyErrorBoundary>
    );
  };
}

const TeacherAttendancePanel = lazyTab(() => import("@/components/attendance/TeacherAttendancePanel"));
const TeacherCompetencyHub = lazyTab(() => import("@/components/dashboard/TeacherCompetencyHub"));
const TeacherFlipBoard = lazyTab(() => import("@/components/dashboard/TeacherFlipBoard"));
const TeacherProgressGradebook = lazyTab(() => import("@/components/dashboard/TeacherProgressGradebook"));
const TeacherFinalGradebook = lazyTab(() => import("@/components/dashboard/TeacherFinalGradebook"));
const TeacherStudentProfile = lazyTab(() => import("@/components/dashboard/TeacherStudentProfile"));
const CourseRosterPanel = lazyTab(() => import("@/components/dashboard/CourseRosterPanel"));
const HomeroomAttendancePanel = lazyTab(() => import("@/components/dashboard/HomeroomAttendancePanel"));
const HomeroomGradebook = lazyTab(() => import("@/components/dashboard/HomeroomGradebook"));
const HomeroomShcnPanel = lazyTab(() => import("@/components/dashboard/HomeroomShcnPanel"));
const TeacherAvcnProgress = lazyTab(() => import("@/components/dashboard/TeacherAvcnProgress"));
const TeacherGroupPanel = lazyTab(() => import("@/components/dashboard/TeacherGroupPanel"));
const CncMillingLiveMonitor = lazyTab(() => import("@/components/admin/CncMillingLiveMonitor"), false);
import { SUBJECTS, getSubject, HOMEROOM_SUBJECT_CODE } from "@/services/subjects";
import { useAuth } from "@/components/auth/AuthProvider";

type DashboardStudent = {
  id: string; name: string; className: string; xp: number; pct: number; score: string;
  status: string; color: "blue" | "amber"; last: string; steps: boolean[]; records: CncLearningRecord[];
};

function toDashboardStudent(row: EnrollmentRow, records: CncLearningRecord[], roadmap: CncLesson[]): DashboardStudent {
  const pending = row.status === "pending";
  const own = records.filter((record)=>record.student_id===row.student_id);
  const completed = completedCncLessons(own);
  const assessmentProgress = cncAssessmentProgress(own);
  const scored = own.filter((record)=>record.latest_score!==null&&record.total_questions);
  const latest = scored.toSorted((a,b)=>Date.parse(b.last_activity_at)-Date.parse(a.last_activity_at))[0];
  const pct = assessmentProgress.pct;
  return {
    id: row.student_id,
    name: row.profiles?.full_name || "Học sinh",
    className: row.profiles?.class_name || "Chưa cập nhật lớp",
    xp: assessmentProgress.passed,
    pct,
    score: latest ? `${latest.latest_score}/${latest.total_questions}` : "—",
    status: pending ? "Chờ giáo viên duyệt" : assessmentProgress.passed ? `Đã đạt ${assessmentProgress.passed}/${assessmentProgress.total} bài kiểm tra` : "Chưa bắt đầu",
    color: pending ? "amber" : "blue",
    last: new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(latest?.last_activity_at ?? row.enrolled_at)),
    steps: roadmap.map((lesson) => completed.has(lesson.id)),
    records: own,
  };
}

const NO_STUDENTS: DashboardStudent[] = [];

export default function TeacherCourseDashboard() {
  const { profile } = useAuth();
  const isInstructor = profile?.role === "instructor";
  const isAdmin = profile?.role === "admin";
  // Giảng viên không quen công nghệ: vào là thấy ngay điểm danh + gán máy + báo hỏng,
  // thay vì tab Tổng quan nhiều biểu đồ/chỉ số họ chưa cần đến.
  // Lối vào từ hub CTTC: /dashboard?mon=<mã môn>&tab=<tab> mở sẵn đúng môn + tab.
  const [urlParams]=useState(()=>{try{return new URLSearchParams(window.location.search);}catch{return new URLSearchParams();}});
  const TABS=["overview","grades","competencies","attendance","shcn","groups","roster"] as const;
  const urlTab=TABS.find(t=>t===urlParams.get("tab"));
  const [activeTab,setActiveTab]=useState<(typeof TABS)[number]>(urlTab??(isInstructor?"attendance":"overview"));
  // Gộp "Điểm & tiến độ" + "Tổng kết điểm" thành 1 tab Bảng điểm với 2 chế độ xem.
  const [gradeView,setGradeView]=useState<"process"|"final">("process");
  // Hồ sơ học sinh mở dạng drawer thay vì tab riêng.
  const [profileOpen,setProfileOpen]=useState(false);
  // Phòng thi trực tiếp CNC: overlay toàn màn hình, dữ liệu toàn hệ thống (không theo lớp).
  const [liveExamOpen,setLiveExamOpen]=useState(false);
  const [activeStudent, setActiveStudent] = useState(0);
  // Môn lý thuyết ("khac", "avcn", "gcpt", "cnctm") không có chương trình học nhưng vẫn cần tab Nhập danh sách & điểm.
  const THEORY_SUBJECT_CODES = ["khac", "avcn", "gcpt", "gcpt-en", "cnctm", HOMEROOM_SUBJECT_CODE];
  const availableSubjects = isInstructor ? SUBJECTS.filter((item) => item.isPracticum || THEORY_SUBJECT_CODES.includes(item.code)) : SUBJECTS;
  const urlSubject=availableSubjects.find((item)=>item.code===urlParams.get("mon"))?.code;
  const [subjectCode, setSubjectCode] = useState<string>(urlSubject ?? availableSubjects[0]?.code ?? SUBJECTS[0].code);
  const [courses, setCourses] = useState<CourseOffering[]>([]);
  const [selectedCourseIdState, setSelectedCourseIdState] = useState<number | null>(null);
  // Học sinh được nạp theo lớp và ghi nhớ lớp của lần nạp gần nhất, để suy ra lúc render
  // (tương đương việc reset danh sách khi lớp đang chọn bị bộ lọc loại ra).
  const [loadedStudents, setLoadedStudents] = useState<DashboardStudent[]>([]);
  const [studentsCourseId, setStudentsCourseId] = useState<number | null>(null);
  const [courseError, setCourseError] = useState("");
  const [roadmap, setRoadmap] = useState<CncLesson[]>([]);
  useEffect(() => {
    fetchCncLessons().then((rows) => setRoadmap(rows.filter((row) => row.id !== "intro"))).catch(() => undefined);
  }, []);
  // Bộ lọc danh sách lớp: tìm theo tên/mã, năm học, trạng thái.
  const [courseQuery, setCourseQuery] = useState("");
  const [courseYear, setCourseYear] = useState("");
  const [courseStatus, setCourseStatus] = useState<"all" | "open" | "completed" | "archived">("all");
  const courseYears = Array.from(new Set(courses.map((course) => course.school_year).filter(Boolean)));
  const filteredCourses = courses.filter((course) => {
    const query = courseQuery.trim().toLowerCase();
    if (query && !`${course.class_label} ${course.name} ${course.join_code}`.toLowerCase().includes(query)) return false;
    if (courseYear && course.school_year !== courseYear) return false;
    if (courseStatus === "open") return course.status === "active" || course.status === "draft";
    if (courseStatus !== "all") return course.status === courseStatus;
    return true;
  });
  const courseFiltered = Boolean(courseQuery.trim() || courseYear || courseStatus !== "all");
  const subject = getSubject(subjectCode);
  const isHomeroom = subjectCode === HOMEROOM_SUBJECT_CODE;
  // Nhóm thuyết trình: môn lý thuyết (GCPT, CNCTM, AVCN…), không áp cho lớp chủ nhiệm / môn thực hành.
  const hasGroups = !isHomeroom && !subject.isPracticum;

  // Lớp chủ nhiệm chỉ dùng 4 tab: Điểm danh · Sinh hoạt lớp · Bảng điểm · Danh sách lớp.
  // Suy ra tab hiển thị ngay lúc render thay vì setState trong effect.
  const homeroomTabs: readonly string[] = ["attendance", "shcn", "grades", "roster"];
  const currentTab = isHomeroom && !homeroomTabs.includes(activeTab) ? "attendance" : activeTab;

  // Lớp đang chọn bị bộ lọc loại ra thì chuyển sang lớp đầu tiên còn lại.
  // Suy ra giá trị lúc render (không reset bằng setState trong effect).
  const selectedCourseId = courses.length > 0 && !filteredCourses.some((course) => course.id === selectedCourseIdState)
    ? filteredCourses[0]?.id ?? null
    : selectedCourseIdState;
  const studentsMatchSelectedCourse = studentsCourseId === selectedCourseId;
  const students = studentsMatchSelectedCourse ? loadedStudents : NO_STUDENTS;
  const student = students[studentsMatchSelectedCourse ? activeStudent : 0] ?? null;
  const selectedCourse = courses.find((course) => course.id === selectedCourseId) ?? null;

  // Giữ nguyên tham chiếu giữa các lần render để bảng buổi học không tính lại khi chỉ đổi tab/drawer.
  const flipStudents = useMemo(() => students.map((item) => ({ id: item.id, name: item.name, records: item.records })), [students]);

  const openProfile = (id: string) => {
    const index = students.findIndex((item) => item.id === id);
    if (index >= 0) setActiveStudent(index);
    setProfileOpen(true);
  };

  const [coursesNonce, setCoursesNonce] = useState(0);
  useEffect(() => {
    let cancelled = false;
    fetchCncCourses(subjectCode)
      .then((rows) => {
        if (cancelled) return;
        setCourses(rows);
        setSelectedCourseIdState((current) => rows.some((course) => course.id === current) ? current : rows[0]?.id ?? null);
        setCourseError("");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setCourseError(error && typeof error === "object" && "message" in error ? String(error.message) : "Không tải được danh sách khóa học.");
      });
    return () => { cancelled = true; };
  }, [subjectCode, coursesNonce]);

  // Bump để nạp lại danh sách học sinh sau khi nhập danh sách từ Excel (tab Nhập danh sách & điểm).
  const [studentsNonce, setStudentsNonce] = useState(0);
  useEffect(() => {
    if (!selectedCourseId) return;
    let cancelled = false;
    const reload = () => Promise.all([fetchCourseEnrollments(selectedCourseId), fetchCncLearningRecords(selectedCourseId).catch(()=>[])])
      .then(([rows,records]) => {
        if (cancelled) return;
        setLoadedStudents(rows.filter((row) => row.status === "active" || row.status === "pending").map((row)=>toDashboardStudent(row,records,roadmap)));
        setStudentsCourseId(selectedCourseId);
        setActiveStudent(0);
        setCourseError("");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setLoadedStudents([]);
        setStudentsCourseId(selectedCourseId);
        setCourseError(error && typeof error === "object" && "message" in error ? String(error.message) : "Không tải được danh sách học sinh.");
      });
    void reload();
    const channel=subscribeToCncLearningRecords(selectedCourseId,()=>void reload());
    return () => { cancelled = true; void unsubscribeFromCncLearningRecords(channel); };
  }, [selectedCourseId, studentsNonce, roadmap]);

  return <div className="teacher-dashboard space-y-6">
    <section className="relative overflow-hidden rounded-3xl border border-line bg-panel p-6 sm:p-8">
      <div className="relative">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-300">Dashboard giáo viên</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-ink">Chào {profile?.full_name || "giáo viên"} 👋</h2>
        <p className="mt-2 text-sm text-muted">{selectedCourse ? `Đang xem ${selectedCourse.class_label || selectedCourse.name} · ${selectedCourse.school_year} · ${students.length} học sinh` : "Chọn môn học và lớp bên dưới để bắt đầu theo dõi học sinh."}</p>
        {courseError&&<p className="mt-2 text-xs text-red-300">{courseError}</p>}
      </div>
    </section>

    <section className="grid gap-3 rounded-2xl border border-line bg-panel p-4 sm:grid-cols-2 sm:p-5">
      <label className="block">
        <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted"><GraduationCap size={14}/> Môn học</span>
        <select aria-label="Môn học" value={subjectCode} onChange={(event)=>{setCourses([]);setSelectedCourseIdState(null);setCourseQuery("");setCourseYear("");setCourseStatus("all");setSubjectCode(event.target.value);}} className="w-full rounded-xl border border-line-strong bg-panel-deep px-4 py-3 text-sm font-semibold text-ink">
          {availableSubjects.map((item)=><option key={item.code} value={item.code}>{item.label}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted"><Users2 size={14}/> Lớp đang dạy{courses.length>0 && ` · ${courseFiltered ? `${filteredCourses.length}/${courses.length}` : courses.length} lớp`}</span>
        <select aria-label="Lớp đang dạy" value={selectedCourseId ?? ""} onChange={(event)=>{setLoadedStudents([]);setActiveStudent(0);setSelectedCourseIdState(Number(event.target.value));}} className="w-full rounded-xl border border-line-strong bg-panel-deep px-4 py-3 text-sm font-semibold text-ink">
          <option value="" disabled>{courses.length ? (filteredCourses.length ? "Chọn lớp đang dạy" : "Không có lớp khớp bộ lọc") : "Chưa có lớp nào"}</option>
          {filteredCourses.map((course)=><option key={course.id} value={course.id}>{course.class_label || course.name} · {course.school_year}</option>)}
        </select>
      </label>
      {courses.length>1&&<div className="grid gap-2 sm:col-span-2 sm:grid-cols-[1fr_auto_auto_auto]">
        <input type="search" aria-label="Tìm lớp" value={courseQuery} onChange={(event)=>setCourseQuery(event.target.value)} placeholder="Tìm theo tên lớp hoặc mã tham gia" className="w-full rounded-xl border border-line-strong bg-panel-deep px-4 py-2.5 text-sm text-ink"/>
        <select aria-label="Lọc theo năm học" value={courseYear} onChange={(event)=>setCourseYear(event.target.value)} className="rounded-xl border border-line-strong bg-panel-deep px-3 py-2.5 text-sm font-semibold text-ink">
          <option value="">Mọi năm học</option>
          {courseYears.map((year)=><option key={year} value={year}>{year}</option>)}
        </select>
        <select aria-label="Lọc theo trạng thái" value={courseStatus} onChange={(event)=>setCourseStatus(event.target.value as typeof courseStatus)} className="rounded-xl border border-line-strong bg-panel-deep px-3 py-2.5 text-sm font-semibold text-ink">
          <option value="all">Mọi trạng thái</option>
          <option value="open">Đang dạy</option>
          <option value="completed">Đã kết thúc</option>
          <option value="archived">Lưu trữ</option>
        </select>
        <button type="button" disabled={!courseFiltered} onClick={()=>{setCourseQuery("");setCourseYear("");setCourseStatus("all");}} className="rounded-xl border border-line-strong px-4 py-2.5 text-sm font-bold text-muted hover:text-primary disabled:opacity-40">Xoá lọc</button>
      </div>}
    </section>

    {subject.isPracticum&&<Link href="/giang-vien" className="flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary-soft px-4 py-3 text-sm font-bold text-primary"><span>Ca thực hành gọn trên điện thoại: điểm danh · máy · cuối ca · chấm rubric</span><span aria-hidden>→</span></Link>}
    <nav className="sticky top-20 z-40 flex gap-2 overflow-x-auto rounded-2xl border border-line bg-panel-deep/95 p-2 shadow-xl backdrop-blur">{([{id:"overview",label:subject.hasCurriculum?"Buổi học":"Tổng quan",icon:LayoutDashboard},{id:"grades",label:"Bảng điểm",icon:GraduationCap},{id:"competencies",label:"Chấm & cấp quyền",icon:Award},{id:"attendance",label:"Điểm danh",icon:CalendarCheck},{id:"shcn",label:"Sinh hoạt lớp",icon:NotebookPen},{id:"groups",label:"Nhóm thuyết trình",icon:Presentation},{id:"roster",label:"Danh sách lớp",icon:FileSpreadsheet}] as const).filter(item=>isHomeroom?["attendance","shcn","grades","roster"].includes(item.id):item.id!=="shcn"&&(item.id!=="groups"||hasGroups)).map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>setActiveTab(item.id)} className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${currentTab===item.id?"bg-blue-600 text-white":"text-muted hover:bg-surface-2 hover:text-primary"}`}><Icon size={17}/>{item.label}</button>})}</nav>

    {currentTab==="attendance"&&selectedCourseId&&(isHomeroom
      ? <HomeroomAttendancePanel courseId={selectedCourseId} students={students.map(item=>({id:item.id,name:item.name,className:item.className}))}/>
      : <TeacherAttendancePanel courseId={selectedCourseId} students={students.map(item=>({id:item.id,name:item.name,className:item.className}))} workshop={subject.workshop} isPracticum={subject.isPracticum}/>)}
    {currentTab==="groups"&&hasGroups&&selectedCourseId&&selectedCourse&&<TeacherGroupPanel key={selectedCourseId} courseId={selectedCourseId} courseLabel={selectedCourse.class_label||selectedCourse.name}/>}
    {currentTab==="shcn"&&selectedCourseId&&<HomeroomShcnPanel courseId={selectedCourseId} students={students.map(item=>({id:item.id,name:item.name,className:item.className}))}/>}
    {currentTab==="competencies"&&selectedCourseId&&(subject.hasCurriculum?<TeacherCompetencyHub courseId={selectedCourseId} students={students.map(item=>({id:item.id,name:item.name,className:item.className,records:item.records}))}/>:<CurriculumPending subjectLabel={subject.label}/>)}

    {currentTab==="overview"&&selectedCourseId&&(subject.hasCurriculum?<TeacherFlipBoard courseId={selectedCourseId} students={flipStudents} onOpenTab={setActiveTab} onOpenStudent={openProfile} onOpenLiveExam={()=>setLiveExamOpen(true)}/>:(subjectCode==="avcn"?<TeacherAvcnProgress students={students.map(item=>({id:item.id,name:item.name,className:item.className}))}/>:<CurriculumPending subjectLabel={subject.label}/>))}

    {currentTab==="grades"&&selectedCourseId&&isHomeroom&&selectedCourse&&<HomeroomGradebook courseId={selectedCourseId} students={students.map(item=>({id:item.id,name:item.name,className:item.className}))} className={selectedCourse.class_label||selectedCourse.name} schoolYear={selectedCourse.school_year}/>}

    {currentTab==="grades"&&selectedCourseId&&!isHomeroom&&(subject.hasCurriculum?<div className="space-y-4">
      <div className="flex w-fit rounded-xl border border-line bg-black/20 p-1">{([["process","Quá trình"],["final","Tổng kết học phần"]] as const).map(([id,label])=><button key={id} onClick={()=>setGradeView(id)} className={`rounded-lg px-4 py-2 text-sm font-bold transition ${gradeView===id?"bg-blue-600 text-white":"text-muted hover:text-primary"}`}>{label}</button>)}</div>
      {gradeView==="process"
        ? <TeacherProgressGradebook students={students} selectedId={student?.id} onSelect={openProfile}/>
        : <TeacherFinalGradebook courseId={selectedCourseId} students={students.map(item=>({id:item.id,name:item.name,className:item.className,records:item.records}))}/>}
    </div>:(subjectCode==="avcn"?<TeacherAvcnProgress students={students.map(item=>({id:item.id,name:item.name,className:item.className}))}/>:<CurriculumPending subjectLabel={subject.label}/>))}

    {currentTab==="roster"&&(selectedCourseId&&selectedCourse?<CourseRosterPanel courseId={selectedCourseId} courseName={selectedCourse.name} classLabel={selectedCourse.class_label} schoolYear={selectedCourse.school_year} subjectLabel={subject.label} subjectCode={subjectCode} isPracticum={subject.isPracticum} isAdmin={isAdmin} joinCode={selectedCourse.join_code} hideGradebook={isHomeroom} onImported={()=>setStudentsNonce((n)=>n+1)} onCourseCreated={()=>setCoursesNonce((n)=>n+1)} onEnrollmentChange={()=>setStudentsNonce((n)=>n+1)}/>:<NoCourseYet subjectLabel={subject.label} hasCourses={courses.length>0} isAdmin={isAdmin} subjectCode={subjectCode} onCourseCreated={()=>setCoursesNonce((n)=>n+1)}/>)}

    {profileOpen&&selectedCourseId&&subject.hasCurriculum&&<>
      <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={()=>setProfileOpen(false)}/>
      <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl overflow-y-auto border-l border-line bg-panel-deep p-5 shadow-2xl">
        <div className="mb-4 flex justify-end"><button onClick={()=>setProfileOpen(false)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-bold text-ink hover:bg-surface-2"><X size={14}/>Đóng</button></div>
        <TeacherStudentProfile courseId={selectedCourseId} students={students} selectedId={student?.id} onSelect={openProfile} onRemoved={()=>{setLoadedStudents(current=>current.filter(item=>item.id!==student?.id));setActiveStudent(0);setProfileOpen(false)}}/>
      </aside>
    </>}

    {liveExamOpen&&<div className="fixed inset-0 z-[60] overflow-y-auto bg-bg p-4 sm:p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex justify-end"><button onClick={()=>setLiveExamOpen(false)} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-bold text-ink hover:bg-surface-2"><X size={14}/>Đóng phòng thi</button></div>
        <CncMillingLiveMonitor/>
      </div>
    </div>}
  </div>;
}

// Môn chưa có lớp nào thì tab Danh sách lớp phải tự mở được form tạo lớp,
// nếu không admin không có đường nào tạo lớp đầu tiên (form nằm trong CourseRosterPanel).
function NoCourseYet({ subjectLabel, hasCourses, isAdmin, subjectCode, onCourseCreated }: {
  subjectLabel: string; hasCourses: boolean; isAdmin: boolean; subjectCode: string; onCourseCreated: () => void;
}) {
  return <section className="rounded-2xl border border-dashed border-line bg-panel p-6">
    <p className="text-sm font-bold text-ink">{hasCourses ? `Chọn lớp môn ${subjectLabel} ở bộ chọn phía trên để nhập danh sách.` : `Môn ${subjectLabel} chưa có lớp nào.`}</p>
    <p className="mt-1 text-sm text-slate-500">{isAdmin ? "Tạo lớp học phần mới ngay bên dưới, sau đó chọn lớp vừa tạo ở bộ chọn phía trên để nhập danh sách từ file Excel." : "Nhờ quản trị viên mở lớp học phần cho môn này trước khi nhập danh sách."}</p>
    {isAdmin && <CreateCourseForm subjectCode={subjectCode} defaultOpen onCreated={onCourseCreated} />}
  </section>;
}

function CurriculumPending({ subjectLabel }: { subjectLabel: string }) {
  return <div className="rounded-2xl border border-dashed border-line bg-panel p-10 text-center">
    <Construction size={28} className="mx-auto text-amber-300" />
    <p className="mt-3 text-sm font-bold text-ink">Nội dung cho môn {subjectLabel} đang được xây dựng</p>
    <p className="mt-1 text-sm text-slate-500">Tab này cần dữ liệu chương trình học (bài giảng, năng lực, thang điểm) riêng cho môn. Trong lúc chờ, hãy dùng tab Điểm danh để theo dõi lớp.</p>
  </div>;
}
