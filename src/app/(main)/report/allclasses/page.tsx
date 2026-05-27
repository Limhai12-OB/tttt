"use client";

import { useSearchParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { PrimaryButton } from "@/components/Buttons/PrimaryButton";
import KpiCardComponent from "../_components/KpiCardComponent";
import KpiCardTaskBased from "../taskbased/_components/KpiCardTaskBased";
import ClassSubmissionCard from "./_components/classCardForCompare";

const BasicBars = dynamic(() => import("./_components/barChartThreeLine"));
const HorizontalBars = dynamic(() => import("./_components/barChartAxis"));

const reportPayload = {
  reportName: "Class-based SR",
  reportData: {
    summary: {
      late: 5,
      onTime: 34,
      missing: 6,
      averageScore: 79,
      totalStudents: 50,
      submissionRate: 78,
      totalSubmissions: 39,
    },

    viewingLabel: "All Classes Overview",

    classrooms: [
      {
        className: "Siem Reap",
        classroomId: "61dc18eb-f3c4-48b1-99d6-c0978146f367",
        totalStudents: 22,
        classroomAbbre: "SR",
      },
      {
        className: "PP-class",
        classroomId: "17b9bf75-be58-49c1-9a49-4fd5a4199dae",
        totalStudents: 28,
        classroomAbbre: "PP",
      },
    ],

    scoreAnalysis: {
      data: [
        {
          className: "Siem Reap",
          classroomId: "61dc18eb-f3c4-48b1-99d6-c0978146f367",
          averageScore: 77,
          classroomAbbre: "SR",
          secondAverageScore: 79,
          submissionBreakdown: 19,
        },
        {
          className: "PP-class",
          classroomId: "17b9bf75-be58-49c1-9a49-4fd5a4199dae",
          averageScore: 82,
          classroomAbbre: "PP",
          secondAverageScore: 84,
          submissionBreakdown: 20,
        },
      ],
    },

    classComparison: {
      data: [
        {
          late: 3,
          onTime: 16,
          missing: 3,
          className: "Siem Reap",
          submitted: 19,
          classroomId: "61dc18eb-f3c4-48b1-99d6-c0978146f367",
          totalStudents: 22,
          classroomAbbre: "SR",
          submissionRate: 86,
        },
        {
          late: 2,
          onTime: 18,
          missing: 3,
          className: "PP-class",
          submitted: 20,
          classroomId: "17b9bf75-be58-49c1-9a49-4fd5a4199dae",
          totalStudents: 28,
          classroomAbbre: "PP",
          submissionRate: 71,
        },
      ],
    },

    submissionBreakdownByClass: {
      data: [
        {
          late: 14,
          onTime: 73,
          missing: 13,
          className: "Siem Reap",
          classroomId: "61dc18eb-f3c4-48b1-99d6-c0978146f367",
          classroomAbbre: "SR",
        },
        {
          late: 10,
          onTime: 72,
          missing: 18,
          className: "PP-class",
          classroomId: "17b9bf75-be58-49c1-9a49-4fd5a4199dae",
          classroomAbbre: "PP",
        },
      ],
    },
  },
};

export default function AllClassesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const reportName = searchParams.get("reportName") ?? reportPayload.reportName;
  const period = searchParams.get("period") ?? "";

  const {
    summary,
    viewingLabel,
    classComparison,
    submissionBreakdownByClass,
    scoreAnalysis,
  } = reportPayload.reportData;

  const kpiCards = [
    { title: "Total Submitted", value: summary.totalSubmissions },
    { title: "Submission Rate", value: `${summary.submissionRate}%` },
    { title: "Avg. Score", value: summary.averageScore },
    { title: "On-Time", value: summary.onTime },
    { title: "Late", value: summary.late },
    { title: "Missing", value: summary.missing },
  ];

  return (
    <div className="pb-8">
      <div className="flex justify-between">
        <div>
          <p className="text-[24px] font-medium">{reportName}</p>
          <p>
            {period} - Viewing:{" "}
            <span className="text-blue-600">{viewingLabel}</span>
          </p>
        </div>
        <div className="flex items-center gap-1">
          <PrimaryButton onClick={() => router.push("/report")}>
            Back
          </PrimaryButton>
          <PrimaryButton>Export PDF</PrimaryButton>
        </div>
      </div>

      <div className="flex items-start mt-6">
        <KpiCardTaskBased
          totalStudents={summary.totalStudents}
          className="All Classes"
        />
        <div className="flex-1 grid grid-cols-3 gap-4 ml-4">
          {kpiCards.map((card) => (
            <KpiCardComponent
              key={card.title}
              title={card.title}
              value={card.value}
            />
          ))}
        </div>
      </div>

      <section className="mt-5 grid grid-cols-4 gap-4">
        <div className="col-span-3 flex flex-col gap-4">
          <div className="bg-white p-5 rounded-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold">Submission Breakdown</h3>
              </div>
              <div className="flex items-center justify-evenly gap-6 w-100">
                <div className="flex items-center gap-2">
                  <p className="bg-purple w-4 h-4 rounded-full inline-block"></p>
                  <p>On-Time</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="bg-accent-purple w-4 h-4 rounded-full inline-block"></p>
                  <p>Late</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="bg-light-purple w-4 h-4 rounded-full inline-block"></p>
                  <p>Missing</p>
                </div>
              </div>
            </div>
            <BasicBars data={submissionBreakdownByClass.data} />
          </div>
          <div className="mt-4 bg-white p-5 rounded-2xl w-full">
            <h3 className="text-2xl font-semibold">Average Score by Class</h3>
            <HorizontalBars data={scoreAnalysis.data} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {classComparison.data.map((cls) => (
            <ClassSubmissionCard
              key={cls.classroomId}
              className={cls.className}
              submitted={cls.submitted}
              total={cls.totalStudents}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
