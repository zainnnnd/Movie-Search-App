import { FaFilm } from "react-icons/fa";


function Header(){

  return(
    <div className="text-center mb-10 p-5">
        <FaFilm className="mx-auto text-6xl text-cyan-400 mb-4" />
        <h1 className="text-5xl font-bold text-cyan-400">
            Movie Explorer
        </h1>

        <p className="text-gray-400 mt-3">
            Search you favourite movies instantly
        </p>
    </div>
  );
}
export default Header;