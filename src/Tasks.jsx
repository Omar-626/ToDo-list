import { useEffect, useRef, useState } from "react"




function Tasks() {



    const [tasks, setTasks] = useState([])
    const [currentTask, setCurrentTask] = useState({})
    const [taskTitle, setTaskTitle] = useState("")
    const [taskDetails, setTaskDetails] = useState("")

    const submitBtnRef = useRef(null)
    const modalRef = useRef(null)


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

    const [deletedTaskIndex, setDeletedTaskIndex] = useState(-1)
    const [deletedTaskTitle, setDeletedTaskTitle] = useState("")
    const [yPosition, setYPosition] = useState(0)
    const [height, setHeight] = useState(0)


    const handleDeleteBtn = (t, i) => {
        setYPosition(window.scrollY)
        setHeight(window.innerHeight)
        setDeletedTaskIndex(i)
        setDeletedTaskTitle(t.title)
        setTimeout(() => {
            if (modalRef.current) {
                modalRef.current.showModal()
            }
        }, 10)


    }

    const handleConfirmDeleteBtn = () => {
        setTasks(prevTasks => prevTasks.filter((task, index) =>
            index !== deletedTaskIndex
        ))
        modalRef.current.close()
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


    return (

        <main className="border border-blue-400 p-5 rounded-md">
            <h1 className="text-4xl">مهامي</h1>
            <hr className="my-5 mx-auto w-1/2" />

            <button onClick={handleAddingVisibilty} className="bg-blue-950 cursor-pointer hover:bg-blue-900">اضغط هنا لاضافة مهمة جديدة</button>
            {isAddingVisible && <div id="add-task" className="p-5">
                <form action="">
                    <input onChange={(e) => setTaskTitle(e.target.value)} type="text" id="task-title" placeholder="عنوان المهمة" value={taskTitle} />
                    <input onChange={(e) => setTaskDetails(e.target.value)} type="text" id="task-details" placeholder="تفاصيل المهمة" value={taskDetails} />
                    <input inputMode="numeric" onChange={handleDuration} type="text" id="task-duration" placeholder="المدة (بالأيام)" value={duration} />

                    <hr className="my-5 mx-auto w-3/4" />
                </form>
                <button ref={submitBtnRef} onClick={handleSubmitBtn} id="submit-btn" className="disabled-btn">اضافة</button>
            </div>
            }

            {tasks.length > 0 && <div id="tasks-list">{tasks.map((t, i) => (
                <div key={i} className="w-full text-right my-3 p-3 border border-blue-900 rounded-sm">

                    <div id="task-wrapper" className="flex justify-between items-center">

                        <div id="task-details" className="py-1 pl-4">
                            <h3 className="text-2xl font-bold border-b border-b-blue-500 w-fit py-3">{t.title}</h3>
                            <p className="text-xl py-1">{t.details}</p>
                        </div>

                        <div id="task-btns">
                            <div onClick={() => handleDoneBtn(i)} className={`icons done-btn border-green-600 hover:text-green-600${t.done ? "done-task" : ""}`}> <i className="  fa-solid fa-check"></i></div>
                            <div className="icons border-blue-400 hover:text-blue-400">  <i className="fa-solid fa-file-pen "></i></div>
                            <div onClick={() => handleDeleteBtn(t, i)} id="delete-btn" className="icons border-red-400 hover:text-red-400"><i className=" fa-solid fa-trash"></i></div>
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
            <dialog className={`border border-red-500 p-4 rounded-md absolute top-0 w-2/3 mx-auto`}
                style={{ top: yPosition + height - height / 2 }} ref={modalRef}>
                <p className="text-2xl mt-5">هل أنت متأكد أنك تريد حذف مهمة {deletedTaskTitle} ؟</p>
                <button onClick={handleConfirmDeleteBtn} className=" delete-btns bg-red-700 border border-red-700 hover:bg-red-800">نعم</button>
                <button onClick={() => modalRef.current.close()} className="delete-btns bg-green-700 border border-green-700 hover:bg-green-800">لا</button>
            </dialog>
        </main>


    )
}

export default Tasks


