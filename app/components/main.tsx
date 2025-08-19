import Workcard from "./experience";
import Profilecard from "./profile";

export default function Main(){
    return(
        <div className="bg-green-100 h-185 w-320 ml-60 backdrop-blur-xl shadow-lg p-5 grid grid-cols-12 gap-4">
        <div className="col-span-8 h-115 pt-25">
            <Profilecard/>
        </div>
        <div className="col-span-4 h-115 pt-25">
            <Workcard/>
        </div>
        </div>
    )
}