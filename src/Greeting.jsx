import React from "react";
function Greeting({login}){
    return(
        <div>
            {login?(
            <h2>Welcome back , Dadaso!!</h2>):(
            <h2>Please LogIn to continue </h2>)}
        </div>

    )
}

export default Greeting;