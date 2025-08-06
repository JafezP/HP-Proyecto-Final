import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const SideBar = () => {
  return (
    <>
      <aside className="left-0 top-0 h-full w-80 bg-white p-4 grid gap-4">
        <div className="border-b border-gray-300 pb-2 pr">
          <h2>Mis Productos</h2>
        </div>

        <nav className="flex flex-col gap-3">
          <div className="border border-gray-300 p-5 flex items-center shadow-sm w-full">
            <Link to="/cuentaSueldo" className="flex items-center space-x-2 w-full justify-between">
              <div>
								<span>Cuenta Free</span>
              	<span>S/. 1,000.00</span>
							</div>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="border border-gray-300 p-5 flex items-center shadow-sm w-full">
            <Link to="/cuentaSueldo" className="flex items-center space-x-2 w-full justify-between">
              <span>Cuenta Sueldo</span>
              <span>S/. 1,000.00</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="border border-gray-300 p-5 flex items-center shadow-sm w-full">
            <Link to="/cuentaSueldo" className="flex items-center space-x-2 w-full justify-between">
              <span>Ver Productos</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </nav>
      </aside>
    </>
  )
}

export default SideBar
