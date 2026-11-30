-- Quy chế trợ giảng Phần B (thầy chốt 30/10 + 22/11/2026), áp MỌI trợ giảng từ tháng 11/2026:
-- đơn giá theo giờ đã duyệt tích luỹ (chỉ cộng giờ của tháng >=70 điểm; không hạ đơn giá đang hưởng; thầy nhập tay đơn giá thì dùng đơn giá đó),
-- bậc Tập sự (<180h) phụ đạo KHÔNG nhân hệ số, thưởng tháng +50k (>=70) / +100k (>=85), thưởng mốc 360h (+300k) / 1.080h (+500k).
-- Chưa tính: tập huấn 2h và giờ chuẩn bị (chưa có dữ liệu phiếu) — thầy cộng tay ở ghi chú nếu có.
-- Tháng đã chốt trả snapshot nên không đổi. Tháng 10/2026 giữ nguyên.
-- Rollback: chạy lại hàm trong 20261030230000_ta_he_so_1_15_1_3_1_5.sql.
create or replace function public.ta_monthly_policy(p_assistant_id uuid,p_month date) returns jsonb
language plpgsql stable security definer set search_path=public as $$
declare
 m date:=date_trunc('month',p_month)::date;
 r public.ta_month_reviews%rowtype;
 a public.ta_assistants%rowtype;
 x record; result jsonb; missing text[]:='{}';
 cum numeric:=0; cm date; mr jsonb; tiers numeric; pb boolean:=m>=date '2026-11-01'; bonus_m numeric:=0; bonus_k numeric:=0; month_h numeric;
 ts numeric; ps numeric; hs numeric; ats numeric; obs numeric; total numeric; rate numeric; factor numeric;
 tf12 numeric:=case when m>=date '2026-11-01' then 1.15 else 1.1 end;
 tf34 numeric:=case when m>=date '2026-11-01' then 1.3 else 1.2 end;
 tc numeric:=case when m>=date '2026-11-01' then 1.5 else 1.6 end;
begin
 if not public.is_admin() and p_assistant_id is distinct from public.ta_current_assistant_id() then raise exception 'Không có quyền xem trợ giảng này'; end if;
 if m<date '2026-10-01' then raise exception 'Dùng bảng lịch sử cho tháng trước 10/2026'; end if;
 select * into a from public.ta_assistants where id=p_assistant_id;
 if not found then raise exception 'Không tìm thấy trợ giảng'; end if;
 select * into r from public.ta_month_reviews where assistant_id=p_assistant_id and month=m;
 if r.closed_at is not null and r.snapshot is not null then return r.snapshot||jsonb_build_object('closed_at',r.closed_at); end if;
 select coalesce(r.hourly_rate,a.retained_rate,(select base_rate from public.ta_rates where tier=a.tier and effective_from<=m order by effective_from desc limit 1)) into rate;
 if pb then
  select coalesce(sum(hours),0) into cum from public.ta_sessions where assistant_id=p_assistant_id and status='approved' and work_date<date '2026-10-01';
  cm:=date '2026-10-01';
  while cm<m loop
   mr:=public.ta_monthly_policy(p_assistant_id,cm);
   if coalesce((mr->>'total_score')::numeric,0)>=70 then
    cum:=cum+coalesce((mr->>'class_hours')::numeric,0)+coalesce((mr->>'teaching_hours')::numeric,0)+coalesce((mr->>'tutoring_hours')::numeric,0);
   end if;
   cm:=(cm+interval '1 month')::date;
  end loop;
  tiers:=case when cum>=1080 then 65000 when cum>=720 then 60000 when cum>=360 then 55000 when cum>=180 then 50000 when cum>=120 then 45000 when cum>=60 then 40000 else 35000 end;
  if r.hourly_rate is null then rate:=greatest(coalesce(rate,0),tiers); end if;
 end if;
 with s as(select * from public.ta_sessions where assistant_id=p_assistant_id and work_date>=m and work_date<m+interval '1 month'),
 approved as(select * from s where status='approved')
 select
  count(*) filter(where session_type='lop') as class_count,
  count(*) filter(where session_type='phudao') as tutoring_count,
  (select count(*) from s where status='submitted') as pending_count,
  coalesce(avg(least(1,greatest(0,student_touches)/12.0)) filter(where session_type='lop' and policy->>'attendance' not in ('excused_absence','unexcused_absence')),0)*30 as touch_points,
  avg(case when coalesce((policy->>'prepared')::boolean,false) and coalesce((policy->>'asked_each')::boolean,false)
   and not exists(select 1 from jsonb_array_elements(coalesce(policy->'followups','[]')) f where nullif(trim(f->>'lesson'),'') is null or nullif(trim(f->>'difficulty'),'') is null)
   then case when coalesce(public.ta_tutoring_pass_ratio(approved.id),0) >= 0.6 then 25.0
             when coalesce(public.ta_tutoring_pass_ratio(approved.id),0) >= 0.4 then 12.5
             else 0 end
   else 0 end) filter(where session_type='phudao') as tutoring_points,
  coalesce(avg(case when coalesce((policy->>'homework_checked')::boolean,false) then 20.0 else 0 end) filter(where session_type='lop' and policy->>'attendance' not in ('excused_absence','unexcused_absence')),0) as homework_points,
  coalesce(avg(case when policy->>'attendance'='on_time' then 15.0 else 0 end) filter(where session_type='lop' and policy->>'attendance'<>'excused_absence'),0) as attendance_points,
  coalesce(sum(hours-coalesce((policy->>'teaching_minutes')::numeric,0)/60) filter(where session_type='lop' and policy->>'attendance' not in ('excused_absence','unexcused_absence')),0) as class_hours,
  coalesce(sum(coalesce((policy->>'teaching_minutes')::numeric,0)/60) filter(where session_type='lop' and policy->>'attendance' not in ('excused_absence','unexcused_absence')),0) as teaching_hours,
  coalesce(sum(hours*case when pb and cum<180 then 1 when cardinality(phudao_students)<=2 then tf12 else tf34 end) filter(where session_type='phudao'),0) as tutoring_weighted_hours,
  coalesce(sum(hours) filter(where session_type='phudao'),0) as tutoring_hours,
  coalesce(sum(papers_graded) filter(where session_type='chambai'),0) as papers
 into x from approved;
 ts:=coalesce((r.scores->>'touches')::numeric,x.touch_points);
 ps:=coalesce((r.scores->>'phudao')::numeric,x.tutoring_points);
 hs:=coalesce((r.scores->>'homework')::numeric,x.homework_points);
 ats:=coalesce((r.scores->>'attendance')::numeric,x.attendance_points);
 obs:=coalesce((r.scores->>'observation')::numeric,10);
 if ps is null then missing:=array_append(missing,'Thầy nhập điểm phụ đạo (tháng không có buổi phụ đạo)'); end if;
 if rate is null or rate<=0 then missing:=array_append(missing,'Thầy nhập đơn giá giờ'); end if;
 if x.pending_count>0 then missing:=array_append(missing,'Còn buổi chờ duyệt'); end if;
 total:=round(ts,2)+round(ps,2)+round(hs,2)+round(ats,2)+obs;
 factor:=case when m=date '2026-10-01' then 1.0 when total is null then null when total>=70 then 1.0 else 0.9 end;
 month_h:=x.class_hours+x.teaching_hours+x.tutoring_hours;
 if pb and total is not null and total>=70 then
  bonus_m:=case when total>=85 then 100000 else 50000 end;
  if cum<360 and cum+month_h>=360 then bonus_k:=bonus_k+300000; end if;
  if cum<1080 and cum+month_h>=1080 then bonus_k:=bonus_k+500000; end if;
 end if;
 result:=jsonb_build_object('assistant_id',p_assistant_id,'month',m,'closed_at',null,'note',coalesce(r.note,''),'overrides',coalesce(r.scores,'{}'),
  'class_count',x.class_count,'tutoring_count',x.tutoring_count,'pending_count',x.pending_count,
  'touches',round(ts,2),'phudao',round(ps,2),'homework',round(hs,2),'attendance',round(ats,2),'observation',obs,'total_score',round(total,2),
  'hourly_rate',rate,'class_factor',factor,'class_hours',x.class_hours,'teaching_hours',x.teaching_hours,'tutoring_hours',x.tutoring_hours,
  'tutoring_weighted_hours',x.tutoring_weighted_hours,'papers',x.papers,
  'class_pay',round(x.class_hours*rate*factor),'teaching_pay',round(x.teaching_hours*rate*tc),'tutoring_pay',round(x.tutoring_weighted_hours*rate),
  'grading_pay',x.papers*1500,'total_pay',round(x.class_hours*rate*factor)+round(x.teaching_hours*rate*tc)+round(x.tutoring_weighted_hours*rate)+x.papers*1500+bonus_m+bonus_k,
  'part_b',pb,'cum_hours',case when pb then cum else null end,'bonus_month',bonus_m,'bonus_milestone',bonus_k,
  'missing',to_jsonb(missing),'trial',m=date '2026-10-01');
 return result;
end; $$;
revoke all on function public.ta_monthly_policy(uuid,date) from public,anon;
grant execute on function public.ta_monthly_policy(uuid,date) to authenticated;
