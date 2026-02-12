import { useEffect, useRef, useState } from "react"




function Tasks() {



    const [tasks, setTasks] = useState(() => {
        const storedTasks = localStorage.getItem("stored-tasks")
        return storedTasks ? JSON.parse(storedTasks) : []
    })
    const [currentTask, setCurrentTask] = useState({})
    const [taskTitle, setTaskTitle] = useState("")
    const [taskDetails, setTaskDetails] = useState("")

    const [display, setDisplay] = useState(() => {
        const storedDisplay = localStorage.getItem("stored-display")
        return storedDisplay ? storedDisplay : "all"
    })

    const submitBtnRef = useRef(null)
    const delModalRef = useRef(null)
    const editModalRef = useRef(null)


    const [isAddingVisible, setIsAddingVisible] = useState(false)
    const handleAddingVisibilty = () => {
        isAddingVisible ? setIsAddingVisible(false) : setIsAddingVisible(true)
    }

    const [duration, setDuration] = useState("")
    const handleDuration = (e) => {
        const value = +e.target.value
        if (value % 1 === 0) {
            setDuration(value)
        }
        if (value === 0) {
            setDuration("")
        }
    }

    useEffect(() => {
        const date = new Date()
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCurrentTask({
            title: taskTitle, details: taskDetails, taskDuration: duration,
            year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate(),
            done: false
        })
        if (submitBtnRef.current) {
            if (taskTitle !== "") {
                submitBtnRef.current.classList.remove("disabled-btn")
                submitBtnRef.current.classList.add("enabled-btn")
            } else {
                submitBtnRef.current.classList.add("disabled-btn")
                submitBtnRef.current.classList.remove("enabled-btn")
            }
        }

    }, [taskTitle, taskDetails, duration])

    const handleSubmitBtn = () => {
        if (taskTitle !== "") {
            setTasks(prevTasks => [...prevTasks, currentTask])
            setTaskTitle("")
            setTaskDetails("")
            setDuration("")
        }
    }

    const [selectedTaskIndex, setSelectedTaskIndex] = useState(-1)
    const [selectedTaskTitle, setSelectedTaskTitle] = useState("")


    const handleDeleteBtn = (t, i) => {
        setSelectedTaskIndex(i)
        setSelectedTaskTitle(t.title)
        setTimeout(() => {
            if (delModalRef.current) {
                delModalRef.current.showModal()
            }
        }, 10)


    }

    const handleConfirmDeleteBtn = () => {
        setTasks(prevTasks => prevTasks.filter((task, index) =>
            index !== selectedTaskIndex
        ))
        delModalRef.current.close()
    }

    const handleEditBtn = (i) => {
        setSelectedTaskIndex(i)
        setTimeout(() => {
            if (editModalRef.current) {
                editModalRef.current.showModal()
            }
        }, 10)
    }

    const handleConfirmEditBtn = () => {
        setTasks(prevTasks =>
            prevTasks.map((task, index) =>
                index === selectedTaskIndex ?
                    {
                        ...task, title: taskTitle != "" ? taskTitle : task.title,
                        details: taskDetails != "" ? taskDetails : task.details
                    } : task
            )
        )
        setTaskTitle("")
        setTaskDetails("")
        editModalRef.current.close()
    }

    const handleDoneBtn = (index) => {
        setTasks(prevTasks =>
            prevTasks.map((task, i) =>
                i === index
                    ? { ...task, done: !task.done }
                    : task
            )
        )
    }

    useEffect(() => {
        localStorage.setItem("stored-tasks", JSON.stringify(tasks))
    }, [tasks])

    useEffect(() => {
        localStorage.setItem("stored-display", display)
    }, [display])




    return (

        <main style={{ maxHeight: "85vh", overflow: "scroll" }} className="border border-blue-400 p-5 rounded-md">
            <h1 className="text-4xl">مهامي</h1>
            <hr className="my-5 mx-auto w-1/2" />

            <button onClick={handleAddingVisibilty} className="bg-blue-950 cursor-pointer hover:bg-blue-900">اضغط هنا لاضافة مهمة جديدة</button>
            {isAddingVisible && <div id="add-task" className="p-5">
                <form action="">
                    <input onChange={(e) => setTaskTitle(e.target.value)} type="text" id="task-title" placeholder="اسم المهمة" value={taskTitle} />
                    <input onChange={(e) => setTaskDetails(e.target.value)} type="text" id="task-details" placeholder="تفاصيل المهمة" value={taskDetails} />
                    <input inputMode="numeric" onChange={handleDuration} type="text" id="task-duration" placeholder="المدة (بالأيام)" value={duration} />

                    <hr className="my-5 mx-auto w-3/4" />
                </form>
                <button ref={submitBtnRef} onClick={handleSubmitBtn} id="submit-btn" className="disabled-btn w-1/2 mx-auto text-xl block">اضافة</button>
            </div>
            }

            {tasks.length > 0 && <div id="tasks-list">
                <div id="display-btns">
                    <button onClick={() => setDisplay("all")} className={`display-btn hover:text-blue-500 ${display === "all" ? "bg-blue-500 text-white hover:text-white" : ""}`}>الكل</button>
                    <button onClick={() => setDisplay("done")} className={`display-btn border-l border-r rounded-none hover:text-green-600 hover:border-white ${display === "done" ? "bg-green-950 text-white hover:text-white" : ""} `}>منجز</button>
                    <button onClick={() => setDisplay("undone")} className={`display-btn hover:text-red-600 ${display === "undone" ? "bg-red-950 text-white hover:text-white" : ""} `}>غير منجز</button>
                </div>
                {tasks.filter((t) => {
                    return display === "all" ? true :
                        display === "done" ? t.done : display === "undone" ? !t.done : false
                }).map((t) => (

                    <div key={tasks.indexOf(t)} className="w-full text-right my-3 p-3 border border-blue-900 rounded-sm">

                        <div id="task-wrapper" className="flex justify-between items-center">

                            <div id="task-details" className="py-1 pl-4">
                                <h3 className="text-2xl font-bold border-b border-b-blue-500 w-fit py-3">{t.title}</h3>
                                <p className="text-xl py-1">{t.details}</p>
                            </div>

                            <div id="task-btns">
                                <div onClick={() => handleDoneBtn(tasks.indexOf(t))} className={`icons done-btn border-green-600 hover:text-green-600 ${t.done ? "done-task" : ""}`}> <i className="  fa-solid fa-check"></i></div>
                                <div onClick={() => handleEditBtn(tasks.indexOf(t))} className="icons border-blue-400 hover:text-blue-400">  <i className="fa-solid fa-file-pen "></i></div>
                                <div onClick={() => handleDeleteBtn(t, tasks.indexOf(t))} id="delete-btn" className="icons border-red-400 hover:text-red-400"><i className=" fa-solid fa-trash"></i></div>
                            </div>
                        </div>

                        <hr className="w-full  my-3" />

                        <div id="task-date" className="flex justify-between">
                            <p className="pl-8">تاريخ الانشاء: {t.day}/{t.month}/{t.year}</p>
                            {t.taskDuration > 0 && <p>المدة: {t.taskDuration} أيام</p>}
                        </div>
                    </div>
                ))}

            </div>
            }
            <dialog id="delete-message" className={`dialogs border border-red-500 `}
                style={{
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)"
                }} ref={delModalRef}>
                <p className="text-2xl mt-5">هل أنت متأكد أنك تريد حذف مهمة {selectedTaskTitle} ؟</p>
                <button onClick={handleConfirmDeleteBtn} className=" dialog-btns red-btns">نعم</button>
                <button onClick={() => delModalRef.current.close()} className="dialog-btns green-btns">لا</button>
            </dialog>
            <dialog id="eidt-message" className={`dialogs border border-blue-500 `}
                ref={editModalRef} style={{
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    overflow: "hidden"
                }} >
                <input onChange={(e) => setTaskTitle(e.target.value)} type="text" placeholder="أدخل الاسم الجديد للمهمة" value={taskTitle} />
                <input onChange={(e) => setTaskDetails(e.target.value)} type="text" placeholder="أدخل التفاصيل الجديدة للمهمة" value={taskDetails} />
                <button onClick={handleConfirmEditBtn} className="dialog-btns green-btns">موافق</button>
                <button onClick={() => { editModalRef.current.close(), setTaskTitle(""), setTaskDetails("") }} className="dialog-btns red-btns">الغاء</button>
            </dialog>
        </main>


    )
}

export default Tasks


