import { useState } from "react"
// const tasks = []








function Tasks() {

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
            <h2 className="text-4xl">مهامي</h2>
            <hr className="my-5 mx-auto w-1/2" />

            <button className="bg-blue-950 cursor-pointer hover:bg-blue-900">اضغط هنا لاضافة مهمة</button>

            <div id="add-task" className="p-5 hidden">
                <form action="">
                    <input className="block w-full" type="text" id="task-title" placeholder="عنوان المهمة" />
                    <input className="block w-full" type="text" id="task-details" placeholder="تفاصيل المهمة" />
                    <hr className="my-5 mx-auto w-1/2" />

                    <h3 className="text-2xl">الوقت المحدد لانهاء المهمة</h3>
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
            <div id="tasks-list"></div>
        </main>
    )
}

export default Tasks