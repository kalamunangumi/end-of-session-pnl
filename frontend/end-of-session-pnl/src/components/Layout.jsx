import NavbarComponent from './NavbarComponent'
import FooterComponent from './FooterComponent'
import { Outlet } from "react-router-dom";

export default function () {
    return (
        <div className = "flex flex-col min-h-screen">
            <NavbarComponent className = ""/>
            <main className='flex-1'>
                <Outlet />
            </main>
            <FooterComponent className = ""/>
        </div>
    )
}