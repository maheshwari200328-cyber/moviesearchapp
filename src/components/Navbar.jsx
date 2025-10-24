import {Link} from 'react-router-dom';
//import {useState} from 'react'
function Navbar(){




    return(
     <div>
        <header className="flex gap-4 bg-blue-300 p-8 m-6 mt-0 mx-0 justify-between  ">
            <h1 className="text-3xl ">Movies Search</h1>
       
            <ul className="flex gap-4 text-sl " >
                <Link to='/'>
                <li className=" rounded-xl p-2 hover:bg-white ring-1">All</li>
                </Link>
                
                <Link to='/movies'>
                 <li className=" rounded-xl p-2 hover:bg-white ring-1">Movies</li>
                </Link>
               <Link to='/series'>
                <li className=" rounded-xl p-2 hover:bg-white ring-1">Series</li>
               </Link>
               <Link to='episodes'>
                <li className=" rounded-xl p-2 hover:bg-white ring-1">Episodes</li>
                </Link>
            </ul>
        </header>
     </div>
    )
}
export default Navbar;