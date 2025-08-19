import Profilecard from "./profile";
export default function Herocomponent() {
    return(
        <div className="bg-green-100 h-185 w-320 ml-60 backdrop-blur-xl shadow-lg p-5 grid grid-cols-12 gap-4">
        <div className="col-span-8 h-105 pt-25">
            <Profilecard/>
        </div>
        </div>
    )
}