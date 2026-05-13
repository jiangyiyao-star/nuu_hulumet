/*
================================================================================
肛瘘 AI 辅助诊断系统 — SQL Server 数据库初始化脚本
================================================================================
依据当前 frontend 界面（首页病例、诊断工作台、手术规划、诊断报告、培训仿真）
推断的业务表结构。适用于 SQL Server 2012+（与你的 SSMS 11.0.3128 兼容）。

使用方式：
  1. 在 SSMS 中「文件」→「打开」→ 选择本文件。
  2. 确认服务器连接后，整批执行（F5）。若库名冲突，请先修改下方 @DbName。

注意：若数据库已存在，脚本会跳过 create database，仅建表（表不存在时才创建）。
================================================================================
*/

set nocount on;
set ansi_nulls on;
set quoted_identifier on;

declare @DbName sysname = n'FistulaAI_Hulumed';

if db_id(@DbName) is null
begin
    declare @sql nvarchar(400) = n'create database [' + @DbName + n'] collate Chinese_PRC_CI_AS';
    exec sp_executesql @sql;
    print n'已创建数据库: ' + @DbName;
end
else
    print n'数据库已存在，跳过创建: ' + @DbName;
go

use [FistulaAI_Hulumed];
go

/* ========== 一、患者 ========== */
if object_id(n'dbo.Patient', n'u') is null
begin
    create table dbo.Patient (
        PatientId       bigint identity(1,1) not null constraint pk_Patient primary key,
        Pseudonym       nvarchar(50) not null,              /* 界面脱敏姓名，如 张XX */
        Gender          nvarchar(10) null,                   /* 男 / 女 */
        AgeYears        int null,
        IdCardMasked    nvarchar(32) null,                   /* 可选：脱敏证件 */
        CreatedAt       datetime2(0) not null constraint df_Patient_CreatedAt default (sysutcdatetime()),
        Remark          nvarchar(500) null
    );
    create index ix_Patient_CreatedAt on dbo.Patient (CreatedAt desc);
end
go

/* ========== 二、系统用户（医生工作站 / 培训进度） ========== */
if object_id(n'dbo.AppUser', n'u') is null
begin
    create table dbo.AppUser (
        UserId          bigint identity(1,1) not null constraint pk_AppUser primary key,
        LoginName       nvarchar(100) not null,
        DisplayName     nvarchar(100) null,
        RoleCode        nvarchar(32) null,                   /* doctor / admin */
        IsActive        bit not null constraint df_AppUser_IsActive default (1),
        CreatedAt       datetime2(0) not null constraint df_AppUser_CreatedAt default (sysutcdatetime()),
        constraint uq_AppUser_LoginName unique (LoginName)
    );
end
go

/* ========== 三、病例（首页「最近病例」、各页标题病例号） ========== */
if object_id(n'dbo.MedicalCase', n'u') is null
begin
    create table dbo.MedicalCase (
        CaseId          bigint identity(1,1) not null constraint pk_MedicalCase primary key,
        CaseNumber      nvarchar(32) not null,                /* AF-2026-0427 */
        PatientId       bigint not null,
        StatusCode      nvarchar(32) not null,                 /* completed / processing / pending_review */
        DiagnosisSummary nvarchar(200) null,                   /* 经括约肌型 / 中度 */
        ExamDate        date null,
        UploadedAt      datetime2(0) null,
        UpdatedAt       datetime2(0) not null constraint df_MedicalCase_UpdatedAt default (sysutcdatetime()),
        AssignedUserId  bigint null,
        constraint fk_MedicalCase_Patient foreign key (PatientId) references dbo.Patient (PatientId),
        constraint fk_MedicalCase_AppUser foreign key (AssignedUserId) references dbo.AppUser (UserId),
        constraint uq_MedicalCase_CaseNumber unique (CaseNumber)
    );
    create index ix_MedicalCase_Status on dbo.MedicalCase (StatusCode, UploadedAt desc);
    create index ix_MedicalCase_Patient on dbo.MedicalCase (PatientId);
end
go

/* ========== 四、影像检查 / DICOM（诊断页 MRI 信息、上传入口） ========== */
if object_id(n'dbo.ImagingStudy', n'u') is null
begin
    create table dbo.ImagingStudy (
        StudyId         bigint identity(1,1) not null constraint pk_ImagingStudy primary key,
        CaseId          bigint not null,
        Modality        nvarchar(20) not null constraint df_ImagingStudy_Modality default (n'MRI'),
        SequenceType    nvarchar(80) null,                    /* T2-weighted */
        MatrixSize      nvarchar(32) null,                    /* 512 × 512 */
        SliceCount      int null,                               /* 80 */
        SliceSpacingMm  decimal(8,2) null,                    /* 2.0 */
        CurrentSliceIndex int null,                           /* 当前浏览层，如 42 */
        StoragePath     nvarchar(1000) null,                   /* DICOM 目录或对象存储键 */
        UploadBatchId   nvarchar(64) null,
        CreatedAt       datetime2(0) not null constraint df_ImagingStudy_CreatedAt default (sysutcdatetime()),
        constraint fk_ImagingStudy_Case foreign key (CaseId) references dbo.MedicalCase (CaseId)
    );
    create index ix_ImagingStudy_Case on dbo.ImagingStudy (CaseId);
end
go

/* ========== 五、分割任务（首页 Dice、系统状态 nnU-Net） ========== */
if object_id(n'dbo.SegmentationRun', n'u') is null
begin
    create table dbo.SegmentationRun (
        RunId           bigint identity(1,1) not null constraint pk_SegmentationRun primary key,
        StudyId         bigint not null,
        EngineCode      nvarchar(64) not null,                  /* nnunet / hulumed */
        ModelVersion    nvarchar(64) null,
        DiceOverall     decimal(6,4) null,                     /* 0.82 */
        InferenceMs     int null,
        GpuMemoryMb     int null,
        QueuePosition     int null,
        StatusCode      nvarchar(32) not null,                 /* success / running / failed */
        StartedAt       datetime2(0) null,
        FinishedAt      datetime2(0) null,
        constraint fk_SegmentationRun_Study foreign key (StudyId) references dbo.ImagingStudy (StudyId)
    );
    create index ix_SegmentationRun_Study on dbo.SegmentationRun (StudyId, FinishedAt desc);
end
go

/* ========== 六、AI 诊断结果（诊断页 / 报告页核心字段） ========== */
if object_id(n'dbo.DiagnosisResult', n'u') is null
begin
    create table dbo.DiagnosisResult (
        DiagnosisId     bigint identity(1,1) not null constraint pk_DiagnosisResult primary key,
        CaseId          bigint not null,
        StudyId         bigint null,
        AiModelName     nvarchar(100) null,                    /* Hulu-Med 7B 等 */
        AiModelVersion  nvarchar(64) null,
        ParksTypeName   nvarchar(120) null,                     /* 经括约肌型 */
        ParksTypeCode   nvarchar(64) null,                      /* Trans-sphincteric */
        SeverityScore   int null,                               /* 0-100 */
        SeverityLabel   nvarchar(20) null,                       /* 轻度/中度/重度 */
        FistulaLengthCm decimal(8,2) null,
        FistulaCourse   nvarchar(200) null,
        InternalOpeningClock nvarchar(50) null,                /* 6点位 */
        InternalOpeningDepthCm decimal(8,2) null,
        AbscessVolumeMl decimal(10,2) null,
        AbscessLocation nvarchar(100) null,
        InferenceSeconds decimal(9,2) null,
        AnnotationJson  nvarchar(max) null,                    /* 标注坐标等扩展 JSON */
        CreatedAt       datetime2(0) not null constraint df_DiagnosisResult_CreatedAt default (sysutcdatetime()),
        constraint fk_DiagnosisResult_Case foreign key (CaseId) references dbo.MedicalCase (CaseId),
        constraint fk_DiagnosisResult_Study foreign key (StudyId) references dbo.ImagingStudy (StudyId)
    );
    create index ix_DiagnosisResult_Case on dbo.DiagnosisResult (CaseId, CreatedAt desc);
end
go

/* ========== 七、术中关键提示（诊断页列表） ========== */
if object_id(n'dbo.DiagnosisWarning', n'u') is null
begin
    create table dbo.DiagnosisWarning (
        WarningId       bigint identity(1,1) not null constraint pk_DiagnosisWarning primary key,
        DiagnosisId     bigint not null,
        SortOrder       int not null constraint df_DiagnosisWarning_Sort default (0),
        WarningText     nvarchar(500) not null,
        constraint fk_DiagnosisWarning_Diagnosis foreign key (DiagnosisId) references dbo.DiagnosisResult (DiagnosisId) on delete cascade
    );
    create index ix_DiagnosisWarning_Diagnosis on dbo.DiagnosisWarning (DiagnosisId, SortOrder);
end
go

/* ========== 八、手术方案建议（诊断页卡片：推荐/备选） ========== */
if object_id(n'dbo.SurgeryRecommendation', n'u') is null
begin
    create table dbo.SurgeryRecommendation (
        RecommendationId bigint identity(1,1) not null constraint pk_SurgeryRecommendation primary key,
        DiagnosisId      bigint not null,
        OptionType       nvarchar(20) not null,                 /* recommended / alternative */
        SortOrder        int not null constraint df_SurgeryRecommendation_Sort default (0),
        ProcedureName    nvarchar(120) not null,
        Description      nvarchar(1000) null,
        SphincterRisk    nvarchar(80) null,
        RecurrenceRisk   nvarchar(80) null,
        constraint fk_SurgeryRecommendation_Diagnosis foreign key (DiagnosisId) references dbo.DiagnosisResult (DiagnosisId) on delete cascade
    );
    create index ix_SurgeryRecommendation_Diagnosis on dbo.SurgeryRecommendation (DiagnosisId, SortOrder);
end
go

/* ========== 九、手术规划方案（手术页路径 A/B/C） ========== */
if object_id(n'dbo.SurgeryPlan', n'u') is null
begin
    create table dbo.SurgeryPlan (
        PlanId          bigint identity(1,1) not null constraint pk_SurgeryPlan primary key,
        CaseId          bigint not null,
        PathCode        nchar(1) not null,                       /* A B C */
        PlanTitle       nvarchar(200) not null,
        Summary         nvarchar(max) null,
        IsSelected      bit not null constraint df_SurgeryPlan_IsSelected default (0),
        CreatedAt       datetime2(0) not null constraint df_SurgeryPlan_CreatedAt default (sysutcdatetime()),
        constraint fk_SurgeryPlan_Case foreign key (CaseId) references dbo.MedicalCase (CaseId),
        constraint uq_SurgeryPlan_CasePath unique (CaseId, PathCode)
    );
    create index ix_SurgeryPlan_Case on dbo.SurgeryPlan (CaseId);
end
go

if object_id(n'dbo.SurgeryPlanStep', n'u') is null
begin
    create table dbo.SurgeryPlanStep (
        StepId          bigint identity(1,1) not null constraint pk_SurgeryPlanStep primary key,
        PlanId          bigint not null,
        StepNumber      int not null,
        StepTitle       nvarchar(200) not null,
        StepDescription nvarchar(max) null,
        constraint fk_SurgeryPlanStep_Plan foreign key (PlanId) references dbo.SurgeryPlan (PlanId) on delete cascade
    );
    create index ix_SurgeryPlanStep_Plan on dbo.SurgeryPlanStep (PlanId, StepNumber);
end
go

if object_id(n'dbo.SurgeryPlanRisk', n'u') is null
begin
    create table dbo.SurgeryPlanRisk (
        RiskId          bigint identity(1,1) not null constraint pk_SurgeryPlanRisk primary key,
        PlanId          bigint not null,
        RiskKey         nvarchar(64) not null,                   /* sphincter_damage / recurrence / infection / healing */
        RiskPercent     int null,
        RiskLevel       nvarchar(20) null,                      /* low / medium / high */
        DisplayLabel    nvarchar(120) null,                     /* 括约肌损伤风险 */
        DisplayValue    nvarchar(120) null,                     /* 低 (15%) */
        constraint fk_SurgeryPlanRisk_Plan foreign key (PlanId) references dbo.SurgeryPlan (PlanId) on delete cascade
    );
    create index ix_SurgeryPlanRisk_Plan on dbo.SurgeryPlanRisk (PlanId);
end
go

/* ========== 十、方案对比行（手术页对比表；也可后续改为视图） ========== */
if object_id(n'dbo.SurgeryPlanComparisonRow', n'u') is null
begin
    create table dbo.SurgeryPlanComparisonRow (
        RowId           bigint identity(1,1) not null constraint pk_SurgeryPlanComparisonRow primary key,
        CaseId          bigint not null,
        MetricKey       nvarchar(64) not null,                   /* procedure / sphincter / recurrence_rate / suitability / healing_weeks */
        SortOrder       int not null default (0),
        ValuePathA      nvarchar(200) null,
        ValuePathB      nvarchar(200) null,
        ValuePathC      nvarchar(200) null,
        HighlightPath   nchar(1) null,                           /* A/B/C 高亮列 */
        constraint fk_SurgeryPlanComparisonRow_Case foreign key (CaseId) references dbo.MedicalCase (CaseId)
    );
    create index ix_SurgeryPlanComparisonRow_Case on dbo.SurgeryPlanComparisonRow (CaseId, SortOrder);
end
go

/* ========== 十一、预后预测（手术页条形图） ========== */
if object_id(n'dbo.SurgeryPrognosisMetric', n'u') is null
begin
    create table dbo.SurgeryPrognosisMetric (
        MetricId        bigint identity(1,1) not null constraint pk_SurgeryPrognosisMetric primary key,
        PlanId          bigint not null,
        MetricKey       nvarchar(64) not null,                   /* healing_success / function_preservation / satisfaction */
        MetricLabel     nvarchar(120) not null,
        PercentValue    int not null,
        constraint fk_SurgeryPrognosisMetric_Plan foreign key (PlanId) references dbo.SurgeryPlan (PlanId) on delete cascade
    );
end
go

/* ========== 十二、诊断报告（报告页元数据与导出） ========== */
if object_id(n'dbo.Report', n'u') is null
begin
    create table dbo.Report (
        ReportId        bigint identity(1,1) not null constraint pk_Report primary key,
        CaseId          bigint not null,
        ReportNumber    nvarchar(48) not null,                   /* AF-2026-0427-RPT */
        GeneratedAt     datetime2(0) not null constraint df_Report_GeneratedAt default (sysutcdatetime()),
        PdfPath         nvarchar(1000) null,
        WordPath        nvarchar(1000) null,
        AiModelNote     nvarchar(200) null,                      /* nnU-Net v2.1 | Hulu-Med 7B */
        ProcessingSeconds decimal(9,2) null,
        StatusCode      nvarchar(32) not null constraint df_Report_Status default (n'draft'),
        constraint fk_Report_Case foreign key (CaseId) references dbo.MedicalCase (CaseId),
        constraint uq_Report_ReportNumber unique (ReportNumber)
    );
    create index ix_Report_Case on dbo.Report (CaseId, GeneratedAt desc);
end
go

/* ========== 十三、报告签字（报告页 06 节） ========== */
if object_id(n'dbo.ReportSignature', n'u') is null
begin
    create table dbo.ReportSignature (
        SignatureId     bigint identity(1,1) not null constraint pk_ReportSignature primary key,
        ReportId       bigint not null,
        RoleName        nvarchar(80) not null,                   /* 影像科医生 / 肛肠科医生 */
        SignedByUserId  bigint null,
        SignedAt        datetime2(0) null,
        SignatureImagePath nvarchar(1000) null,
        constraint fk_ReportSignature_Report foreign key (ReportId) references dbo.Report (ReportId) on delete cascade,
        constraint fk_ReportSignature_User foreign key (SignedByUserId) references dbo.AppUser (UserId)
    );
end
go

/* ========== 十四、培训课程（培训页课程卡片） ========== */
if object_id(n'dbo.TrainingCourse', n'u') is null
begin
    create table dbo.TrainingCourse (
        CourseId        bigint identity(1,1) not null constraint pk_TrainingCourse primary key,
        CourseCode      nvarchar(64) not null,
        Title           nvarchar(200) not null,
        Description     nvarchar(max) null,
        LevelCode       nvarchar(20) not null,                   /* basic / intermediate / advanced */
        DurationMinutes int null,
        LessonCount     int null,
        SortOrder       int not null default (0),
        RequiresLevel   nvarchar(20) null,                       /* 解锁依赖，如 intermediate */
        IsActive        bit not null constraint df_TrainingCourse_IsActive default (1),
        constraint uq_TrainingCourse_Code unique (CourseCode)
    );
end
go

/* ========== 十五、用户课程进度 ========== */
if object_id(n'dbo.UserCourseProgress', n'u') is null
begin
    create table dbo.UserCourseProgress (
        ProgressId      bigint identity(1,1) not null constraint pk_UserCourseProgress primary key,
        UserId          bigint not null,
        CourseId        bigint not null,
        ProgressPercent int not null constraint df_UserCourseProgress_Pct default (0),
        StatusCode      nvarchar(32) not null,                    /* not_started / in_progress / completed / locked */
        UpdatedAt       datetime2(0) not null constraint df_UserCourseProgress_UpdatedAt default (sysutcdatetime()),
        constraint fk_UCP_User foreign key (UserId) references dbo.AppUser (UserId),
        constraint fk_UCP_Course foreign key (CourseId) references dbo.TrainingCourse (CourseId),
        constraint uq_UserCourseProgress unique (UserId, CourseId)
    );
end
go

/* ========== 十六、学习记录（培训页「最近学习记录」） ========== */
if object_id(n'dbo.LearningHistory', n'u') is null
begin
    create table dbo.LearningHistory (
        HistoryId       bigint identity(1,1) not null constraint pk_LearningHistory primary key,
        UserId          bigint not null,
        CourseId        bigint null,
        ActivityText    nvarchar(300) not null,
        Score           int null,
        OccurredAt      datetime2(0) not null constraint df_LearningHistory_OccurredAt default (sysutcdatetime()),
        constraint fk_LearningHistory_User foreign key (UserId) references dbo.AppUser (UserId),
        constraint fk_LearningHistory_Course foreign key (CourseId) references dbo.TrainingCourse (CourseId)
    );
    create index ix_LearningHistory_User on dbo.LearningHistory (UserId, OccurredAt desc);
end
go

/* ========== 十七、系统引擎状态（首页系统状态面板） ========== */
if object_id(n'dbo.SystemEngineStatus', n'u') is null
begin
    create table dbo.SystemEngineStatus (
        EngineId        int identity(1,1) not null constraint pk_SystemEngineStatus primary key,
        EngineCode      nvarchar(64) not null,
        DisplayName     nvarchar(120) not null,
        StatusText      nvarchar(120) not null,
        DetailJson      nvarchar(500) null,                      /* GPU 占用、队列长度等 */
        LastHeartbeat   datetime2(0) not null constraint df_SystemEngineStatus_Heartbeat default (sysutcdatetime()),
        constraint uq_SystemEngineStatus_Code unique (EngineCode)
    );
end
go

/* ========== 十八、首页统计快照（可选：按日聚合，也可由查询实时算） ========== */
if object_id(n'dbo.DashboardDailyStat', n'u') is null
begin
    create table dbo.DashboardDailyStat (
        StatId          bigint identity(1,1) not null constraint pk_DashboardDailyStat primary key,
        StatDate        date not null,
        CasesProcessed  int not null default (0),
        AvgDice         decimal(6,4) null,
        AvgInferenceSec decimal(9,2) null,
        AccuracyPercent decimal(6,3) null,
        constraint uq_DashboardDailyStat_Date unique (StatDate)
    );
end
go

/* ================================================================================
   示例数据（与前端演示文案一致，便于联调）
   ================================================================================ */
if not exists (select 1 from dbo.AppUser where LoginName = n'doctor01')
    insert into dbo.AppUser (LoginName, DisplayName, RoleCode) values (n'doctor01', N'医生工作站', N'doctor');

declare @User bigint = (select top 1 UserId from dbo.AppUser where LoginName = n'doctor01');

if not exists (select 1 from dbo.Patient where Pseudonym = N'张XX')
begin
    insert into dbo.Patient (Pseudonym, Gender, AgeYears) values (N'张XX', N'男', 45);
    insert into dbo.Patient (Pseudonym, Gender, AgeYears) values (N'李XX', N'女', 38);
    insert into dbo.Patient (Pseudonym, Gender, AgeYears) values (N'王XX', N'男', 52);
    insert into dbo.Patient (Pseudonym, Gender, AgeYears) values (N'赵XX', N'男', 61);
end

declare @P1 bigint = (select PatientId from dbo.Patient where Pseudonym = N'张XX');
declare @P2 bigint = (select PatientId from dbo.Patient where Pseudonym = N'李XX');
declare @P3 bigint = (select PatientId from dbo.Patient where Pseudonym = N'王XX');
declare @P4 bigint = (select PatientId from dbo.Patient where Pseudonym = N'赵XX');

if not exists (select 1 from dbo.MedicalCase where CaseNumber = N'AF-2026-0427')
begin
    insert into dbo.MedicalCase (CaseNumber, PatientId, StatusCode, DiagnosisSummary, ExamDate, UploadedAt, AssignedUserId)
    values
    (N'AF-2026-0427', @P1, N'completed', N'经括约肌型 / 中度', '2026-05-09', '2026-05-09T09:32:00', @User),
    (N'AF-2026-0426', @P2, N'completed', N'括约肌间型 / 轻度', '2026-05-09', '2026-05-09T08:15:00', @User),
    (N'AF-2026-0425', @P3, N'processing', null, '2026-05-09', '2026-05-09T07:48:00', @User),
    (N'AF-2026-0424', @P4, N'pending_review', N'高位复杂性 / 重度', '2026-05-08', '2026-05-08T16:20:00', @User);
end

declare @Case bigint = (select CaseId from dbo.MedicalCase where CaseNumber = N'AF-2026-0427');

if @Case is not null and not exists (select 1 from dbo.ImagingStudy where CaseId = @Case)
begin
    insert into dbo.ImagingStudy (CaseId, Modality, SequenceType, MatrixSize, SliceCount, SliceSpacingMm, CurrentSliceIndex, StoragePath)
    values (@Case, N'MRI', N'T2-weighted', N'512 × 512', 80, 2.0, 42, N'\\storage\dicom\AF-2026-0427\');

    declare @Study bigint = scope_identity();

    insert into dbo.SegmentationRun (StudyId, EngineCode, ModelVersion, DiceOverall, InferenceMs, GpuMemoryMb, QueuePosition, StatusCode, StartedAt, FinishedAt)
    values (@Study, N'nnunet', N'v2.1', 0.8200, 8200, 12400, 2, N'success', dateadd(second, -10, sysutcdatetime()), sysutcdatetime());

    insert into dbo.DiagnosisResult (CaseId, StudyId, AiModelName, AiModelVersion, ParksTypeName, ParksTypeCode, SeverityScore, SeverityLabel,
        FistulaLengthCm, FistulaCourse, InternalOpeningClock, InternalOpeningDepthCm, AbscessVolumeMl, AbscessLocation, InferenceSeconds)
    values (@Case, @Study, N'Hulu-Med', N'7B', N'经括约肌型 (Trans-sphincteric)', N'Trans-sphincteric', 60, N'中度',
        3.8, N'后外侧 → 上方', N'齿状线后方 6点位', 4.2, 12.5, N'坐骨肛门窝', 8.2);

    declare @Dx bigint = scope_identity();

    insert into dbo.DiagnosisWarning (DiagnosisId, SortOrder, WarningText) values
    (@Dx, 1, N'内口位于6点位，术中需仔细探查确认'),
    (@Dx, 2, N'脓腔较大，建议先行引流再处理瘘管'),
    (@Dx, 3, N'瘘管走向后外侧，注意保护周围血管');

    insert into dbo.SurgeryRecommendation (DiagnosisId, OptionType, SortOrder, ProcedureName, Description, SphincterRisk, RecurrenceRisk) values
    (@Dx, N'recommended', 1, N'改良挂线引流术', N'保留括约肌功能，适合经括约肌型瘘管', N'低', N'中等'),
    (@Dx, N'alternative', 2, N'推移瓣修补术', N'适用于高位内口，需良好血供', N'极低', N'较高'),
    (@Dx, N'alternative', 3, N'LIFT术', N'括约肌间瘘管结扎，微创选择', N'无', N'中等');

    insert into dbo.SurgeryPlan (CaseId, PathCode, PlanTitle, Summary, IsSelected) values
    (@Case, N'A', N'路径 A - 改良挂线引流术', N'适用于经括约肌型肛瘘，保留括约肌功能的同时处理瘘管。', 1),
    (@Case, N'B', N'路径 B - 推移瓣修补术', N'备选方案说明…', 0),
    (@Case, N'C', N'路径 C - LIFT术', N'备选方案说明…', 0);

    declare @PlanA bigint = (select PlanId from dbo.SurgeryPlan where CaseId = @Case and PathCode = N'A');

    insert into dbo.SurgeryPlanStep (PlanId, StepNumber, StepTitle, StepDescription) values
    (@PlanA, 1, N'定位内口', N'根据MRI定位，在齿状线后方6点位确认内口位置'),
    (@PlanA, 2, N'探查瘘管', N'沿瘘管走向探查，确认后外侧走向及脓腔位置'),
    (@PlanA, 3, N'放置挂线', N'将橡皮筋穿过瘘管，适度收紧，保留括约肌'),
    (@PlanA, 4, N'引流脓腔', N'对坐骨肛门窝脓腔进行引流处理'),
    (@PlanA, 5, N'术后管理', N'定期换药，逐渐收紧挂线，促进瘘管愈合');

    insert into dbo.SurgeryPlanRisk (PlanId, RiskKey, RiskPercent, RiskLevel, DisplayLabel, DisplayValue) values
    (@PlanA, N'sphincter_damage', 15, N'low', N'括约肌损伤风险', N'低 (15%)'),
    (@PlanA, N'recurrence', 35, N'medium', N'复发风险', N'中等 (35%)'),
    (@PlanA, N'infection', 10, N'low', N'感染风险', N'低 (10%)'),
    (@PlanA, N'healing', 25, N'medium', N'愈合时间', N'中等 (4-6周)');

    insert into dbo.SurgeryPlanComparisonRow (CaseId, MetricKey, SortOrder, ValuePathA, ValuePathB, ValuePathC, HighlightPath) values
    (@Case, N'procedure', 1, N'挂线引流', N'推移瓣', N'LIFT术', N'A'),
    (@Case, N'sphincter', 2, N'低', N'极低', N'无', N'A'),
    (@Case, N'recurrence_rate', 3, N'35%', N'40%', N'30%', N'A'),
    (@Case, N'suitability', 4, N'最适合', N'适合', N'一般', N'A'),
    (@Case, N'healing_weeks', 5, N'4-6周', N'3-4周', N'2-3周', N'A');

    insert into dbo.SurgeryPrognosisMetric (PlanId, MetricKey, MetricLabel, PercentValue) values
    (@PlanA, N'healing_success', N'愈合成功率', 85),
    (@PlanA, N'function_preservation', N'功能保留率', 92),
    (@PlanA, N'satisfaction', N'满意度预测', 88);

    if not exists (select 1 from dbo.Report where ReportNumber = N'AF-2026-0427-RPT')
        insert into dbo.Report (CaseId, ReportNumber, AiModelNote, ProcessingSeconds, StatusCode)
        values (@Case, N'AF-2026-0427-RPT', N'nnU-Net v2.1 | Hulu-Med 7B', 8.2, N'final');
end

/* 培训课程种子 */
if not exists (select 1 from dbo.TrainingCourse where CourseCode = N'BASIC_ANATOMY')
begin
    insert into dbo.TrainingCourse (CourseCode, Title, Description, LevelCode, DurationMinutes, LessonCount, SortOrder, RequiresLevel) values
    (N'BASIC_ANATOMY', N'肛瘘基础知识', N'了解肛瘘的解剖结构、分类标准、临床表现', N'basic', 120, 6, 1, null),
    (N'BASIC_MRI', N'MRI影像解读', N'学习肛瘘MRI影像的特征识别与判读技巧', N'basic', 180, 8, 2, null),
    (N'MID_SETON', N'挂线引流术实操', N'VR模拟挂线引流术的操作步骤与技巧训练', N'intermediate', 240, 10, 3, null),
    (N'MID_FLAP', N'推移瓣修补术实操', N'学习推移瓣技术的VR模拟训练', N'intermediate', 180, 8, 4, null),
    (N'ADV_COMPLEX', N'高位复杂性肛瘘综合手术', N'复杂病例的综合手术技能训练与考核', N'advanced', 360, 12, 5, N'intermediate'),
    (N'ADV_COMPLICATION', N'术中并发症处理', N'模拟术中突发情况的应急处理训练', N'advanced', 240, 10, 6, N'intermediate');
end

if @User is not null
begin
    ;with c as (select CourseId, CourseCode from dbo.TrainingCourse)
    insert into dbo.UserCourseProgress (UserId, CourseId, ProgressPercent, StatusCode)
    select @User, c.CourseId,
        case c.CourseCode when N'BASIC_ANATOMY' then 100 when N'BASIC_MRI' then 100 when N'MID_SETON' then 35 else 0 end,
        case c.CourseCode when N'BASIC_ANATOMY' then N'completed' when N'BASIC_MRI' then N'completed' when N'MID_SETON' then N'in_progress' when N'MID_FLAP' then N'not_started' else N'locked' end
    from c c
    where not exists (select 1 from dbo.UserCourseProgress u where u.UserId = @User and u.CourseId = c.CourseId);

    if not exists (select 1 from dbo.LearningHistory where UserId = @User)
    begin
        declare @CSeton bigint = (select CourseId from dbo.TrainingCourse where CourseCode = N'MID_SETON');
        declare @CMri bigint = (select CourseId from dbo.TrainingCourse where CourseCode = N'BASIC_MRI');
        declare @CAna bigint = (select CourseId from dbo.TrainingCourse where CourseCode = N'BASIC_ANATOMY');
        insert into dbo.LearningHistory (UserId, CourseId, ActivityText, Score, OccurredAt) values
        (@User, @CSeton, N'完成第4节课程', 85, '2026-05-09T08:30:00'),
        (@User, @CMri, N'完成全部课程', 92, '2026-05-08T14:15:00'),
        (@User, @CAna, N'完成全部课程', 88, '2026-05-08T10:00:00');
    end
end

if not exists (select 1 from dbo.SystemEngineStatus where EngineCode = N'nnunet')
begin
    insert into dbo.SystemEngineStatus (EngineCode, DisplayName, StatusText, DetailJson) values
    (N'nnunet', N'nnU-Net 分割引擎', N'运行正常', null),
    (N'hulumed', N'Hulu-Med 推理引擎', N'运行正常', null),
    (N'gpu', N'GPU 内存占用', N'12.4 GB / 24 GB', null),
    (N'queue', N'队列等待数', N'2 例', null);
end

if not exists (select 1 from dbo.DashboardDailyStat where StatDate = cast(sysutcdatetime() as date))
    insert into dbo.DashboardDailyStat (StatDate, CasesProcessed, AvgDice, AvgInferenceSec, AccuracyPercent)
    values (cast(sysutcdatetime() as date), 127, 0.8200, 8.5, 94.600);

print N'脚本执行完毕。数据库: FistulaAI_Hulumed';
go