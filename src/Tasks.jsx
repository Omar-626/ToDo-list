import { useState } from "react"
// const tasks = []








function Tasks() {

    const [days, setDays] = useState(0)

    const handleDays = (e) => {
        console.log(+e.target.value)
        setDays(+e.target.value)
    }


    return (
        <main className="border border-blue-500 p-5 rounded-md">
            <h2 className="text-4xl">مهامي</h2>
            <hr className="my-5 mx-auto w-3/4" />
            <div id="add-task">
                <button>اضغط هنا لاضافة مهمة</button>
                <form action="">
                    <input type="text" id="task-title" placeholder="عنوان المهمة" />
                    <input type="text" id="task-details" placeholder="تفاصيل المهمة" />
                    <div id="required-time">
                        <label htmlFor="days">أيام</label>
                        <input onChange={handleDays} dir="ltr" id="days" type="number" min={0} step={1} value={days} />
                        <label htmlFor="hours">ساعات</label>
                        <input dir="ltr" id="hours" type="number" min={0} step={1} />
                        <label htmlFor="minutes">دقائق</label>
                        <input dir="ltr" id="minutes" type="number" min={0} step={1} />
                    </div>
                </form>
            </div>
            <div id="tasks-list"></div>
        </main>
    )
}

export default Tasks