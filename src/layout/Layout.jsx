import { Outlet } from 'react-router-dom';
import SideBar from '../components/Sidebar';

const Layout = () => {
  return(
    <>
      <main>
        <SideBar />
        <Outlet />
      </main>
    </>
  )
}

export default Layout