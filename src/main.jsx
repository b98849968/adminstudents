import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import Dashboard from './page/Dashboard/Dashboard.jsx';
import Team from './page/Team/Team.jsx';
import Contacts from './page/Contacts/Contacts.jsx';
import Invoices from './page/Invoices/Invoices.jsx';
import Form from './page/Form/Form.jsx';
// import NoPage from './page/NoPage/NoPage.jsx';
import Calendar from './page/Calendar/Calendar.jsx';
import Faq from './page/Faq/Faq.jsx';
import Bar from './page/Bar/Bar.jsx';
import Pie from './page/Pie/Pie.jsx';
import Line from './page/Line/Line.jsx';
import Geography from './page/Geography/Geography.jsx';

import './index.css'
 import App from './App.jsx';
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} />
      <Route path='/Team' element={<Team />} />
      <Route path='/Contacts' element={<Contacts />} />
      <Route path='/Invoices' element={<Invoices />} /> 
      <Route path='/Form' element={<Form />} />
      <Route path='/Calendar' element={<Calendar />} />
      <Route path='/Faq' element={<Faq />} />
      <Route path='/Bar' element={<Bar/>} />
      <Route path='/Pie' element={<Pie/>} />
      <Route path='/Line' element={<Line/>} />
      <Route path='/Geography' element={<Geography/>} />
      {/* <Route path="*" element={<NoPage />} /> */}
      
      {/* ... etc. */}
    </Route>
  )
);

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <RouterProvider router={router} />
//   </React.StrictMode>
// );
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);