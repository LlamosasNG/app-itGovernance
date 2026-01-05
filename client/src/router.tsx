import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import DashboardView from './views/DashboardView'
import PracticesView from './views/PracticesView'
import ProjectView from './views/ProjectView'
import TasksView from './views/TasksView'

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardView />} />
          <Route path="/tasks" element={<TasksView />} />
          <Route path="/practices" element={<PracticesView />} />
          <Route path="/project" element={<ProjectView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default Router
