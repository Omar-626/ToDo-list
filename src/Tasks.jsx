import { useState } from "react"
const tasks = [{
    title: "asd",
    details: "qweqسبشسيبيبشسيبشسيبشسيبشسيبشسيبشسيبسشيبwe",
    done: false,
    requierdDate: {
        days: 45,
        hours: 4,
        minutes: 12
    },
    addingDate: {
        year: 2026,
        month: 1,
        day: 10,
        hours: 10,
        minutes: 45
    }
}]



function Tasks() {

    const [isAddingVisible, setIsAddingVisible] = useState(false)
    const handleAddingVisibilty = () => {
        isAddingVisible ? setIsAddingVisible(false) : setIsAddingVisible(true)
    }

    const [days, setDays] = useState(0)
    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const handleDate = (e) => {
        const value = +e.target.value
        if (value % 1 === 0) {
            if (e.target.id == "days") {
                setDays(value)
            }
            if (e.target.id == "hours") {
                setHours(value)
            }
            if (e.target.id == "minutes") {
                setMinutes(value)
            }
        }
    }


    return (
        <main className="border border-blue-500 p-5 rounded-md">
            <h1 className="text-4xl">مهامي</h1>
            <hr className="my-5 mx-auto w-1/2" />

            <button onClick={handleAddingVisibilty} className="bg-blue-950 cursor-pointer hover:bg-blue-900">اضغط هنا لاضافة مهمة جديدة</button>
            {isAddingVisible && <div id="add-task" className="p-5">
                <form action="">
                    <input className="block w-full" type="text" id="task-title" placeholder="عنوان المهمة" />
                    <input className="block w-full" type="text" id="task-details" placeholder="تفاصيل المهمة" />
                    <hr className="my-5 mx-auto w-1/2" />

                    <h2 className="text-2xl">الوقت المحدد لانهاء المهمة</h2>
                    <hr className="my-5 mx-auto w-1/2" />
                    <div id="required-time" className="flex items-center">
                        <div id="days-wrapper">
                            <label htmlFor="days">أيام</label>
                            <input inputMode="numeric" onChange={handleDate} dir="ltr" id="days" type="text" min={0} step={1} value={days} />
                        </div>
                        <div id="hours-wrapper">
                            <label htmlFor="hours">ساعات</label>
                            <input inputMode="numeric" onChange={handleDate} dir="ltr" id="hours" type="text" min={0} step={1} value={hours} />
                        </div>
                        <div id="minutes-wrapper">
                            <label htmlFor="minutes">دقائق</label>
                            <input inputMode="numeric" onChange={handleDate} dir="ltr" id="minutes" type="text" min={0} step={1} value={minutes} />
                        </div>
                    </div>
                </form>
                <button className="enabled-btn">اضافة</button>
            </div>
            }

            {tasks.length > 0 && <div id="tasks-list">{tasks.map((t, i) => (
                <div key={i} className="text-right p-3 border border-amber-300 rounded-sm">

                    <div id="task-wrapper" className="flex justify-between">

                        <div id="task-details" className="p-1">
                            <h3 className="text-2xl font-bold border-b border-b-amber-400 w-fit p-1">{t.title}</h3>
                            <p className="text-xl">{t.details}</p>
                        </div>

                        <div id="task-btns">
                            <button className="inline items-center text-left border border-amber-200 w-8.5 h-8.5 rounded-full"><i className="text-gray-500 hover:text-green-600 fa-solid fa-check"></i></button>
                            <button className="inline items-center text-left border border-amber-200 w-8.5 h-8.5 rounded-full"><i className="fa-solid fa-file-pen hover:text-neutral-400"></i></button>
                            <button className="inline items-center text-left border border-amber-200 w-8.5 h-8.5 rounded-full"><i className="text-red-500 hover:text-red-700 fa-solid fa-trash"></i></button>
                        </div>
                    </div>

                    <hr className="w-full  my-3" />

                    <div id="task-date" className="flex justify-between">
                        <p>تاريخ الانشاء: 10/1/2026</p>
                        <p>الوقت المتبقي: {t.requierdDate.days > 0 && `${t.requierdDate.days}  يوم , `}
                            {t.requierdDate.hours > 0 && `${t.requierdDate.hours} ساعة `}
                            {t.requierdDate.minutes > 0 && ` , ${t.requierdDate.minutes} دقيقة `}
                        </p>
                    </div>
                </div>
            ))}</div>
            }
        </main>
    )
}

export default Tasks