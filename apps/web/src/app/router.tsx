import type { Dispatch, SetStateAction } from 'react';
import { Route, Routes } from 'react-router-dom';
import { DashboardPage } from '../features/dashboard';
import { Register } from '../features/attendance';
import { Reports } from '../features/reports';
import { Directory } from '../features/students';
import type { Student } from '../features/students';
import { Messages } from '../features/messaging';
import { Settings } from '../features/settings';

interface AppRouterProps {
  students: Student[];
  setStudents: Dispatch<SetStateAction<Student[]>>;
}

export function AppRouter({ students, setStudents }: AppRouterProps) {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage students={students} />} />
      <Route
        path="/attendance"
        element={<Register students={students} setStudents={setStudents} />}
      />
      <Route path="/students" element={<Directory students={students} />} />
      <Route path="/reports" element={<Reports students={students} />} />
      <Route path="/messages" element={<Messages students={students} />} />
      <Route
        path="/messages/review"
        element={<Messages students={students} review />}
      />
      <Route path="/settings" element={<Settings />} />
      <Route
        path="*"
        element={
          <div className="my-6 flex items-center justify-between gap-5 max-sm:flex-col max-sm:items-start [&_h1]:mb-2 [&_h1]:text-[30px] [&_h1]:font-bold [&_h1]:tracking-tight [&_p]:text-muted">
            <div>
              <h1>Page not found</h1>
              <p>Choose a page from the navigation.</p>
            </div>
          </div>
        }
      />
    </Routes>
  );
}
