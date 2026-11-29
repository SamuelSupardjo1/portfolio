---
title: Timedoor Attendance & Learning Management System
year: 2026
role: Product development intern · analysis, database design, full-stack
summary: A web app for Timedoor Academy that tracks attendance, teaching sessions, and learning progress, with separate dashboards for admins, teachers, students, and parents.
tags: [React, Tailwind CSS, Node.js, Express, PostgreSQL]
cover: /projects/timedoor-attendance.jpg
coverStyle: browser
featured: true
order: 1
links:
  repo: https://github.com/SamuelSupardjo1/timedoor-attendance-system
---

## Problem

<!-- TODO: jelaskan cara absensi sebelumnya (mis. spreadsheet/manual) dan apa masalahnya -->
Attendance was tracked outside a single system, so the academy had no one place to check meetings, approvals, and history.

## My part

- Gathered requirements with stakeholders and mapped the workflow.
- Designed the PostgreSQL schema for courses, classes, meetings, and attendance.
- Built features across a React + Tailwind frontend and a Node.js + Express API with role-based access (admin, teacher, student, parent).
- Documented the API in Bruno and tested and debugged the features.

## Design decisions

- **Lessons are separate from meetings.** One lesson can span several teaching sessions, so a slower class can take two meetings for a lesson without breaking the records.
- **Attendance codes.** Students check in with a unique code for each meeting.
- **Feedback per meeting.** Teachers leave feedback on each meeting, so parents can see progress session by session.

![Students directory with search and per-student actions](/projects/timedoor-attendance-students.jpg)

![Attendance records for one class meeting](/projects/timedoor-attendance-records.jpg)

![Class list for administrators](/projects/timedoor-attendance-classes.jpg)

<!-- TODO: kalau sudah ada angka hasil (mis. jumlah cabang/pengguna, waktu yang dihemat), tambahkan bagian "## Result" di sini. -->
