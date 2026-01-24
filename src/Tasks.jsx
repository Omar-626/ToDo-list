// const tasks = []

function Tasks() {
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
                        <input id="days" type="number" min={0} step={1} />
                        <label htmlFor="hours">ساعات</label>
                        <input id="hours" type="number" min={0} step={1} />
                        <label htmlFor="minutes">دقائق</label>
                        <input id="minutes" type="number" min={0} step={1} />
                    </div>
                </form>
            </div>
            <div id="tasks-list"></div>
        </main>
    )
}

export default Tasks