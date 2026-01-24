const tasks = []

function Tasks() {
    return (
        <main className="border border-blue-500 p-5 rounded-md">
            <h2 className="text-4xl">مهامي</h2>
            <hr className="my-5 mx-auto w-3/4" />
            <div id="add-task"></div>
            <div id="tasks-list"></div>
        </main>
    )
}

export default Tasks