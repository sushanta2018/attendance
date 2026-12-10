import { useState } from 'react';
import { initialStudents } from '../mockData/demo-students';
import { AppLayout } from './layout/AppLayout';
import { AppRouter } from './router';

export function App() {
  const [students, setStudents] = useState(initialStudents);

  return (
    <AppLayout>
      <AppRouter students={students} setStudents={setStudents} />
    </AppLayout>
  );
}
